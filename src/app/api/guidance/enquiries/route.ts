import { NextResponse } from 'next/server';
import { appendEnquiry } from '@/lib/enquiriesStore';

export async function POST(request: Request) {
  try {
    let body: any = {};
    try {
      body = await request.json();
    } catch {
      try {
        const formData = await request.formData();
        body = Object.fromEntries(formData.entries());
      } catch {
        body = {};
      }
    }

    const { fullName, email, phone, helpTopic, message, consent } = body;

    if (!fullName || !email || !helpTopic || !message) {
      return NextResponse.json(
        { error: 'Full name, email, help topic and message are required.' },
        { status: 400 }
      );
    }

    if (!consent) {
      return NextResponse.json(
        { error: 'Please accept the privacy policy to submit your enquiry.' },
        { status: 400 }
      );
    }

    const cleanName = String(fullName).trim();
    const cleanEmail = String(email).trim().toLowerCase();
    const cleanPhone = String(phone || '').trim();
    const cleanTopic = String(helpTopic).trim();
    const cleanMessage = String(message).trim();

    const saved = appendEnquiry({
      fullName: cleanName,
      email: cleanEmail,
      whatsappCountryCode: '',
      whatsappNumber: cleanPhone,
      whatsappFull: cleanPhone || 'Not provided',
      country: 'Website Guidance Form',
      selectedHelpOptions: [
        {
          category: 'Other Enquiries',
          option: cleanTopic,
        },
      ],
      journeyStage: cleanTopic,
      message: cleanMessage,
    });

    const enquiryRecord = {
      id: saved.id,
      timestamp: saved.createdAt,
      fullName: cleanName,
      email: cleanEmail,
      phone: cleanPhone || 'Not provided',
      helpTopic: cleanTopic,
      message: cleanMessage,
    };

    console.log('[SEYOL GUIDANCE ENQUIRY RECEIVED]:', enquiryRecord);

    return NextResponse.json({
      success: true,
      message: 'Enquiry received successfully.',
      data: enquiryRecord,
      enquiry: saved,
    });
  } catch (error) {
    console.error('Error handling guidance enquiry:', error);
    return NextResponse.json(
      { error: 'Failed to process enquiry.' },
      { status: 500 }
    );
  }
}

