'use client';

import React, { useCallback, useEffect, useMemo, useState } from 'react';
import {
  AlertCircle,
  CheckCircle2,
  Clock,
  Download,
  FileText,
  Gift,
  Mail,
  RefreshCw,
  Save,
  Search,
  Send,
  Settings2,
  Sparkles,
  Trash2,
} from 'lucide-react';
import type {
  StarterPackLead,
  StarterPackLeadStatus,
} from '../../lib/resourceLeadsStore';
import { useAdminData } from '../../context/AdminDataContext';
import { downloadGuideFile } from '../../utils/guidePdfGenerator';

const LOCAL_LEADS_KEY = 'seyol_starter_pack_leads_v1';
const STARTER_CHANNEL = 'seyol_starter_pack_channel';

interface AdminStarterPackManagerProps {
  onNotify?: (msg: string) => void;
}

function readLocalStarterLeads(): StarterPackLead[] {
  if (typeof window === 'undefined') return [];
  try {
    const raw = window.localStorage.getItem(LOCAL_LEADS_KEY);
    const parsed = raw ? (JSON.parse(raw) as StarterPackLead[]) : [];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function writeLocalStarterLeads(leads: StarterPackLead[]) {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(LOCAL_LEADS_KEY, JSON.stringify(leads));
  } catch {
    // ignore storage errors
  }
}

function mergeStarterLeads(
  serverLeads: StarterPackLead[],
  localLeads: StarterPackLead[],
  legacyGuideLeads: {
    id: string;
    fullName: string;
    email: string;
    stage: string;
    guideTitle: string;
    downloadedAt: string;
    marketingConsent?: boolean;
  }[],
): StarterPackLead[] {
  const byEmail = new Map<string, StarterPackLead>();

  const upsert = (candidate: StarterPackLead, preferServer: boolean) => {
    const key = candidate.email.trim().toLowerCase();
    if (!key) return;
    const existing = byEmail.get(key);
    if (!existing) {
      byEmail.set(key, candidate);
      return;
    }
    if (preferServer) {
      byEmail.set(key, {
        ...existing,
        ...candidate,
        emailDispatched: candidate.emailDispatched || existing.emailDispatched,
      });
    }
  };

  for (const leg of legacyGuideLeads) {
    if (
      leg.guideTitle &&
      !leg.guideTitle.toLowerCase().includes('starter pack') &&
      !leg.guideTitle.toLowerCase().includes('first seyol resource')
    ) {
      continue;
    }
    upsert(
      {
        id: leg.id,
        name: leg.fullName,
        email: leg.email.trim().toLowerCase(),
        journeyStage: leg.stage || 'New Parent',
        resource: leg.guideTitle || 'Free New Parent Starter Pack',
        marketingConsent: Boolean(leg.marketingConsent ?? true),
        status: 'Pending Email',
        emailDispatched: false,
        submittedAt: leg.downloadedAt || new Date().toISOString(),
      },
      false,
    );
  }

  for (const loc of localLeads) {
    upsert(loc, true);
  }

  for (const srv of serverLeads) {
    upsert(srv, true);
  }

  return Array.from(byEmail.values()).sort(
    (a, b) =>
      new Date(b.submittedAt).getTime() - new Date(a.submittedAt).getTime(),
  );
}

export function AdminStarterPackManager({
  onNotify,
}: AdminStarterPackManagerProps) {
  const { guideLeads } = useAdminData();

  const [leads, setLeads] = useState<StarterPackLead[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [emailConfigured, setEmailConfigured] = useState(false);
  const [fromEmailDraft, setFromEmailDraft] = useState('');
  const [resendApiKeyDraft, setResendApiKeyDraft] = useState('');
  const [showEmailSettings, setShowEmailSettings] = useState(false);
  const [isSavingSettings, setIsSavingSettings] = useState(false);

  const [searchQuery, setSearchQuery] = useState('');
  const [stageFilter, setStageFilter] = useState<string>('all');
  const [statusFilter, setStatusFilter] = useState<'all' | StarterPackLeadStatus>('all');
  const [busyLeadId, setBusyLeadId] = useState<string | null>(null);
  const [dispatchNotice, setDispatchNotice] = useState<string | null>(null);

  const loadLeads = useCallback(async () => {
    setIsLoading(true);
    try {
      const local = readLocalStarterLeads();
      const res = await fetch('/api/free-resource-signup', {
        cache: 'no-store',
      });
      let serverData: StarterPackLead[] = [];
      if (res.ok) {
        const json = (await res.json()) as {
          success?: boolean;
          data?: StarterPackLead[];
          emailConfigured?: boolean;
          fromEmail?: string;
        };
        if (json.success && Array.isArray(json.data)) {
          serverData = json.data;
        }
        setEmailConfigured(Boolean(json.emailConfigured));
        setFromEmailDraft(json.fromEmail || '');
      }
      const merged = mergeStarterLeads(serverData, local, guideLeads);
      setLeads(merged);
      writeLocalStarterLeads(merged);
    } catch {
      const merged = mergeStarterLeads([], readLocalStarterLeads(), guideLeads);
      setLeads(merged);
    } finally {
      setIsLoading(false);
    }
  }, [guideLeads]);

  useEffect(() => {
    loadLeads();
  }, [loadLeads]);

  useEffect(() => {
    if (typeof window === 'undefined' || typeof BroadcastChannel === 'undefined') {
      return;
    }
    const channel = new BroadcastChannel(STARTER_CHANNEL);
    const handler = (event: MessageEvent) => {
      if (event.data?.type === 'STARTER_LEAD_SYNC') {
        void loadLeads();
      } else if (event.data?.type === 'new_lead' && event.data?.lead) {
        const incoming = event.data.lead as StarterPackLead;
        setLeads((prev) => {
          const merged = mergeStarterLeads([incoming], prev, []);
          writeLocalStarterLeads(merged);
          return merged;
        });
      }
    };
    channel.addEventListener('message', handler);
    return () => {
      channel.removeEventListener('message', handler);
      channel.close();
    };
  }, [loadLeads]);

  const stageOptions = useMemo(() => {
    const set = new Set<string>();
    leads.forEach((l) => {
      if (l.journeyStage) set.add(l.journeyStage);
    });
    return Array.from(set);
  }, [leads]);

  const filteredLeads = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return leads.filter((lead) => {
      if (statusFilter !== 'all' && lead.status !== statusFilter) return false;
      if (stageFilter !== 'all' && lead.journeyStage !== stageFilter) return false;
      if (!q) return true;
      return (
        lead.name.toLowerCase().includes(q) ||
        lead.email.toLowerCase().includes(q) ||
        lead.journeyStage.toLowerCase().includes(q)
      );
    });
  }, [leads, searchQuery, stageFilter, statusFilter]);

  const stats = useMemo(() => {
    return {
      total: leads.length,
      delivered: leads.filter((l) => l.status === 'Delivered').length,
      pending: leads.filter((l) => l.status === 'Pending Email').length,
      followedUp: leads.filter((l) => l.status === 'Followed Up').length,
    };
  }, [leads]);

  const handleStatusChange = async (
    lead: StarterPackLead,
    nextStatus: StarterPackLeadStatus,
  ) => {
    setBusyLeadId(lead.id);
    try {
      const res = await fetch('/api/free-resource-signup', {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          id: lead.id,
          status: nextStatus,
          action: 'update_status',
          leadSnapshot: lead,
        }),
      });
      const json = (await res.json()) as {
        success?: boolean;
        data?: StarterPackLead;
        error?: string;
      };
      const updated = json.data || { ...lead, status: nextStatus };
      setLeads((prev) => {
        const next = prev.map((item) =>
          item.id === lead.id ? updated : item,
        );
        writeLocalStarterLeads(next);
        return next;
      });
      onNotify?.(`Updated ${lead.name} status to ${nextStatus}.`);
    } catch {
      onNotify?.('Failed to update status.');
    } finally {
      setBusyLeadId(null);
    }
  };

  const handleResendEmail = async (lead: StarterPackLead) => {
    setBusyLeadId(lead.id);
    setDispatchNotice(null);
    try {
      const res = await fetch('/api/free-resource-signup', {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          id: lead.id,
          action: 'resend_email',
          leadSnapshot: lead,
        }),
      });
      const json = (await res.json()) as {
        success?: boolean;
        data?: StarterPackLead;
        error?: string;
      };
      if (!res.ok || !json.data) {
        onNotify?.(json.error || 'Could not dispatch Starter Pack email.');
        return;
      }
      const updated = json.data;
      setLeads((prev) => {
        const next = prev.map((item) =>
          item.id === lead.id ? updated : item,
        );
        writeLocalStarterLeads(next);
        return next;
      });
      if (updated.emailProviderNote) {
        setDispatchNotice(`${lead.name}: ${updated.emailProviderNote}`);
      }
      onNotify?.(
        updated.emailDispatched
          ? `Starter Pack email sent to ${lead.email}.`
          : `Email not sent automatically — configure Resend API in Email Settings.`,
      );
    } catch {
      onNotify?.('Network error while sending email.');
    } finally {
      setBusyLeadId(null);
    }
  };

  const handleDeleteLead = async (lead: StarterPackLead) => {
    if (!window.confirm(`Remove lead for ${lead.name} (${lead.email})?`)) {
      return;
    }
    setBusyLeadId(lead.id);
    try {
      await fetch(`/api/free-resource-signup?id=${encodeURIComponent(lead.id)}`, {
        method: 'DELETE',
      });
      setLeads((prev) => {
        const next = prev.filter((item) => item.id !== lead.id);
        writeLocalStarterLeads(next);
        return next;
      });
      onNotify?.(`Removed ${lead.email} from Starter Pack leads.`);
    } catch {
      onNotify?.('Failed to remove lead.');
    } finally {
      setBusyLeadId(null);
    }
  };

  const handleDownloadForLead = (lead: StarterPackLead) => {
    downloadGuideFile({
      title: 'Free New Parent Starter Pack',
      subtitle:
        '5-in-1 Complete Care Bundle: Hospital Bag, Feeding & Sleep Log, Bath Checklist, Confinement Meal Planner & Soothing Chart',
      stageLabel: lead.journeyStage || 'New Parent',
      badge: 'Free Starter Pack',
      fileName: 'SEYOL-Free-New-Parent-Starter-Pack.pdf',
      userName: lead.name,
      userEmail: lead.email,
      highlights: [
        'Hospital Packing Guide',
        'Baby Tracker',
        'Baby Bath Preparation',
        'Postpartum Meal Planner',
        'Newborn Cues Guide',
      ],
    });
  };

  const handleSaveEmailSettings = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSavingSettings(true);
    try {
      const res = await fetch('/api/free-resource-signup', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          action: 'save_email_settings',
          resendApiKey: resendApiKeyDraft.trim(),
          fromEmail: fromEmailDraft.trim(),
        }),
      });
      const json = (await res.json()) as {
        success?: boolean;
        emailConfigured?: boolean;
        fromEmail?: string;
      };
      if (res.ok && json.success) {
        setEmailConfigured(Boolean(json.emailConfigured));
        setFromEmailDraft(json.fromEmail || '');
        setResendApiKeyDraft('');
        onNotify?.('Starter Pack email delivery settings saved.');
      } else {
        onNotify?.('Failed to save email settings.');
      }
    } catch {
      onNotify?.('Error saving email settings.');
    } finally {
      setIsSavingSettings(false);
    }
  };

  const handleExportCsv = () => {
    if (filteredLeads.length === 0) return;
    const escapeCell = (val: string) =>
      `"${String(val || '').replace(/"/g, '""')}"`;
    const headers = [
      'Name',
      'Email',
      'Journey Stage',
      'Marketing Consent',
      'Status',
      'Email Dispatched',
      'Submitted At',
    ];
    const rows = filteredLeads.map((l) => [
      escapeCell(l.name),
      escapeCell(l.email),
      escapeCell(l.journeyStage),
      escapeCell(l.marketingConsent ? 'Yes' : 'No'),
      escapeCell(l.status),
      escapeCell(l.emailDispatched ? 'Yes' : 'No'),
      escapeCell(l.submittedAt),
    ]);
    const csv = [headers.join(','), ...rows.map((r) => r.join(','))].join('\n');
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `seyol-starter-pack-leads-${new Date().toISOString().slice(0, 10)}.csv`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
    onNotify?.(`Exported ${filteredLeads.length} leads to CSV.`);
  };

  return (
    <div className="space-y-6">
      {/* Header Banner */}
      <div className="bg-white rounded-3xl border border-stone-200/80 shadow-xs p-5 sm:p-7 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
        <div className="space-y-1.5">
          <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-[#FAF6EE] border border-[#E5D7C6] text-[11px] font-bold uppercase tracking-wider text-[#7B1131]">
            <Gift className="w-3.5 h-3.5" />
            <span>Section 10 — Your First SEYOL Resource</span>
          </div>
          <h1 className="font-heading text-2xl sm:text-3xl font-extrabold text-[#3A1D1D] tracking-tight">
            Free New Parent Starter Pack Leads
          </h1>
          <p className="text-xs sm:text-sm text-stone-600 max-w-2xl">
            Manage parent sign-ups for the 5-in-1 Starter Pack bundle, verify automatic PDF email delivery, resend bundles, or export leads.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <button
            type="button"
            onClick={() => setShowEmailSettings((prev) => !prev)}
            className="inline-flex items-center space-x-2 px-4 py-2.5 rounded-xl border border-stone-200 bg-white hover:bg-stone-50 text-xs font-bold text-stone-700 transition-colors cursor-pointer"
          >
            <Settings2 className="w-4 h-4 text-[#7B1131]" />
            <span>Email Delivery Config</span>
          </button>
          <button
            type="button"
            onClick={handleExportCsv}
            disabled={filteredLeads.length === 0}
            className="inline-flex items-center space-x-2 px-4 py-2.5 rounded-xl border border-stone-200 bg-white hover:bg-stone-50 disabled:opacity-50 text-xs font-bold text-stone-700 transition-colors cursor-pointer"
          >
            <Download className="w-4 h-4 text-[#7B1131]" />
            <span>Export CSV</span>
          </button>
          <button
            type="button"
            onClick={loadLeads}
            className="inline-flex items-center space-x-2 px-4 py-2.5 rounded-xl bg-[#7B1131] hover:bg-[#5E0C24] text-white text-xs font-bold transition-colors cursor-pointer"
          >
            <RefreshCw className={`w-4 h-4 ${isLoading ? 'animate-spin' : ''}`} />
            <span>Refresh</span>
          </button>
        </div>
      </div>

      {/* KPI Metrics */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
        <div className="bg-white rounded-2xl border border-stone-200/80 p-4 sm:p-5">
          <p className="text-[11px] font-bold uppercase tracking-wider text-stone-400">
            Total Leads
          </p>
          <p className="text-2xl sm:text-3xl font-extrabold text-[#3A1D1D] mt-1 tabular-nums">
            {stats.total}
          </p>
        </div>
        <div className="bg-white rounded-2xl border border-emerald-200/80 p-4 sm:p-5">
          <p className="text-[11px] font-bold uppercase tracking-wider text-emerald-700">
            Delivered
          </p>
          <p className="text-2xl sm:text-3xl font-extrabold text-emerald-800 mt-1 tabular-nums">
            {stats.delivered}
          </p>
        </div>
        <div className="bg-white rounded-2xl border border-amber-200/80 p-4 sm:p-5">
          <p className="text-[11px] font-bold uppercase tracking-wider text-amber-700">
            Pending Email
          </p>
          <p className="text-2xl sm:text-3xl font-extrabold text-amber-800 mt-1 tabular-nums">
            {stats.pending}
          </p>
        </div>
        <div className="bg-white rounded-2xl border border-stone-200/80 p-4 sm:p-5">
          <p className="text-[11px] font-bold uppercase tracking-wider text-[#7B1131]">
            Followed Up
          </p>
          <p className="text-2xl sm:text-3xl font-extrabold text-[#7B1131] mt-1 tabular-nums">
            {stats.followedUp}
          </p>
        </div>
      </div>

      {/* Email Status Notice */}
      <div
        className={`rounded-2xl border px-4 py-3 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 text-xs ${
          emailConfigured
            ? 'bg-emerald-50/80 border-emerald-200 text-emerald-900'
            : 'bg-amber-50/90 border-amber-200 text-amber-900'
        }`}
      >
        <div className="flex items-start sm:items-center space-x-2.5">
          {emailConfigured ? (
            <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5 sm:mt-0" />
          ) : (
            <AlertCircle className="w-4 h-4 text-amber-600 shrink-0 mt-0.5 sm:mt-0" />
          )}
          <span>
            {emailConfigured ? (
              <>
                <strong>Automatic Email Delivery Active:</strong> Submissions automatically receive the Starter Pack PDF via Resend
                {fromEmailDraft ? ` (${fromEmailDraft})` : ''}.
              </>
            ) : (
              <>
                <strong>Automatic Email Pending Configuration:</strong> Leads still auto-download the PDF immediately in browser, and are saved here as <em>Pending Email</em>. Configure a Resend API Key to email the PDF attachment automatically.
              </>
            )}
          </span>
        </div>
        <button
          type="button"
          onClick={() => setShowEmailSettings((prev) => !prev)}
          className="text-xs font-bold underline whitespace-nowrap self-start sm:self-center cursor-pointer"
        >
          {showEmailSettings ? 'Hide Settings' : 'Configure Resend'}
        </button>
      </div>

      {/* Collapsible Resend Email Config */}
      {showEmailSettings && (
        <form
          onSubmit={handleSaveEmailSettings}
          className="bg-white rounded-3xl border border-stone-200 shadow-xs p-5 sm:p-6 space-y-4"
        >
          <div className="flex items-center space-x-2">
            <Mail className="w-4 h-4 text-[#7B1131]" />
            <h2 className="font-heading text-base font-bold text-[#3A1D1D]">
              Automatic Starter Pack Email Delivery (Resend API)
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-1.5">
              <label className="block text-xs font-bold text-stone-700">
                Resend API Key
              </label>
              <input
                type="password"
                value={resendApiKeyDraft}
                onChange={(e) => setResendApiKeyDraft(e.target.value)}
                placeholder={emailConfigured ? '•••••••••••••••• (configured — enter to replace)' : 're_xxxxxxxxx'}
                className="w-full px-3.5 py-2.5 rounded-xl border border-stone-200 text-xs focus:outline-none focus:ring-2 focus:ring-[#7B1131]/20 focus:border-[#7B1131]"
              />
            </div>
            <div className="space-y-1.5">
              <label className="block text-xs font-bold text-stone-700">
                Sender From Email (verified Resend domain)
              </label>
              <input
                type="text"
                value={fromEmailDraft}
                onChange={(e) => setFromEmailDraft(e.target.value)}
                placeholder="SEYOL Care <hello@seyolcare.com>"
                className="w-full px-3.5 py-2.5 rounded-xl border border-stone-200 text-xs focus:outline-none focus:ring-2 focus:ring-[#7B1131]/20 focus:border-[#7B1131]"
              />
            </div>
          </div>
          <div className="flex justify-end">
            <button
              type="submit"
              disabled={isSavingSettings}
              className="inline-flex items-center space-x-2 px-5 py-2.5 rounded-xl bg-[#7B1131] hover:bg-[#5E0C24] text-white text-xs font-bold transition-colors disabled:opacity-60 cursor-pointer"
            >
              <Save className="w-3.5 h-3.5" />
              <span>{isSavingSettings ? 'Saving...' : 'Save Email Config'}</span>
            </button>
          </div>
        </form>
      )}

      {dispatchNotice && (
        <div className="bg-[#FAF6EE] border border-[#E5D7C6] rounded-2xl px-4 py-3 text-xs text-[#3A1D1D] flex items-center justify-between gap-3">
          <span>{dispatchNotice}</span>
          <button
            type="button"
            onClick={() => setDispatchNotice(null)}
            className="text-[#7B1131] font-bold cursor-pointer"
          >
            Dismiss
          </button>
        </div>
      )}

      {/* Filters & Search */}
      <div className="bg-white rounded-3xl border border-stone-200/80 p-4 sm:p-5 flex flex-col lg:flex-row gap-3 lg:items-center lg:justify-between">
        <div className="relative flex-1 max-w-md">
          <Search className="w-4 h-4 text-stone-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search by parent name or email..."
            className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-stone-200 text-xs sm:text-sm focus:outline-none focus:ring-2 focus:ring-[#7B1131]/20 focus:border-[#7B1131]"
          />
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <select
            value={stageFilter}
            onChange={(e) => setStageFilter(e.target.value)}
            className="px-3.5 py-2.5 rounded-xl border border-stone-200 bg-white text-xs font-semibold text-stone-700 focus:outline-none focus:border-[#7B1131]"
          >
            <option value="all">All Journey Stages</option>
            {stageOptions.map((stage) => (
              <option key={stage} value={stage}>
                {stage}
              </option>
            ))}
          </select>

          <select
            value={statusFilter}
            onChange={(e) =>
              setStatusFilter(e.target.value as 'all' | StarterPackLeadStatus)
            }
            className="px-3.5 py-2.5 rounded-xl border border-stone-200 bg-white text-xs font-semibold text-stone-700 focus:outline-none focus:border-[#7B1131]"
          >
            <option value="all">All Statuses</option>
            <option value="Delivered">Delivered</option>
            <option value="Pending Email">Pending Email</option>
            <option value="Followed Up">Followed Up</option>
          </select>
        </div>
      </div>

      {/* Leads List */}
      <div className="bg-white rounded-3xl border border-stone-200/80 shadow-xs overflow-hidden">
        {isLoading ? (
          <div className="p-12 text-center text-sm text-stone-500">
            Loading Starter Pack leads...
          </div>
        ) : filteredLeads.length === 0 ? (
          <div className="p-12 text-center space-y-2">
            <Sparkles className="w-8 h-8 text-[#7B1131]/40 mx-auto" />
            <p className="text-sm font-bold text-stone-700">
              No Starter Pack leads found
            </p>
            <p className="text-xs text-stone-500">
              Leads submitted from Section 10 (“Your First SEYOL Resource”) will appear here automatically.
            </p>
          </div>
        ) : (
          <div className="divide-y divide-stone-100">
            {filteredLeads.map((lead) => {
              const isBusy = busyLeadId === lead.id;
              return (
                <div
                  key={lead.id || lead.email}
                  className="p-4 sm:p-5 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4 hover:bg-[#FAF6EE]/50 transition-colors"
                >
                  <div className="space-y-1.5 min-w-0">
                    <div className="flex flex-wrap items-center gap-2">
                      <h3 className="font-heading text-sm sm:text-base font-bold text-[#3A1D1D]">
                        {lead.name}
                      </h3>
                      <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-[#FAF6EE] border border-[#E5D7C6] text-[#7B1131]">
                        {lead.journeyStage}
                      </span>
                      {lead.marketingConsent && (
                        <span className="inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-bold bg-emerald-50 text-emerald-700 border border-emerald-200">
                          Consent Given
                        </span>
                      )}
                    </div>

                    <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-stone-600">
                      <span className="inline-flex items-center space-x-1.5 font-medium">
                        <Mail className="w-3.5 h-3.5 text-stone-400" />
                        <span>{lead.email}</span>
                      </span>
                      <span className="inline-flex items-center space-x-1.5 text-stone-500">
                        <Clock className="w-3.5 h-3.5 text-stone-400" />
                        <span>
                          {new Date(lead.submittedAt).toLocaleString('en-SG', {
                            day: '2-digit',
                            month: 'short',
                            year: 'numeric',
                            hour: '2-digit',
                            minute: '2-digit',
                          })}
                        </span>
                      </span>
                    </div>

                    {lead.emailProviderNote && (
                      <p className="text-[11px] text-stone-500 italic">
                        {lead.emailProviderNote}
                      </p>
                    )}
                  </div>

                  <div className="flex flex-wrap items-center gap-2 shrink-0">
                    <select
                      value={lead.status}
                      disabled={isBusy}
                      onChange={(e) =>
                        handleStatusChange(
                          lead,
                          e.target.value as StarterPackLeadStatus,
                        )
                      }
                      className={`px-3 py-2 rounded-xl text-xs font-bold border focus:outline-none cursor-pointer ${
                        lead.status === 'Delivered'
                          ? 'bg-emerald-50 border-emerald-200 text-emerald-800'
                          : lead.status === 'Followed Up'
                            ? 'bg-purple-50 border-purple-200 text-purple-800'
                            : 'bg-amber-50 border-amber-200 text-amber-800'
                      }`}
                    >
                      <option value="Delivered">Delivered</option>
                      <option value="Pending Email">Pending Email</option>
                      <option value="Followed Up">Followed Up</option>
                    </select>

                    <button
                      type="button"
                      disabled={isBusy}
                      onClick={() => handleResendEmail(lead)}
                      className="inline-flex items-center space-x-1.5 px-3 py-2 rounded-xl bg-[#7B1131] hover:bg-[#5E0C24] text-white text-xs font-bold transition-colors disabled:opacity-50 cursor-pointer"
                      title="Send Starter Pack PDF via email"
                    >
                      <Send className="w-3.5 h-3.5" />
                      <span>{lead.emailDispatched ? 'Resend Email' : 'Send Email'}</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => handleDownloadForLead(lead)}
                      className="inline-flex items-center space-x-1.5 px-3 py-2 rounded-xl border border-stone-200 bg-white hover:bg-stone-50 text-stone-700 text-xs font-bold transition-colors cursor-pointer"
                      title="Download Starter Pack PDF"
                    >
                      <FileText className="w-3.5 h-3.5 text-[#7B1131]" />
                      <span>PDF</span>
                    </button>

                    <button
                      type="button"
                      disabled={isBusy}
                      onClick={() => handleDeleteLead(lead)}
                      className="p-2 rounded-xl border border-stone-200 bg-white hover:bg-red-50 hover:border-red-200 text-stone-500 hover:text-red-600 transition-colors disabled:opacity-50 cursor-pointer"
                      title="Delete lead"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
