import { promises as fs } from 'fs';
import path from 'path';
import {
  DEFAULT_WHATSAPP_PRICE_MESSAGE,
  PricingRequest,
  PricingSettings,
} from '../types/pricing';

const PRIMARY_DATA_DIR = path.join(process.cwd(), 'src', 'data');
const FALLBACK_DATA_DIR = path.join('/tmp', 'seyol-pricing');

const REQUESTS_FILENAME = 'pricing-requests.json';
const SETTINGS_FILENAME = 'pricing-settings.json';
const PDF_FILENAME = 'pricing-pricelist.pdf';

declare global {
  var __seyolPricingRequestsCache: PricingRequest[] | undefined;
  var __seyolPricingSettingsCache: PricingSettings | undefined;
}

const DEFAULT_SETTINGS: PricingSettings = {
  pdfFileName: '',
  pdfDataUrl: '',
  pdfUpdatedAt: '',
  whatsappMessageTemplate: DEFAULT_WHATSAPP_PRICE_MESSAGE,
  whatsappPhoneNumberId: '',
  whatsappAccessToken: '',
};

async function readJsonWithFallback<T>(filename: string, fallbackValue: T): Promise<T> {
  const candidates = [
    path.join(PRIMARY_DATA_DIR, filename),
    path.join(FALLBACK_DATA_DIR, filename),
  ];

  for (const filePath of candidates) {
    try {
      const raw = await fs.readFile(filePath, 'utf-8');
      if (raw.trim()) {
        return JSON.parse(raw) as T;
      }
    } catch {
      // Try next location or in-memory cache
    }
  }
  return fallbackValue;
}

async function writeJsonSafe(filename: string, data: unknown): Promise<void> {
  const serialized = JSON.stringify(data, null, 2);
  for (const dir of [PRIMARY_DATA_DIR, FALLBACK_DATA_DIR]) {
    try {
      await fs.mkdir(dir, { recursive: true });
      await fs.writeFile(path.join(dir, filename), serialized, 'utf-8');
      return;
    } catch {
      // Serverless / read-only FS falls through to next candidate
    }
  }
}

async function writePdfSafe(dataUrl: string): Promise<void> {
  const commaIdx = dataUrl.indexOf(',');
  const base64 = commaIdx >= 0 ? dataUrl.slice(commaIdx + 1) : dataUrl;
  const buffer = Buffer.from(base64, 'base64');

  for (const dir of [PRIMARY_DATA_DIR, FALLBACK_DATA_DIR]) {
    try {
      await fs.mkdir(dir, { recursive: true });
      await fs.writeFile(path.join(dir, PDF_FILENAME), buffer);
      return;
    } catch {
      // Read-only FS fallback
    }
  }
}

export async function readPricingRequests(): Promise<PricingRequest[]> {
  if (globalThis.__seyolPricingRequestsCache) {
    return globalThis.__seyolPricingRequestsCache;
  }
  const loaded = await readJsonWithFallback<PricingRequest[]>(REQUESTS_FILENAME, []);
  const normalized = Array.isArray(loaded) ? loaded : [];
  globalThis.__seyolPricingRequestsCache = normalized;
  return normalized;
}

export async function writePricingRequests(requests: PricingRequest[]): Promise<void> {
  globalThis.__seyolPricingRequestsCache = requests;
  await writeJsonSafe(REQUESTS_FILENAME, requests);
}

export async function readPricingSettings(): Promise<PricingSettings> {
  if (globalThis.__seyolPricingSettingsCache) {
    return {
      ...DEFAULT_SETTINGS,
      ...globalThis.__seyolPricingSettingsCache,
    };
  }
  const loaded = await readJsonWithFallback<Partial<PricingSettings>>(SETTINGS_FILENAME, {});
  const merged: PricingSettings = {
    ...DEFAULT_SETTINGS,
    ...loaded,
    whatsappMessageTemplate:
      loaded.whatsappMessageTemplate?.trim() || DEFAULT_WHATSAPP_PRICE_MESSAGE,
  };
  globalThis.__seyolPricingSettingsCache = merged;
  return merged;
}

export async function writePricingSettings(settings: PricingSettings): Promise<PricingSettings> {
  const merged: PricingSettings = {
    ...DEFAULT_SETTINGS,
    ...settings,
    whatsappMessageTemplate:
      settings.whatsappMessageTemplate?.trim() || DEFAULT_WHATSAPP_PRICE_MESSAGE,
  };
  globalThis.__seyolPricingSettingsCache = merged;
  await writeJsonSafe(SETTINGS_FILENAME, merged);
  if (merged.pdfDataUrl) {
    await writePdfSafe(merged.pdfDataUrl);
  }
  return merged;
}

export async function readUploadedPdfBuffer(overrideDataUrl?: string): Promise<{
  buffer: Buffer;
  fileName: string;
} | null> {
  const settings = await readPricingSettings();
  const effectiveDataUrl = overrideDataUrl || settings.pdfDataUrl;
  const effectiveFileName = settings.pdfFileName || 'SEYOL-Price-List.pdf';

  if (effectiveDataUrl) {
    const commaIdx = effectiveDataUrl.indexOf(',');
    const base64 = commaIdx >= 0 ? effectiveDataUrl.slice(commaIdx + 1) : effectiveDataUrl;
    return {
      buffer: Buffer.from(base64, 'base64'),
      fileName: effectiveFileName,
    };
  }

  for (const dir of [PRIMARY_DATA_DIR, FALLBACK_DATA_DIR]) {
    try {
      const buffer = await fs.readFile(path.join(dir, PDF_FILENAME));
      if (buffer.length > 0) {
        return { buffer, fileName: effectiveFileName };
      }
    } catch {
      // Check next directory
    }
  }

  return null;
}

/**
 * Normalizes a WhatsApp number (typically +65 xxxx xxxx or international format) to raw E.164 digits.
 */
export function toWhatsAppDigits(rawPhone: string): string {
  const digitsOnly = rawPhone.replace(/\D/g, '');
  if (!digitsOnly) return '';
  // Default Singapore 8-digit local numbers to +65
  if (digitsOnly.length === 8 && /^[689]/.test(digitsOnly)) {
    return `65${digitsOnly}`;
  }
  return digitsOnly;
}

export function formatWhatsAppMessage(
  template: string,
  params: { name: string; service: string; pdfLink: string },
): string {
  const base = template?.trim() || DEFAULT_WHATSAPP_PRICE_MESSAGE;
  let formatted = base
    .replace(/\{name\}/gi, params.name)
    .replace(/\{service\}/gi, params.service)
    .replace(/\{pdfLink\}/gi, params.pdfLink);

  if (params.pdfLink && !base.includes('{pdfLink}') && !formatted.includes(params.pdfLink)) {
    formatted = `${formatted}\n\nPrice List PDF: ${params.pdfLink}`;
  }
  return formatted;
}

export async function sendViaWhatsAppCloudApi(params: {
  recipientPhone: string;
  message: string;
  pdfBuffer: Buffer;
  pdfFileName: string;
  phoneNumberId?: string;
  accessToken?: string;
}): Promise<{ ok: boolean; reason?: string; messageId?: string }> {
  const phoneNumberId =
    params.phoneNumberId?.trim() || process.env.WHATSAPP_PHONE_NUMBER_ID?.trim();
  const accessToken =
    params.accessToken?.trim() || process.env.WHATSAPP_ACCESS_TOKEN?.trim();

  if (!phoneNumberId || !accessToken) {
    return {
      ok: false,
      reason: 'WhatsApp Business Cloud API credentials are not configured.',
    };
  }

  const toDigits = toWhatsAppDigits(params.recipientPhone);
  if (!toDigits) {
    return { ok: false, reason: 'Customer WhatsApp number is invalid.' };
  }

  try {
    // Step 1: Upload the PDF document to WhatsApp Media API
    const formData = new FormData();
    formData.append('messaging_product', 'whatsapp');
    formData.append('type', 'application/pdf');
    const pdfBlob = new Blob([new Uint8Array(params.pdfBuffer)], {
      type: 'application/pdf',
    });
    formData.append('file', pdfBlob, params.pdfFileName || 'SEYOL-Price-List.pdf');

    const mediaRes = await fetch(
      `https://graph.facebook.com/v21.0/${encodeURIComponent(phoneNumberId)}/media`,
      {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${accessToken}`,
        },
        body: formData,
      },
    );

    const mediaJson = (await mediaRes.json()) as { id?: string; error?: { message?: string } };
    if (!mediaRes.ok || !mediaJson.id) {
      return {
        ok: false,
        reason: mediaJson.error?.message || 'Failed to upload PDF media to WhatsApp Cloud API.',
      };
    }

    // Step 2: Send WhatsApp document message with editable caption
    const msgRes = await fetch(
      `https://graph.facebook.com/v21.0/${encodeURIComponent(phoneNumberId)}/messages`,
      {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${accessToken}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          messaging_product: 'whatsapp',
          recipient_type: 'individual',
          to: toDigits,
          type: 'document',
          document: {
            id: mediaJson.id,
            filename: params.pdfFileName || 'SEYOL-Price-List.pdf',
            caption: params.message,
          },
        }),
      },
    );

    const msgJson = (await msgRes.json()) as {
      messages?: Array<{ id?: string }>;
      error?: { message?: string };
    };

    if (!msgRes.ok) {
      return {
        ok: false,
        reason: msgJson.error?.message || 'WhatsApp Cloud API message delivery failed.',
      };
    }

    return {
      ok: true,
      messageId: msgJson.messages?.[0]?.id,
    };
  } catch (err) {
    return {
      ok: false,
      reason: err instanceof Error ? err.message : 'Unexpected WhatsApp Cloud API error.',
    };
  }
}
