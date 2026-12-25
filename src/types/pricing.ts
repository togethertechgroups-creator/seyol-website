export type PricingRequestStatus = 'Pending' | 'Accepted' | 'Sent';

export interface PricingRequest {
  id: string;
  fullName: string;
  whatsapp: string;
  email: string;
  serviceTitle: string;
  status: PricingRequestStatus;
  createdAt: string;
  acceptedAt?: string;
  deliveryMode?: 'cloud_api' | 'whatsapp_link';
  deliveryNote?: string;
}

export interface PricingSettings {
  pdfFileName: string;
  pdfDataUrl: string;
  pdfUpdatedAt: string;
  whatsappMessageTemplate: string;
  whatsappPhoneNumberId?: string;
  whatsappAccessToken?: string;
}

export const DEFAULT_WHATSAPP_PRICE_MESSAGE =
  'Hello {name}, thank you for requesting pricing for {service} at SEYOL. Please find our price list PDF here: {pdfLink}';
