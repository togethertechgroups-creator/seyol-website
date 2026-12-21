import { NextResponse } from 'next/server';
import {
  readResourceEmailSettings,
  readResourceLeads,
  sendStarterPackEmail,
  StarterPackLead,
  StarterPackLeadStatus,
  writeResourceEmailSettings,
  writeResourceLeads,
} from '../../../lib/resourceLeadsStore';

export const dynamic = 'force-dynamic';

export async function GET() {
  try {
    const [leads, settings] = await Promise.all([
      readResourceLeads(),
      readResourceEmailSettings(),
    ]);
    const emailConfigured = Boolean(
      settings.resendApiKey?.trim() || process.env.RESEND_API_KEY?.trim(),
    );

    return NextResponse.json({
      success: true,
      data: leads,
      emailConfigured,
      fromEmail: settings.fromEmail || process.env.RESEND_FROM_EMAIL || '',
    });
  } catch (error) {
    console.error('Failed to fetch resource leads:', error);
    return NextResponse.json(
      { success: false, error: 'Failed to load starter pack leads.' },
      { status: 500 },
    );
  }
}

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as {
      action?: string;
      name?: string;
      email?: string;
      journeyStage?: string;
      resource?: string;
      marketingConsent?: boolean;
      hp_website?: string;
      resendApiKey?: string;
      fromEmail?: string;
    };

    // Admin action: save email delivery config
    if (body.action === 'save_email_settings') {
      const saved = await writeResourceEmailSettings({
        resendApiKey: body.resendApiKey,
        fromEmail: body.fromEmail,
      });
      return NextResponse.json({
        success: true,
        emailConfigured: Boolean(
          saved.resendApiKey?.trim() || process.env.RESEND_API_KEY?.trim(),
        ),
        fromEmail: saved.fromEmail || '',
      });
    }

    // 1. Anti-spam / Honeypot check
    if (body.hp_website) {
      return NextResponse.json({
        success: true,
        message: 'Free New Parent Starter Pack request received.',
      });
    }

    // 2. Validate required fields
    const cleanName = (body.name || '').trim();
    const cleanEmail = (body.email || '').trim().toLowerCase();
    const journeyStage = (body.journeyStage || '').trim();
    const hasMarketingConsent = Boolean(body.marketingConsent);

    if (!cleanName || cleanName.length < 2) {
      return NextResponse.json(
        { error: 'Please enter your full name (minimum 2 characters).' },
        { status: 400 },
      );
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!cleanEmail || !emailRegex.test(cleanEmail)) {
      return NextResponse.json(
        { error: 'Please enter a valid email address.' },
        { status: 400 },
      );
    }

    if (!journeyStage) {
      return NextResponse.json(
        { error: 'Please select where you are in your journey.' },
        { status: 400 },
      );
    }

    if (!hasMarketingConsent) {
      return NextResponse.json(
        { error: 'Please confirm consent to receive SEYOL resources and communications.' },
        { status: 400 },
      );
    }

    // 3. Duplicate submission prevention (same normalized email)
    const existingLeads = await readResourceLeads();
    const duplicate = existingLeads.find(
      (item) => item.email.trim().toLowerCase() === cleanEmail,
    );
    if (duplicate) {
      return NextResponse.json(
        {
          error:
            'This email address has already requested the Free New Parent Starter Pack. You can download your PDF again directly.',
          duplicate: true,
        },
        { status: 409 },
      );
    }

    // 4. Attempt automatic email delivery with PDF attachment
    const dispatchResult = await sendStarterPackEmail({
      recipientName: cleanName,
      recipientEmail: cleanEmail,
      journeyStage,
    });

    const submissionData: StarterPackLead = {
      id: `lead-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
      name: cleanName,
      email: cleanEmail,
      journeyStage,
      resource: body.resource || 'Free New Parent Starter Pack',
      marketingConsent: hasMarketingConsent,
      status: dispatchResult.ok ? 'Delivered' : 'Pending Email',
      emailDispatched: dispatchResult.ok,
      emailProviderNote: dispatchResult.note,
      submittedAt: new Date().toISOString(),
    };

    const nextLeads = [submissionData, ...existingLeads];
    await writeResourceLeads(nextLeads);

    return NextResponse.json({
      success: true,
      message: dispatchResult.ok
        ? 'Your Free New Parent Starter Pack has been sent to your email and is ready for download.'
        : 'Registration saved! Your Free New Parent Starter Pack PDF download is ready.',
      data: submissionData,
    });
  } catch (error) {
    console.error('Free resource signup error:', error);
    return NextResponse.json(
      { error: 'Internal server error. Please try again.' },
      { status: 500 },
    );
  }
}

export async function PATCH(request: Request) {
  try {
    const body = (await request.json()) as {
      id?: string;
      status?: StarterPackLeadStatus;
      action?: 'update_status' | 'resend_email';
      leadSnapshot?: StarterPackLead;
    };

    const id = (body.id || '').trim();
    if (!id) {
      return NextResponse.json({ error: 'Lead ID is required.' }, { status: 400 });
    }

    let leads = await readResourceLeads();
    let target = leads.find((item) => item.id === id);
    if (!target && body.leadSnapshot) {
      target = body.leadSnapshot;
      leads = [target, ...leads];
    }

    if (!target) {
      return NextResponse.json({ error: 'Lead not found.' }, { status: 404 });
    }

    let updated = { ...target };

    if (body.action === 'resend_email') {
      const dispatchResult = await sendStarterPackEmail({
        recipientName: target.name,
        recipientEmail: target.email,
        journeyStage: target.journeyStage,
      });
      updated = {
        ...updated,
        emailDispatched: dispatchResult.ok || updated.emailDispatched,
        status: dispatchResult.ok ? 'Delivered' : updated.status,
        emailProviderNote: dispatchResult.note,
      };
    } else if (body.status) {
      updated = { ...updated, status: body.status };
    }

    const nextLeads = leads.map((item) => (item.id === id ? updated : item));
    await writeResourceLeads(nextLeads);

    return NextResponse.json({
      success: true,
      data: updated,
    });
  } catch (error) {
    console.error('Failed to update resource lead:', error);
    return NextResponse.json(
      { error: 'Failed to update lead.' },
      { status: 500 },
    );
  }
}

export async function DELETE(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const id = searchParams.get('id') || '';
    if (!id) {
      return NextResponse.json({ error: 'Lead ID is required.' }, { status: 400 });
    }

    const leads = await readResourceLeads();
    await writeResourceLeads(leads.filter((item) => item.id !== id));

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error('Failed to delete resource lead:', error);
    return NextResponse.json(
      { error: 'Failed to delete lead.' },
      { status: 500 },
    );
  }
}
