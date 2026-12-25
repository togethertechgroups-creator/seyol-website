import { NextResponse } from 'next/server';
import {
  formatWhatsAppMessage,
  readPricingRequests,
  readPricingSettings,
  readUploadedPdfBuffer,
  sendViaWhatsAppCloudApi,
  toWhatsAppDigits,
  writePricingRequests,
  writePricingSettings,
} from '../../../lib/pricingStore';
import { PricingRequest, PricingSettings } from '../../../types/pricing';

export async function GET() {
  try {
    const requests = await readPricingRequests();
    return NextResponse.json({ success: true, data: requests });
  } catch (error) {
    console.error('Failed to fetch pricing requests:', error);
    return NextResponse.json(
      { success: false, error: 'Failed to load pricing requests' },
      { status: 500 },
    );
  }
}

export async function POST(req: Request) {
  try {
    const body = (await req.json()) as Partial<PricingRequest>;
    const fullName = (body.fullName || '').trim();
    const whatsapp = (body.whatsapp || '').trim();
    const email = (body.email || '').trim();
    const serviceTitle = (body.serviceTitle || 'SEYOL Care Services').trim();

    if (!fullName || !whatsapp || !email) {
      return NextResponse.json(
        {
          success: false,
          error: 'Name, WhatsApp Number, and Email Address are required.',
        },
        { status: 400 },
      );
    }

    const newRequest: PricingRequest = {
      id: body.id || `pr-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
      fullName,
      whatsapp,
      email,
      serviceTitle,
      status: 'Pending',
      createdAt: body.createdAt || new Date().toISOString(),
    };

    const existing = await readPricingRequests();
    const deduped = [newRequest, ...existing.filter((item) => item.id !== newRequest.id)];
    await writePricingRequests(deduped);

    return NextResponse.json({ success: true, data: newRequest });
  } catch (error) {
    console.error('Failed to save pricing request:', error);
    return NextResponse.json(
      { success: false, error: 'Failed to submit pricing request' },
      { status: 500 },
    );
  }
}

export async function PATCH(req: Request) {
  try {
    const body = (await req.json()) as {
      id?: string;
      status?: 'Pending' | 'Accepted' | 'Sent';
      origin?: string;
      requestSnapshot?: PricingRequest;
      settingsSnapshot?: PricingSettings;
    };

    const id = (body.id || '').trim();
    if (!id) {
      return NextResponse.json(
        { success: false, error: 'Pricing request ID is required.' },
        { status: 400 },
      );
    }

    // Sync any browser-persisted settings snapshot in case serverless storage restarted
    if (body.settingsSnapshot) {
      await writePricingSettings(body.settingsSnapshot);
    }

    let requests = await readPricingRequests();
    let target = requests.find((item) => item.id === id);
    if (!target && body.requestSnapshot) {
      target = body.requestSnapshot;
      requests = [target, ...requests];
    }

    if (!target) {
      return NextResponse.json(
        { success: false, error: 'Pricing request not found.' },
        { status: 404 },
      );
    }

    const nextStatus = body.status || 'Accepted';
    const settings = await readPricingSettings();
    const originUrl =
      body.origin?.replace(/\/$/, '') ||
      req.headers.get('origin')?.replace(/\/$/, '') ||
      '';
    const pdfUrl = originUrl
      ? `${originUrl}/api/pricing-settings/pdf`
      : '/api/pricing-settings/pdf';

    const formattedMessage = formatWhatsAppMessage(settings.whatsappMessageTemplate, {
      name: target.fullName,
      service: target.serviceTitle,
      pdfLink: settings.pdfFileName || settings.pdfDataUrl ? pdfUrl : '',
    });

    const phoneDigits = toWhatsAppDigits(target.whatsapp);
    const waMeUrl = phoneDigits
      ? `https://wa.me/${phoneDigits}?text=${encodeURIComponent(formattedMessage)}`
      : '';

    let deliveryMode: 'cloud_api' | 'whatsapp_link' = 'whatsapp_link';
    let deliveryNote =
      'Marked accepted and prepared WhatsApp message with hosted PDF link.';

    if (nextStatus === 'Accepted') {
      const pdfData = await readUploadedPdfBuffer(body.settingsSnapshot?.pdfDataUrl);
      if (pdfData) {
        const cloudResult = await sendViaWhatsAppCloudApi({
          recipientPhone: target.whatsapp,
          message: formattedMessage,
          pdfBuffer: pdfData.buffer,
          pdfFileName: pdfData.fileName,
          phoneNumberId:
            body.settingsSnapshot?.whatsappPhoneNumberId ?? settings.whatsappPhoneNumberId,
          accessToken:
            body.settingsSnapshot?.whatsappAccessToken ?? settings.whatsappAccessToken,
        });

        if (cloudResult.ok) {
          deliveryMode = 'cloud_api';
          deliveryNote = `PDF and WhatsApp message sent automatically via WhatsApp Cloud API (${cloudResult.messageId || 'delivered'}).`;
        } else {
          deliveryMode = 'whatsapp_link';
          deliveryNote = cloudResult.reason
            ? `${cloudResult.reason} Opened WhatsApp dispatch link with editable message and PDF link.`
            : deliveryNote;
        }
      } else {
        deliveryNote =
          'No PDF price list uploaded yet; opened WhatsApp message without PDF attachment.';
      }
    }

    let resolvedStatus = nextStatus;
    if (nextStatus === 'Accepted' && deliveryMode === 'cloud_api') {
      resolvedStatus = 'Sent';
    }

    const updatedItem: PricingRequest = {
      ...target,
      status: resolvedStatus,
      acceptedAt:
        resolvedStatus === 'Accepted' || resolvedStatus === 'Sent'
          ? target.acceptedAt || new Date().toISOString()
          : undefined,
      deliveryMode:
        resolvedStatus === 'Accepted' || resolvedStatus === 'Sent'
          ? deliveryMode
          : undefined,
      deliveryNote:
        resolvedStatus === 'Accepted' || resolvedStatus === 'Sent'
          ? deliveryNote
          : target.deliveryNote,
    };

    const updatedList = requests.map((item) => (item.id === id ? updatedItem : item));
    await writePricingRequests(updatedList);

    return NextResponse.json({
      success: true,
      data: updatedItem,
      waMeUrl,
      formattedMessage,
      pdfUrl: settings.pdfFileName || settings.pdfDataUrl ? pdfUrl : '',
      deliveryMode,
      deliveryNote,
    });
  } catch (error) {
    console.error('Failed to update pricing request:', error);
    return NextResponse.json(
      { success: false, error: 'Failed to accept pricing request' },
      { status: 500 },
    );
  }
}

export async function DELETE(req: Request) {
  try {
    const { searchParams } = new URL(req.url);
    const id = searchParams.get('id') || '';
    if (!id) {
      return NextResponse.json(
        { success: false, error: 'Request ID is required.' },
        { status: 400 },
      );
    }

    const requests = await readPricingRequests();
    const filtered = requests.filter((item) => item.id !== id);
    await writePricingRequests(filtered);

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error('Failed to delete pricing request:', error);
    return NextResponse.json(
      { success: false, error: 'Failed to delete pricing request' },
      { status: 500 },
    );
  }
}
