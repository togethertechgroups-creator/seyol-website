'use client';

import React, { createContext, useCallback, useContext, useEffect, useState } from 'react';
import {
  DEFAULT_WHATSAPP_PRICE_MESSAGE,
  PricingRequest,
  PricingSettings,
} from '../types/pricing';

const REQUESTS_STORAGE_KEY = 'seyol_pricing_requests_v1';
const SETTINGS_STORAGE_KEY = 'seyol_pricing_settings_v1';
const IDB_NAME = 'seyol_pricing_db';
const IDB_STORE = 'settings_pdf';
const IDB_KEY = 'pricelist_pdf_v1';
const BROADCAST_CHANNEL = 'seyol_pricing_channel';

const DEFAULT_SETTINGS: PricingSettings = {
  pdfFileName: '',
  pdfDataUrl: '',
  pdfUpdatedAt: '',
  whatsappMessageTemplate: DEFAULT_WHATSAPP_PRICE_MESSAGE,
  whatsappPhoneNumberId: '',
  whatsappAccessToken: '',
};

function openPricingDb(): Promise<IDBDatabase> {
  return new Promise((resolve, reject) => {
    const req = indexedDB.open(IDB_NAME, 1);
    req.onupgradeneeded = () => {
      if (!req.result.objectStoreNames.contains(IDB_STORE)) {
        req.result.createObjectStore(IDB_STORE);
      }
    };
    req.onsuccess = () => resolve(req.result);
    req.onerror = () => reject(req.error);
  });
}

async function savePdfToIdb(pdfDataUrl: string): Promise<void> {
  try {
    const db = await openPricingDb();
    await new Promise<void>((resolve, reject) => {
      const tx = db.transaction(IDB_STORE, 'readwrite');
      const store = tx.objectStore(IDB_STORE);
      if (pdfDataUrl) {
        store.put(pdfDataUrl, IDB_KEY);
      } else {
        store.delete(IDB_KEY);
      }
      tx.oncomplete = () => resolve();
      tx.onerror = () => reject(tx.error);
    });
    db.close();
  } catch {
    // Ignore IDB restrictions in private browsing
  }
}

async function loadPdfFromIdb(): Promise<string> {
  try {
    const db = await openPricingDb();
    const val = await new Promise<string>((resolve) => {
      const tx = db.transaction(IDB_STORE, 'readonly');
      const req = tx.objectStore(IDB_STORE).get(IDB_KEY);
      req.onsuccess = () => resolve(typeof req.result === 'string' ? req.result : '');
      req.onerror = () => resolve('');
    });
    db.close();
    return val;
  } catch {
    return '';
  }
}

function mergeRequests(serverList: PricingRequest[], localList: PricingRequest[]): PricingRequest[] {
  const map = new Map<string, PricingRequest>();
  for (const item of localList) {
    map.set(item.id, item);
  }
  for (const item of serverList) {
    const existing = map.get(item.id);
    if (!existing) {
      map.set(item.id, item);
    } else {
      // Preserve Sent > Accepted state if either side recorded progress
      const rank = (s: PricingRequest['status']) =>
        s === 'Sent' ? 2 : s === 'Accepted' ? 1 : 0;
      map.set(item.id, rank(item.status) >= rank(existing.status) ? item : existing);
    }
  }
  return Array.from(map.values()).sort(
    (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime(),
  );
}

export interface AcceptResult {
  success: boolean;
  waMeUrl?: string;
  formattedMessage?: string;
  pdfUrl?: string;
  deliveryMode?: 'cloud_api' | 'whatsapp_link';
  deliveryNote?: string;
  error?: string;
}

interface RequestPricingContextValue {
  isOpen: boolean;
  serviceTitle: string;
  openPricingModal: (serviceTitle?: string) => void;
  closePricingModal: () => void;
  requests: PricingRequest[];
  settings: PricingSettings;
  cloudApiConfigured: boolean;
  isLoading: boolean;
  submitPricingRequest: (input: {
    fullName: string;
    whatsapp: string;
    email: string;
    serviceTitle: string;
  }) => Promise<PricingRequest>;
  acceptPricingRequest: (id: string) => Promise<AcceptResult>;
  markPricingRequestSent: (id: string) => Promise<void>;
  deletePricingRequest: (id: string) => Promise<void>;
  savePricingSettings: (partial: Partial<PricingSettings>) => Promise<PricingSettings>;
  refreshData: () => Promise<void>;
}

const RequestPricingContext = createContext<RequestPricingContextValue | undefined>(undefined);

export function RequestPricingProvider({ children }: { children: React.ReactNode }) {
  const [isOpen, setIsOpen] = useState(false);
  const [serviceTitle, setServiceTitle] = useState('SEYOL Care Services');
  const [requests, setRequests] = useState<PricingRequest[]>([]);
  const [settings, setSettings] = useState<PricingSettings>(DEFAULT_SETTINGS);
  const [cloudApiConfigured, setCloudApiConfigured] = useState(false);
  const [isLoading, setIsLoading] = useState(true);

  const persistLocalRequests = useCallback((next: PricingRequest[]) => {
    try {
      localStorage.setItem(REQUESTS_STORAGE_KEY, JSON.stringify(next));
    } catch {
      // Ignore quota errors
    }
  }, []);

  const persistLocalSettings = useCallback(async (next: PricingSettings) => {
    try {
      const { pdfDataUrl: _omitLargePdf, ...metaOnly } = next;
      localStorage.setItem(SETTINGS_STORAGE_KEY, JSON.stringify(metaOnly));
      await savePdfToIdb(next.pdfDataUrl || '');
    } catch {
      // Ignore storage errors
    }
  }, []);

  const broadcastSync = useCallback(() => {
    if (typeof BroadcastChannel === 'undefined') return;
    try {
      const ch = new BroadcastChannel(BROADCAST_CHANNEL);
      ch.postMessage({ type: 'PRICING_SYNC' });
      ch.close();
    } catch {
      // Ignore
    }
  }, []);

  const refreshData = useCallback(async () => {
    let localReqs: PricingRequest[] = [];
    let localSettings: Partial<PricingSettings> = {};
    let idbPdf = '';

    if (typeof window !== 'undefined') {
      try {
        const rawReqs = localStorage.getItem(REQUESTS_STORAGE_KEY);
        if (rawReqs) localReqs = JSON.parse(rawReqs) as PricingRequest[];
      } catch {
        localReqs = [];
      }
      try {
        const rawSet = localStorage.getItem(SETTINGS_STORAGE_KEY);
        if (rawSet) localSettings = JSON.parse(rawSet) as Partial<PricingSettings>;
      } catch {
        localSettings = {};
      }
      idbPdf = await loadPdfFromIdb();
    }

    try {
      const [reqRes, setRes] = await Promise.all([
        fetch('/api/pricing-requests', { cache: 'no-store' }),
        fetch('/api/pricing-settings', { cache: 'no-store' }),
      ]);

      let serverReqs: PricingRequest[] = [];
      if (reqRes.ok) {
        const json = (await reqRes.json()) as { data?: PricingRequest[] };
        serverReqs = Array.isArray(json.data) ? json.data : [];
      }

      const mergedReqs = mergeRequests(serverReqs, localReqs);
      setRequests(mergedReqs);
      persistLocalRequests(mergedReqs);

      if (setRes.ok) {
        const setJson = (await setRes.json()) as {
          data?: PricingSettings;
          cloudApiConfigured?: boolean;
        };
        const srv = setJson.data || DEFAULT_SETTINGS;
        const resolvedPdf = srv.pdfDataUrl || idbPdf || '';
        const mergedSet: PricingSettings = {
          ...DEFAULT_SETTINGS,
          ...localSettings,
          ...srv,
          pdfDataUrl: resolvedPdf,
          pdfFileName: srv.pdfFileName || localSettings.pdfFileName || '',
          pdfUpdatedAt: srv.pdfUpdatedAt || localSettings.pdfUpdatedAt || '',
          whatsappMessageTemplate:
            srv.whatsappMessageTemplate ||
            localSettings.whatsappMessageTemplate ||
            DEFAULT_WHATSAPP_PRICE_MESSAGE,
        };
        setSettings(mergedSet);
        setCloudApiConfigured(Boolean(setJson.cloudApiConfigured));
        await persistLocalSettings(mergedSet);
      } else {
        setSettings({
          ...DEFAULT_SETTINGS,
          ...localSettings,
          pdfDataUrl: idbPdf || '',
        });
      }
    } catch {
      setRequests(localReqs);
      setSettings({
        ...DEFAULT_SETTINGS,
        ...localSettings,
        pdfDataUrl: idbPdf || '',
      });
    } finally {
      setIsLoading(false);
    }
  }, [persistLocalRequests, persistLocalSettings]);

  useEffect(() => {
    void refreshData();

    const handleStorage = (e: StorageEvent) => {
      if (e.key === REQUESTS_STORAGE_KEY || e.key === SETTINGS_STORAGE_KEY) {
        void refreshData();
      }
    };
    window.addEventListener('storage', handleStorage);

    let ch: BroadcastChannel | null = null;
    if (typeof BroadcastChannel !== 'undefined') {
      ch = new BroadcastChannel(BROADCAST_CHANNEL);
      ch.onmessage = () => {
        void refreshData();
      };
    }

    return () => {
      window.removeEventListener('storage', handleStorage);
      ch?.close();
    };
  }, [refreshData]);

  const openPricingModal = useCallback((nextTitle?: string) => {
    setServiceTitle(nextTitle?.trim() || 'SEYOL Care Services');
    setIsOpen(true);
  }, []);

  const closePricingModal = useCallback(() => {
    setIsOpen(false);
  }, []);

  const submitPricingRequest = useCallback(
    async (input: {
      fullName: string;
      whatsapp: string;
      email: string;
      serviceTitle: string;
    }): Promise<PricingRequest> => {
      const payload: PricingRequest = {
        id: `pr-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
        fullName: input.fullName.trim(),
        whatsapp: input.whatsapp.trim(),
        email: input.email.trim(),
        serviceTitle: input.serviceTitle.trim() || 'SEYOL Care Services',
        status: 'Pending',
        createdAt: new Date().toISOString(),
      };

      const nextList = [payload, ...requests];
      setRequests(nextList);
      persistLocalRequests(nextList);

      try {
        const res = await fetch('/api/pricing-requests', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(payload),
        });
        if (res.ok) {
          const json = (await res.json()) as { data?: PricingRequest };
          if (json.data) {
            const synced = mergeRequests([json.data], nextList);
            setRequests(synced);
            persistLocalRequests(synced);
            broadcastSync();
            return json.data;
          }
        }
      } catch {
        // Fallback already stored in localStorage
      }

      broadcastSync();
      return payload;
    },
    [broadcastSync, persistLocalRequests, requests],
  );

  const acceptPricingRequest = useCallback(
    async (id: string): Promise<AcceptResult> => {
      const target = requests.find((item) => item.id === id);
      if (!target) {
        return { success: false, error: 'Request not found.' };
      }

      try {
        const origin = typeof window !== 'undefined' ? window.location.origin : '';
        const res = await fetch('/api/pricing-requests', {
          method: 'PATCH',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            id,
            status: 'Accepted',
            origin,
            requestSnapshot: target,
            settingsSnapshot: settings,
          }),
        });

        const json = (await res.json()) as {
          success?: boolean;
          data?: PricingRequest;
          waMeUrl?: string;
          formattedMessage?: string;
          pdfUrl?: string;
          deliveryMode?: 'cloud_api' | 'whatsapp_link';
          deliveryNote?: string;
          error?: string;
        };

        if (!res.ok || !json.success || !json.data) {
          return {
            success: false,
            error: json.error || 'Failed to accept pricing request.',
          };
        }

        const updatedList = requests.map((item) =>
          item.id === id ? json.data! : item,
        );
        setRequests(updatedList);
        persistLocalRequests(updatedList);
        broadcastSync();

        return {
          success: true,
          waMeUrl: json.waMeUrl,
          formattedMessage: json.formattedMessage,
          pdfUrl: json.pdfUrl,
          deliveryMode: json.deliveryMode,
          deliveryNote: json.deliveryNote,
        };
      } catch (error) {
        return {
          success: false,
          error:
            error instanceof Error
              ? error.message
              : 'Network error while accepting pricing request.',
        };
      }
    },
    [broadcastSync, persistLocalRequests, requests, settings],
  );

  const markPricingRequestSent = useCallback(
    async (id: string) => {
      const target = requests.find((item) => item.id === id);
      if (!target) return;
      const nextLocal: PricingRequest = {
        ...target,
        status: 'Sent',
        acceptedAt: target.acceptedAt || new Date().toISOString(),
      };
      const optimistic = requests.map((item) => (item.id === id ? nextLocal : item));
      setRequests(optimistic);
      persistLocalRequests(optimistic);

      try {
        const res = await fetch('/api/pricing-requests', {
          method: 'PATCH',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            id,
            status: 'Sent',
            requestSnapshot: nextLocal,
          }),
        });
        if (res.ok) {
          const json = (await res.json()) as { data?: PricingRequest };
          if (json.data) {
            const synced = optimistic.map((item) =>
              item.id === id ? json.data! : item,
            );
            setRequests(synced);
            persistLocalRequests(synced);
          }
        }
      } catch {
        // Already updated locally
      }
      broadcastSync();
    },
    [broadcastSync, persistLocalRequests, requests],
  );

  const deletePricingRequest = useCallback(
    async (id: string) => {
      const filtered = requests.filter((item) => item.id !== id);
      setRequests(filtered);
      persistLocalRequests(filtered);
      try {
        await fetch(`/api/pricing-requests?id=${encodeURIComponent(id)}`, {
          method: 'DELETE',
        });
      } catch {
        // Ignore network errors
      }
      broadcastSync();
    },
    [broadcastSync, persistLocalRequests, requests],
  );

  const savePricingSettings = useCallback(
    async (partial: Partial<PricingSettings>): Promise<PricingSettings> => {
      const merged: PricingSettings = {
        ...settings,
        ...partial,
        whatsappMessageTemplate:
          partial.whatsappMessageTemplate !== undefined
            ? partial.whatsappMessageTemplate.trim() || DEFAULT_WHATSAPP_PRICE_MESSAGE
            : settings.whatsappMessageTemplate,
      };
      setSettings(merged);
      await persistLocalSettings(merged);

      try {
        const res = await fetch('/api/pricing-settings', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(merged),
        });
        if (res.ok) {
          const json = (await res.json()) as {
            data?: PricingSettings;
            cloudApiConfigured?: boolean;
          };
          if (json.data) {
            setSettings(json.data);
            setCloudApiConfigured(Boolean(json.cloudApiConfigured));
            await persistLocalSettings(json.data);
            broadcastSync();
            return json.data;
          }
        }
      } catch {
        // Persisted locally cleanly
      }

      broadcastSync();
      return merged;
    },
    [broadcastSync, persistLocalSettings, settings],
  );

  return (
    <RequestPricingContext.Provider
      value={{
        isOpen,
        serviceTitle,
        openPricingModal,
        closePricingModal,
        requests,
        settings,
        cloudApiConfigured,
        isLoading,
        submitPricingRequest,
        acceptPricingRequest,
        markPricingRequestSent,
        deletePricingRequest,
        savePricingSettings,
        refreshData,
      }}
    >
      {children}
    </RequestPricingContext.Provider>
  );
}

export function useRequestPricing() {
  const ctx = useContext(RequestPricingContext);
  if (!ctx) {
    throw new Error('useRequestPricing must be used inside RequestPricingProvider');
  }
  return ctx;
}
