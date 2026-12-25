import { NextResponse } from 'next/server';
import { appendEnquiry } from '@/lib/enquiriesStore';

export async function POST(request: Request) {
  try {
    let body: Record<string, any> = {};
    try {
      body = (await request.json()) as Record<string, any>;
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
      dob,
      age,
      email,
      phone,
      currentCityCountry,
      residencyStatus,
      hasCertification,
      hasExperience,
      pathwayId,
      pathwayLabel,
      interestedLearningArea,
      completedCertificate,
      certificateFileName,
      practiceAreas,
      yearsOfExperience,
      workedCountries,
      familiesSupportedCount,
      careTypesProvided,
      preferredWorkCountry,
      preferredWorkType,
      availableFrom,
      motivation,
      willingToAttendInterview,
      preferredInterviewTiming,
      applicationAcknowledgement,
      trainingReviewAcknowledgement,
      privacyConsent,
      // Legacy compatibility fallbacks
      preferredCategory,
      caregivingExperience,
      preferredWorkLocation,
      languagesSpoken,
      workAuthorisation,
      interest,
      experience,
      message,
      consent,
    } = body;

    if (!fullName || !email) {
      return NextResponse.json(
        { error: 'Full name and email address are required.' },
        { status: 400 },
      );
    }

    const resolvedPathway =
      pathwayLabel || preferredCategory || interest || 'SEYOL Caregiver Application';
    const resolvedLocation =
      preferredWorkCountry || preferredWorkLocation || 'Open to discuss';
    const resolvedWorkType = preferredWorkType || 'Stay-in confinement nanny';
    const resolvedExperience =
      yearsOfExperience || caregivingExperience || experience || 'Not specified';
    const resolvedResidency = residencyStatus || workAuthorisation || 'Not specified';

    const detailParts = [
      dob ? `DOB: ${dob}${age !== undefined && age !== '' ? ` (Age ${age})` : ''}` : '',
      `Residency/Pass: ${resolvedResidency}`,
      hasCertification !== undefined ? `Certification: ${hasCertification ? 'Yes' : 'No'}` : '',
      hasExperience !== undefined ? `Experience: ${hasExperience ? 'Yes' : 'No'}` : '',
      `Pathway: ${resolvedPathway}`,
      interestedLearningArea ? `Learning Interest: ${interestedLearningArea}` : '',
      completedCertificate ? `Completed Course/Cert: ${completedCertificate}` : '',
      certificateFileName ? `Uploaded Certificate: ${certificateFileName}` : '',
      Array.isArray(practiceAreas) && practiceAreas.length > 0
        ? `Practice Areas: ${practiceAreas.join(', ')}`
        : '',
      yearsOfExperience ? `Years Experience: ${yearsOfExperience}` : '',
      Array.isArray(workedCountries) && workedCountries.length > 0
        ? `Worked In: ${workedCountries.join(', ')}`
        : '',
      familiesSupportedCount ? `Families Supported: ${familiesSupportedCount}` : '',
      Array.isArray(careTypesProvided) && careTypesProvided.length > 0
        ? `Care Provided: ${careTypesProvided.join(', ')}`
        : '',
      `Preferred Country: ${resolvedLocation}`,
      `Work Type: ${resolvedWorkType}`,
      `Available From: ${availableFrom || 'Immediately'}`,
      willingToAttendInterview ? `Interview Willingness: ${willingToAttendInterview}` : '',
      preferredInterviewTiming ? `Interview Timing: ${preferredInterviewTiming}` : '',
      languagesSpoken ? `Languages: ${languagesSpoken}` : '',
      motivation || message ? `Motivation: ${motivation || message}` : '',
      pathwayId ? `Pathway ID: ${pathwayId}` : '',
      applicationAcknowledgement !== undefined
        ? `Consents: AppAck=${Boolean(applicationAcknowledgement)}, TrainingAck=${Boolean(trainingReviewAcknowledgement)}, Privacy=${Boolean(privacyConsent || consent)}`
        : '',
    ]
      .filter(Boolean)
      .join(' | ');

    appendEnquiry({
      fullName: String(fullName).trim(),
      email: String(email).trim().toLowerCase(),
      whatsappCountryCode: '',
      whatsappNumber: String(phone || '').trim(),
      whatsappFull: String(phone || 'Not provided').trim(),
      country: String(currentCityCountry || resolvedLocation || 'Careers & Training').trim(),
      selectedHelpOptions: [
        {
          category: 'Careers & Training',
          option: String(resolvedPathway),
        },
      ],
      journeyStage: `Careers (${resolvedPathway} • ${resolvedExperience})`,
      message: detailParts,
    });

    if (process.env.RESEND_API_KEY) {
      try {
        await fetch('https://api.resend.com/emails', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${process.env.RESEND_API_KEY}`,
          },
          body: JSON.stringify({
            from: 'SEYOL Careers <noreply@seyolpregnancycare.com>',
            to: ['hello@seyolpregnancycare.com'],
            subject: `New SEYOL Caregiver Application from ${fullName} (${resolvedPathway})`,
            html: `
              <h2>New SEYOL Caregiver Application</h2>
              <p><strong>Name:</strong> ${fullName}</p>
              <p><strong>Email:</strong> ${email}</p>
              <p><strong>WhatsApp:</strong> ${phone || 'N/A'}</p>
              <p><strong>DOB / Age:</strong> ${dob || 'N/A'} (${age ?? 'N/A'})</p>
              <p><strong>Country / Residency:</strong> ${currentCityCountry || 'N/A'} (${resolvedResidency})</p>
              <p><strong>Pathway:</strong> ${resolvedPathway}</p>
              <p><strong>Work Preference:</strong> ${resolvedLocation} — ${resolvedWorkType} (Available: ${availableFrom || 'N/A'})</p>
              <p><strong>Details:</strong> ${detailParts}</p>
              <p><small>Submitted on ${new Date().toLocaleString()}</small></p>
            `,
          }),
        });
      } catch (err) {
        console.error('[Resend Email Error - Careers Apply]:', err);
      }
    }

    return NextResponse.json(
      {
        success: true,
        message: 'Your application has been received by our recruitment team.',
        application: {
          fullName,
          email,
          pathway: resolvedPathway,
        },
      },
      { status: 200 },
    );
  } catch (error) {
    console.error('Error processing career application:', error);
    return NextResponse.json(
      { error: 'Internal server error while processing application' },
      { status: 500 },
    );
  }
}
