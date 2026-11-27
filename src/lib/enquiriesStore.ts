import fs from 'fs';
import path from 'path';
import { SeyolCareEnquiry } from '@/types/enquiry';

const dataFilePath = path.resolve(process.cwd(), 'src/data/enquiries.json');

export function getEnquiries(): SeyolCareEnquiry[] {
  try {
    if (fs.existsSync(dataFilePath)) {
      const fileData = fs.readFileSync(dataFilePath, 'utf8');
      const parsed = JSON.parse(fileData);
      return Array.isArray(parsed) ? parsed : [];
    }
  } catch (error) {
    console.error('Error reading enquiries.json:', error);
  }
  return [];
}

export function saveEnquiries(enquiries: SeyolCareEnquiry[]) {
  try {
    const dir = path.dirname(dataFilePath);
    if (!fs.existsSync(dir)) {
      fs.mkdirSync(dir, { recursive: true });
    }
    fs.writeFileSync(dataFilePath, JSON.stringify(enquiries, null, 2), 'utf8');
  } catch (error) {
    console.error('Error writing enquiries.json:', error);
  }
}

export function appendEnquiry(
  partial: Omit<SeyolCareEnquiry, 'id' | 'createdAt' | 'status' | 'adminNotes'> &
    Partial<Pick<SeyolCareEnquiry, 'id' | 'createdAt' | 'status' | 'adminNotes'>>
): SeyolCareEnquiry {
  const existing = getEnquiries();
  const id =
    partial.id ||
    `ENQ-${Date.now().toString(36).toUpperCase()}-${Math.floor(100 + Math.random() * 900)}`;

  const newRecord: SeyolCareEnquiry = {
    id,
    fullName: partial.fullName,
    email: partial.email,
    whatsappCountryCode: partial.whatsappCountryCode || '',
    whatsappNumber: partial.whatsappNumber || '',
    whatsappFull: partial.whatsappFull || partial.whatsappNumber || 'Not provided',
    country: partial.country || 'Not specified',
    selectedHelpOptions: Array.isArray(partial.selectedHelpOptions)
      ? partial.selectedHelpOptions
      : [],
    journeyStage: partial.journeyStage || 'General Enquiry',
    message: partial.message || '',
    createdAt: partial.createdAt || new Date().toISOString(),
    status: partial.status || 'New',
    adminNotes: partial.adminNotes || '',
  };

  existing.unshift(newRecord);
  saveEnquiries(existing);
  return newRecord;
}
