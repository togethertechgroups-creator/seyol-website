import { promises as fs } from 'fs';
import path from 'path';

export type StarterPackLeadStatus = 'Delivered' | 'Pending Email' | 'Followed Up';

export interface StarterPackLead {
  id: string;
  name: string;
  email: string;
  journeyStage: string;
  resource: string;
  marketingConsent: boolean;
  status: StarterPackLeadStatus;
  emailDispatched: boolean;
  emailProviderNote?: string;
  submittedAt: string;
}

export interface ResourceEmailSettings {
  resendApiKey?: string;
  fromEmail?: string;
}

const PRIMARY_DATA_DIR = path.join(process.cwd(), 'src', 'data');
const FALLBACK_DATA_DIR = path.join('/tmp', 'seyol-resource-leads');

const LEADS_FILENAME = 'resource-leads.json';
const EMAIL_SETTINGS_FILENAME = 'resource-email-settings.json';

declare global {
  var __seyolResourceLeadsCache: StarterPackLead[] | undefined;
  var __seyolResourceEmailSettingsCache: ResourceEmailSettings | undefined;
}

async function readJsonSafe<T>(filename: string, fallback: T): Promise<T> {
  for (const dir of [PRIMARY_DATA_DIR, FALLBACK_DATA_DIR]) {
    try {
      const raw = await fs.readFile(path.join(dir, filename), 'utf-8');
      if (raw.trim()) return JSON.parse(raw) as T;
    } catch {
      // Try fallback directory
    }
  }
  return fallback;
}

async function writeJsonSafe(filename: string, data: unknown): Promise<void> {
  const serialized = JSON.stringify(data, null, 2);
  for (const dir of [PRIMARY_DATA_DIR, FALLBACK_DATA_DIR]) {
    try {
      await fs.mkdir(dir, { recursive: true });
      await fs.writeFile(path.join(dir, filename), serialized, 'utf-8');
      return;
    } catch {
      // Serverless read-only FS fallback
    }
  }
}

export async function readResourceLeads(): Promise<StarterPackLead[]> {
  if (globalThis.__seyolResourceLeadsCache) {
    return globalThis.__seyolResourceLeadsCache;
  }
  const loaded = await readJsonSafe<StarterPackLead[]>(LEADS_FILENAME, []);
  const normalized = Array.isArray(loaded) ? loaded : [];
  globalThis.__seyolResourceLeadsCache = normalized;
  return normalized;
}

export async function writeResourceLeads(leads: StarterPackLead[]): Promise<void> {
  globalThis.__seyolResourceLeadsCache = leads;
  await writeJsonSafe(LEADS_FILENAME, leads);
}

export async function readResourceEmailSettings(): Promise<ResourceEmailSettings> {
  if (globalThis.__seyolResourceEmailSettingsCache) {
    return globalThis.__seyolResourceEmailSettingsCache;
  }
  const loaded = await readJsonSafe<ResourceEmailSettings>(EMAIL_SETTINGS_FILENAME, {});
  globalThis.__seyolResourceEmailSettingsCache = loaded;
  return loaded;
}

export async function writeResourceEmailSettings(
  settings: ResourceEmailSettings,
): Promise<ResourceEmailSettings> {
  const next: ResourceEmailSettings = {
    resendApiKey: settings.resendApiKey?.trim() || '',
    fromEmail: settings.fromEmail?.trim() || '',
  };
  globalThis.__seyolResourceEmailSettingsCache = next;
  await writeJsonSafe(EMAIL_SETTINGS_FILENAME, next);
  return next;
}

function escapePdfString(str: string): string {
  return str.replace(/\\/g, '\\\\').replace(/\(/g, '\\(').replace(/\)/g, '\\)');
}

/**
 * Generates a lightweight PDF 1.4 Buffer for email attachment delivery.
 */
export function buildStarterPackPdfBuffer(name: string, email: string, journeyStage: string): Buffer {
  const lines = [
    'SEYOL - Free New Parent Starter Pack',
    `Prepared for: ${name} (${email})`,
    `Journey Stage: ${journeyStage || 'New Parent'}`,
    '',
    'Included 5-in-1 Checklists & Guides:',
    '1. Hospital Packing Guide - Labour, birth and hospital stay checklist.',
    '2. Baby Tracker - Daily newborn feeds, sleep and routine log.',
    '3. Baby Bath Preparation - Items to prepare for your baby bath routine.',
    '4. Postpartum Meal Planner - Planner to organise confinement meals.',
    '5. Newborn Cues Guide - Chart covering common baby cues & soothing.',
    '',
    'Thank you for welcoming SEYOL into your parenting journey.',
  ];

  let textOps = 'BT\n/F1 18 Tf\n50 750 Td\n';
  lines.forEach((line, idx) => {
    const clean = escapePdfString(line);
    if (idx === 0) {
      textOps += `(${clean}) Tj\n/F1 11 Tf\n0 -28 Td\n`;
    } else {
      textOps += `(${clean}) Tj\n0 -18 Td\n`;
    }
  });
  textOps += 'ET';

  const objects: string[] = [];
  objects.push('1 0 obj\n<< /Type /Catalog /Pages 2 0 R >>\nendobj\n');
  objects.push('2 0 obj\n<< /Type /Pages /Kids [3 0 R] /Count 1 >>\nendobj\n');
  objects.push(
    '3 0 obj\n<< /Type /Page /Parent 2 0 R /MediaBox [0 0 612 792] /Contents 4 0 R /Resources << /Font << /F1 5 0 R >> >> >>\nendobj\n',
  );
  objects.push(
    `4 0 obj\n<< /Length ${Buffer.byteLength(textOps, 'utf-8')} >>\nstream\n${textOps}\nendstream\nendobj\n`,
  );
  objects.push(
    '5 0 obj\n<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica >>\nendobj\n',
  );

  let pdf = '%PDF-1.4\n';
  const offsets: number[] = [0];
  for (const obj of objects) {
    offsets.push(Buffer.byteLength(pdf, 'utf-8'));
    pdf += obj;
  }
  const xrefPos = Buffer.byteLength(pdf, 'utf-8');
  pdf += `xref\n0 ${objects.length + 1}\n0000000000 65535 f \n`;
  for (let i = 1; i <= objects.length; i++) {
    pdf += `${String(offsets[i]).padStart(10, '0')} 00000 n \n`;
  }
  pdf += `trailer\n<< /Size ${objects.length + 1} /Root 1 0 R >>\nstartxref\n${xrefPos}\n%%EOF`;

  return Buffer.from(pdf, 'utf-8');
}

export async function sendStarterPackEmail(params: {
  recipientName: string;
  recipientEmail: string;
  journeyStage: string;
}): Promise<{ ok: boolean; note: string }> {
  const saved = await readResourceEmailSettings();
  const apiKey = saved.resendApiKey?.trim() || process.env.RESEND_API_KEY?.trim();
  const fromEmail =
    saved.fromEmail?.trim() ||
    process.env.RESEND_FROM_EMAIL?.trim() ||
    'SEYOL Care <onboarding@resend.dev>';

  if (!apiKey) {
    return {
      ok: false,
      note: 'Email service API key (RESEND_API_KEY) not configured; instant browser PDF download triggered.',
    };
  }

  try {
    const pdfBuffer = buildStarterPackPdfBuffer(
      params.recipientName,
      params.recipientEmail,
      params.journeyStage,
    );

    const res = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${apiKey}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        from: fromEmail,
        to: [params.recipientEmail],
        subject: 'Your SEYOL Free New Parent Starter Pack',
        html: `
          <div style="font-family:sans-serif;color:#3A1D1D;max-width:600px;margin:0 auto;padding:24px;background:#FAF6EE;border-radius:16px;">
            <h2 style="color:#7B1131;margin-top:0;">Your Free New Parent Starter Pack</h2>
            <p>Hello ${params.recipientName},</p>
            <p>Thank you for requesting SEYOL's <strong>Free New Parent Starter Pack</strong> for your stage (<em>${params.journeyStage}</em>). Your complete 5-in-1 PDF bundle is attached to this email:</p>
            <ul>
              <li><strong>Hospital Packing Guide</strong> — Checklist for labour, birth and hospital stay</li>
              <li><strong>Baby Tracker</strong> — Daily tracker for feeds, sleep and routine</li>
              <li><strong>Baby Bath Preparation</strong> — Checklist for your baby's bath routine</li>
              <li><strong>Postpartum Meal Planner</strong> — Planner to organise confinement meals</li>
              <li><strong>Newborn Cues Guide</strong> — Chart covering baby cues and soothing techniques</li>
            </ul>
            <p style="margin-top:20px;">Warm regards,<br/><strong>SEYOL Mother &amp; Baby Care</strong></p>
          </div>
        `,
        attachments: [
          {
            filename: 'SEYOL-Free-New-Parent-Starter-Pack.pdf',
            content: pdfBuffer.toString('base64'),
          },
        ],
      }),
    });

    const json = (await res.json()) as { id?: string; message?: string };
    if (!res.ok) {
      return {
        ok: false,
        note: json.message || 'Resend email delivery failed.',
      };
    }

    return {
      ok: true,
      note: `Starter Pack PDF emailed via Resend (${json.id || 'sent'}).`,
    };
  } catch (err) {
    return {
      ok: false,
      note: err instanceof Error ? err.message : 'Unexpected email delivery error.',
    };
  }
}
