import { NextResponse } from 'next/server';
import { readPricingSettings, writePricingSettings } from '../../../lib/pricingStore';
import { DEFAULT_WHATSAPP_PRICE_MESSAGE, PricingSettings } from '../../../types/pricing';

export async function GET() {
  try {
    const settings = await readPricingSettings();
    const cloudApiConfigured = Boolean(
      (settings.whatsappPhoneNumberId?.trim() || process.env.WHATSAPP_PHONE_NUMBER_ID?.trim()) &&
        (settings.whatsappAccessToken?.trim() || process.env.WHATSAPP_ACCESS_TOKEN?.trim()),
    );
    return NextResponse.json({
      success: true,
      data: settings,
      cloudApiConfigured,
    });
  } catch (error) {
    console.error('Failed to load pricing settings:', error);
    return NextResponse.json(
      { success: false, error: 'Failed to load pricing settings' },
      { status: 500 },
    );
  }
}

export async function POST(req: Request) {
  try {
    const body = (await req.json()) as Partial<PricingSettings>;
    const current = await readPricingSettings();

    const nextSettings: PricingSettings = {
      pdfFileName:
        body.pdfFileName !== undefined ? body.pdfFileName : current.pdfFileName,
      pdfDataUrl:
        body.pdfDataUrl !== undefined ? body.pdfDataUrl : current.pdfDataUrl,
      pdfUpdatedAt:
        body.pdfDataUrl !== undefined
          ? body.pdfDataUrl
            ? new Date().toISOString()
            : ''
          : body.pdfUpdatedAt ?? current.pdfUpdatedAt,
      whatsappMessageTemplate:
        body.whatsappMessageTemplate !== undefined
          ? body.whatsappMessageTemplate.trim() || DEFAULT_WHATSAPP_PRICE_MESSAGE
          : current.whatsappMessageTemplate,
      whatsappPhoneNumberId:
        body.whatsappPhoneNumberId !== undefined
          ? body.whatsappPhoneNumberId.trim()
          : current.whatsappPhoneNumberId,
      whatsappAccessToken:
        body.whatsappAccessToken !== undefined
          ? body.whatsappAccessToken.trim()
          : current.whatsappAccessToken,
    };

    const saved = await writePricingSettings(nextSettings);
    const cloudApiConfigured = Boolean(
      (saved.whatsappPhoneNumberId?.trim() || process.env.WHATSAPP_PHONE_NUMBER_ID?.trim()) &&
        (saved.whatsappAccessToken?.trim() || process.env.WHATSAPP_ACCESS_TOKEN?.trim()),
    );

    return NextResponse.json({
      success: true,
      data: saved,
      cloudApiConfigured,
    });
  } catch (error) {
    console.error('Failed to save pricing settings:', error);
    return NextResponse.json(
      { success: false, error: 'Failed to save pricing settings' },
      { status: 500 },
    );
  }
}
