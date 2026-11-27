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

    const {
      fullName,
      email,
      phone,
      currentCityCountry,
      preferredCategory,
      caregivingExperience,
      preferredWorkLocation,
      availableFrom,
      languagesSpoken,
      workAuthorisation,
      interest,
      experience,
      message,
      consent
    } = body;

    if (!fullName || !email) {
      return NextResponse.json(
        { error: 'Full name and email are required.' },
        { status: 400 }
      );
    }

    const applicationDetails = {
      timestamp: new Date().toISOString(),
      fullName,
      email,
      phone: phone || 'Not provided',
      currentCityCountry: currentCityCountry || 'Not specified',
      preferredCategory: preferredCategory || interest || 'Stay-in Confinement Nanny',
      caregivingExperience: caregivingExperience || experience || 'Not specified',
      preferredWorkLocation: preferredWorkLocation || 'Flexible',
      availableFrom: availableFrom || 'Immediately',
      languagesSpoken: languagesSpoken || 'Not specified',
      workAuthorisation: workAuthorisation || 'Not specified',
      message: message || '',
      consent: !!consent,
      recipientEmail: 'hello@seyolpregnancycare.com'
    };

    console.log('[SEYOL RECRUITMENT APPLICATION RECEIVED]:', applicationDetails);

    // Store in Care Enquiries so all submissions appear in Admin Care Enquiries
    appendEnquiry({
      fullName: String(fullName).trim(),
      email: String(email).trim().toLowerCase(),
      whatsappCountryCode: '',
      whatsappNumber: String(phone || '').trim(),
      whatsappFull: String(phone || 'Not provided').trim(),
      country: String(currentCityCountry || preferredWorkLocation || 'Careers & Training').trim(),
      selectedHelpOptions: [
        {
          category: 'Careers & Training',
          option: String(applicationDetails.preferredCategory),
        },
      ],
      journeyStage: `Careers & Training (${applicationDetails.caregivingExperience})`,
      message: [
        `Preferred Category: ${applicationDetails.preferredCategory}`,
        `Experience: ${applicationDetails.caregivingExperience}`,
        `Work Location: ${applicationDetails.preferredWorkLocation}`,
        `Available From: ${applicationDetails.availableFrom}`,
        `Languages: ${applicationDetails.languagesSpoken}`,
        message ? `Message: ${message}` : '',
      ]
        .filter(Boolean)
        .join(' | '),
    });

    if (process.env.RESEND_API_KEY) {
      try {
        await fetch('https://api.resend.com/emails', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${process.env.RESEND_API_KEY}`
          },
          body: JSON.stringify({
            from: 'SEYOL Careers <noreply@seyolpregnancycare.com>',
            to: ['hello@seyolpregnancycare.com'],
            subject: `New SEYOL Caregiver Application from ${fullName} (${applicationDetails.preferredCategory})`,
            html: `
              <h2>New SEYOL Recruitment Application</h2>
              <p><strong>Name:</strong> ${fullName}</p>
              <p><strong>Email:</strong> ${email}</p>
              <p><strong>Phone / WhatsApp:</strong> ${phone || 'N/A'}</p>
              <p><strong>Current Location:</strong> ${currentCityCountry || 'N/A'}</p>
              <p><strong>Preferred Category:</strong> ${applicationDetails.preferredCategory}</p>
              <p><strong>Experience:</strong> ${applicationDetails.caregivingExperience}</p>
              <p><strong>Preferred Work Location:</strong> ${applicationDetails.preferredWorkLocation}</p>
              <p><strong>Available From:</strong> ${applicationDetails.availableFrom}</p>
              <p><strong>Languages Spoken:</strong> ${applicationDetails.languagesSpoken}</p>
              <p><strong>Work Authorisation:</strong> ${applicationDetails.workAuthorisation}</p>
              <p><strong>Applicant Message:</strong></p>
              <blockquote>${message || 'None provided'}</blockquote>
              <p><small>Submitted on ${new Date().toLocaleString()}</small></p>
            `
          })
        });
      } catch (err) {
        console.error('[Resend Email Error - Careers Apply]:', err);
      }
    }

    return NextResponse.json({
      success: true,
      message: 'Your application has been received. Our recruitment team will review your details and contact suitable candidates shortly.',
      data: applicationDetails
    });
  } catch (error: any) {
    console.error('[CAREERS APPLY ROUTE ERROR]:', error);
    return NextResponse.json(
      { error: 'An unexpected error occurred while processing your application.' },
      { status: 500 }
    );
  }
}
