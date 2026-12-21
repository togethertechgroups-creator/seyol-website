import { NextResponse } from 'next/server';
import { readUploadedPdfBuffer } from '../../../../lib/pricingStore';

export const dynamic = 'force-dynamic';

export async function GET() {
  try {
    const pdf = await readUploadedPdfBuffer();
    if (!pdf) {
      return NextResponse.json(
        { success: false, error: 'No price list PDF has been uploaded yet.' },
        { status: 404 },
      );
    }

    const safeName = pdf.fileName.replace(/[^a-zA-Z0-9._-]/g, '_');
    return new NextResponse(new Uint8Array(pdf.buffer), {
      status: 200,
      headers: {
        'Content-Type': 'application/pdf',
        'Content-Disposition': `inline; filename="${safeName || 'SEYOL-Price-List.pdf'}"`,
        'Cache-Control': 'no-store',
      },
    });
  } catch (error) {
    console.error('Failed to serve pricing PDF:', error);
    return NextResponse.json(
      { success: false, error: 'Unable to serve price list PDF' },
      { status: 500 },
    );
  }
}
