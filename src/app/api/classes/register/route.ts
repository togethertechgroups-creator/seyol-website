import { NextResponse } from 'next/server';
import { promises as fs } from 'fs';
import path from 'path';
import { getEnquiries, saveEnquiries } from '@/lib/enquiriesStore';
import { SeyolCareEnquiry } from '@/types/enquiry';
import { readResourceEmailSettings } from '@/lib/resourceLeadsStore';
import {
  readPricingSettings,
  toWhatsAppDigits,
} from '@/lib/pricingStore';

export const dynamic = 'force-dynamic';

interface ClassRegistrationRecord {
  id: string;
  mode: 'free' | 'paid' | 'waitlist';
  classTitle: string;
  scheduleDate?: string;
  scheduleDay?: string;
  scheduleTime?: string;
  timezone: string;
  fullName: string;
  countryCode: string;
  whatsapp: string;
  email: string;
  city?: string;
  learningGoal?: string;
  stage: string;
  termsAccepted: boolean;
  marketingConsent: boolean;
  createdAt: string;
}

const PRIMARY_DIR = path.join(process.cwd(), 'src', 'data');
const FALLBACK_DIR = path.join('/tmp', 'seyol-classes');
const FILENAME = 'class-registrations.json';

declare global {
  var __seyolClassRegistrationsCache: ClassRegistrationRecord[] | undefined;
}

async function readRegistrations(): Promise<ClassRegistrationRecord[]> {
  if (globalThis.__seyolClassRegistrationsCache) {
    return globalThis.__seyolClassRegistrationsCache;
  }
  for (const dir of [PRIMARY_DIR, FALLBACK_DIR]) {
    try {
      const raw = await fs.readFile(path.join(dir, FILENAME), 'utf-8');
      if (raw.trim()) {
        const parsed = JSON.parse(raw) as ClassRegistrationRecord[];
        if (Array.isArray(parsed)) {
          globalThis.__seyolClassRegistrationsCache = parsed;
          return parsed;
        }
      }
    } catch {
      // Check next location
    }
  }
  return [];
}

async function writeRegistrations(records: ClassRegistrationRecord[]): Promise<void> {
  globalThis.__seyolClassRegistrationsCache = records;
  const serialized = JSON.stringify(records, null, 2);
  for (const dir of [PRIMARY_DIR, FALLBACK_DIR]) {
    try {
      await fs.mkdir(dir, { recursive: true });
      await fs.writeFile(path.join(dir, FILENAME), serialized, 'utf-8');
      return;
    } catch {
      // Fall through in read-only environment
    }
  }
}

export async function GET() {
  try {
    const records = await readRegistrations();
    return NextResponse.json({ success: true, data: records });
  } catch (error) {
    console.error('Failed to read class registrations:', error);
    return NextResponse.json(
      { success: false, error: 'Failed to load class registrations.' },
      { status: 500 },
    );
  }
}

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as Partial<ClassRegistrationRecord>;

    const mode: 'free' | 'paid' | 'waitlist' =
      body.mode === 'paid' || body.mode === 'waitlist' ? body.mode : 'free';
    const fullName = (body.fullName || '').trim();
    const countryCode = (body.countryCode || '+65').trim();
    const whatsapp = (body.whatsapp || '').trim();
    const email = (body.email || '').trim().toLowerCase();
    const stage = (body.stage || '').trim();
    const city = (body.city || '').trim();
    const learningGoal = (body.learningGoal || '').trim();
    const termsAccepted = Boolean(body.termsAccepted);
    const marketingConsent = Boolean(body.marketingConsent);
    const classTitle = (body.classTitle || 'SEYOL Class Waitlist').trim();
    const scheduleDate = (body.scheduleDate || '').trim();
    const scheduleDay = (body.scheduleDay || '').trim();
    const scheduleTime = (body.scheduleTime || '').trim();
    const timezone = (body.timezone || 'SGT').trim();

    if (!fullName || fullName.length < 2) {
      return NextResponse.json(
        { error: 'Please enter your full name.' },
        { status: 400 },
      );
    }

    const phoneDigits = whatsapp.replace(/[^\d]/g, '');
    if (!phoneDigits || phoneDigits.length < 6) {
      return NextResponse.json(
        { error: 'Please enter a valid WhatsApp number.' },
        { status: 400 },
      );
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return NextResponse.json(
        { error: 'Please enter a valid email address.' },
        { status: 400 },
      );
    }

    if (!stage) {
      return NextResponse.json(
        { error: 'Please select which stage best describes you now.' },
        { status: 400 },
      );
    }

    if (!termsAccepted) {
      return NextResponse.json(
        { error: 'Please agree to the Terms & Conditions and Privacy Policy.' },
        { status: 400 },
      );
    }

    const id = `CLS-${Date.now().toString(36).toUpperCase()}-${Math.floor(100 + Math.random() * 900)}`;
    const record: ClassRegistrationRecord = {
      id,
      mode,
      classTitle,
      scheduleDate,
      scheduleDay,
      scheduleTime,
      timezone,
      fullName,
      countryCode,
      whatsapp,
      email,
      city,
      learningGoal,
      stage,
      termsAccepted,
      marketingConsent,
      createdAt: new Date().toISOString(),
    };

    const existing = await readRegistrations();
    await writeRegistrations([record, ...existing]);

    // Also save into Admin Enquiries list so Admin Panel displays all leads
    try {
      const enquiries = getEnquiries();
      const summaryLines = [
        mode === 'waitlist'
          ? 'Type: Class Waitlist Request'
          : `Type: ${mode === 'paid' ? 'Paid Class (Added to Cart)' : 'Free Class Registration'}`,
        mode !== 'waitlist' && scheduleDay && scheduleDate
          ? `Schedule: ${scheduleDay}, ${scheduleDate}${scheduleTime ? ` • ${scheduleTime}` : ''}`
          : '',
        city ? `City: ${city}` : '',
        learningGoal ? `Learning Goals: ${learningGoal}` : '',
        `Updates Consent: ${marketingConsent ? 'Yes' : 'No'}`,
      ]
        .filter(Boolean)
        .join(' | ');

      const enquiryEntry: SeyolCareEnquiry = {
        id,
        fullName,
        email,
        whatsappCountryCode: countryCode,
        whatsappNumber: whatsapp,
        whatsappFull: `${countryCode} ${whatsapp}`.trim(),
        country: city || 'Singapore',
        selectedHelpOptions: [
          {
            category: 'Classes',
            option: mode === 'waitlist' ? 'Class Waitlist' : classTitle,
          },
        ],
        journeyStage: stage,
        message: summaryLines,
        createdAt: record.createdAt,
        status: 'New',
        adminNotes: '',
      };

      saveEnquiries([enquiryEntry, ...enquiries]);
    } catch {
      // Non-fatal in serverless read-only environments
    }

    // Automated email & WhatsApp confirmation for Free Class & Waitlist submissions
    let emailSent = false;
    let whatsappSent = false;

    if (mode === 'free' || mode === 'waitlist') {
      try {
        const emailSettings = await readResourceEmailSettings();
        const apiKey =
          emailSettings.resendApiKey?.trim() || process.env.RESEND_API_KEY?.trim();
        const fromEmail =
          emailSettings.fromEmail?.trim() ||
          process.env.RESEND_FROM_EMAIL?.trim() ||
          'SEYOL Mother & Baby Care <onboarding@resend.dev>';

        if (apiKey) {
          const subject =
            mode === 'waitlist'
              ? 'You Are on the SEYOL Class Waitlist'
              : `Confirmed: ${classTitle} — Free Class Registration`;
          const scheduleHtml =
            mode === 'waitlist'
              ? '<p>Thank you for joining the SEYOL Class Waitlist. We will notify you as soon as upcoming class dates open.</p>'
              : `<p><strong>Class:</strong> ${classTitle}<br/><strong>Date:</strong> ${scheduleDay}, ${scheduleDate}<br/><strong>Time:</strong> ${scheduleTime}</p><p>Your class access link and joining instructions will be shared ahead of the session.</p>`;

          const emailRes = await fetch('https://api.resend.com/emails', {
            method: 'POST',
            headers: {
              'Content-Type': 'application/json',
              Authorization: `Bearer ${apiKey}`,
            },
            body: JSON.stringify({
              from: fromEmail,
              to: [email],
              subject,
              html: `
                <div style="font-family: Arial, sans-serif; color: #3A1D1D; max-width: 560px;">
                  <h2 style="color: #7B1131;">Hello ${fullName},</h2>
                  ${scheduleHtml}
                  <p style="margin-top: 20px; font-size: 13px; color: #5C4541;">
                    Warm regards,<br/><strong>SEYOL Mother &amp; Baby Care</strong>
                  </p>
                </div>
              `,
            }),
          });
          emailSent = emailRes.ok;
        }
      } catch {
        // Ignore non-fatal email provider errors
      }

      try {
        const pricingSettings = await readPricingSettings();
        const phoneNumberId =
          pricingSettings.whatsappPhoneNumberId?.trim() ||
          process.env.WHATSAPP_PHONE_NUMBER_ID?.trim();
        const accessToken =
          pricingSettings.whatsappAccessToken?.trim() ||
          process.env.WHATSAPP_ACCESS_TOKEN?.trim();

        if (phoneNumberId && accessToken) {
          const fullWaDigits = toWhatsAppDigits(`${countryCode}${phoneDigits}`);
          const waText =
            mode === 'waitlist'
              ? `Hello ${fullName}, thank you for joining the SEYOL Class Waitlist! We will notify you with upcoming class dates and priority registration details.`
              : `Hello ${fullName}, your free registration for "${classTitle}" (${scheduleDay}, ${scheduleDate} at ${scheduleTime}) is confirmed! Your class access details will be shared with you shortly.`;

          if (fullWaDigits) {
            const waRes = await fetch(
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
                  to: fullWaDigits,
                  type: 'text',
                  text: { body: waText },
                }),
              },
            );
            whatsappSent = waRes.ok;
          }
        }
      } catch {
        // Ignore non-fatal WhatsApp errors
      }
    }

    return NextResponse.json({
      success: true,
      registrationId: id,
      emailSent,
      whatsappSent,
      data: record,
    });
  } catch (error) {
    console.error('Error processing class registration:', error);
    return NextResponse.json(
      { error: 'Unable to submit registration right now. Please try again.' },
      { status: 500 },
    );
  }
}
