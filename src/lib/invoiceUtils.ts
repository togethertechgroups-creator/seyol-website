import {
  CareInvoice,
  ClientPortalProfile,
  ProductOrder,
  SeyolInvoice,
  SeyolInvoiceLineItem,
} from '../types';

export const SEYOL_INVOICE_DEFAULTS = {
  agencyName: 'SEYOL - Pregnancy Care Services & Employment Agency',
  licenseNumber: 'EA Licence No. 25C2764',
  agencyPhones: ['+65 91461640', '+65 98866462'],
  agencyWebsite: 'www.seyolpregnancycare.com',
  agencyEmail: 'seyolservices@gmail.com',
  agencySocials: 'Facebook, Instagram, Twitter @ seyolsgindiandoula',
  accountName: 'SEYOL PREGNANCY CARE SERVICES',
  accountNumber: '3303257290',
  accountType: 'Current',
  bankName: 'United Overseas Bank (UOB)',
  uenPayNow: '53456369D (PayNow)',
};

const MONTH_NAMES = [
  'January',
  'February',
  'March',
  'April',
  'May',
  'June',
  'July',
  'August',
  'September',
  'October',
  'November',
  'December',
];

/**
 * Formats an ISO/YYYY-MM-DD date string to "20 November 2026" style matching the SEYOL invoice template.
 * Passes through already human-formatted dates unchanged.
 */
export function formatInvoiceDate(dateInput?: string): string {
  if (!dateInput) {
    const now = new Date();
    return `${now.getDate()} ${MONTH_NAMES[now.getMonth()]} ${now.getFullYear()}`;
  }
  const trimmed = dateInput.trim();
  const isoMatch = /^(\d{4})-(\d{2})-(\d{2})/.exec(trimmed);
  if (isoMatch) {
    const year = Number(isoMatch[1]);
    const monthIndex = Number(isoMatch[2]) - 1;
    const day = Number(isoMatch[3]);
    if (monthIndex >= 0 && monthIndex < 12) {
      return `${day} ${MONTH_NAMES[monthIndex]} ${year}`;
    }
  }
  const parsed = new Date(trimmed);
  if (!Number.isNaN(parsed.getTime()) && /\d{4}/.test(trimmed) && !/[a-zA-Z]{3,}/.test(trimmed)) {
    return `${parsed.getDate()} ${MONTH_NAMES[parsed.getMonth()]} ${parsed.getFullYear()}`;
  }
  return trimmed;
}

/**
 * Formats monetary amounts consistently ($1,900.00 for SGD, ₹1,900.00 or Rs. 1,900.00 for INR).
 * Use asciiSafe = true when rendering with jsPDF standard fonts where U+20B9 is not supported.
 */
export function formatInvoiceCurrency(
  amount: number,
  currency: 'SGD' | 'INR' = 'SGD',
  asciiSafe = false
): string {
  const safeNum = Number.isFinite(amount) ? amount : 0;
  const isNegative = safeNum < 0;
  const absFormatted = Math.abs(safeNum).toLocaleString('en-US', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  });
  const prefix = currency === 'INR' ? (asciiSafe ? 'Rs. ' : '₹') : '$';
  return `${isNegative ? '-' : ''}${prefix}${absFormatted}`;
}

export function generateInvoiceNumber(): string {
  const year = new Date().getFullYear();
  const seq = Math.floor(1000 + Math.random() * 9000);
  return `${year}${seq}`;
}

export function buildDefaultTerms(serviceStartDate?: string): string[] {
  const startLabel = formatInvoiceDate(serviceStartDate || new Date().toISOString().split('T')[0]);
  return [
    'This payment made in advance is non-refundable.',
    'Services will not be available on Sundays unless specifically requested.',
    'Any changes to session timing or cancellations must be communicated to us 24 hours in advance. Failure to do so will result in the deduction of one session from your booking.',
    'All SEYOL packages are non-modifiable, including the number of sessions. However, you have the option to extend or add sessions separately.',
    `The services will be provided by any of our SEYOL team member & will commence from ${startLabel} onwards.`,
  ];
}

/**
 * Converts a completed website ProductOrder (Stripe / Checkout / Service Booking) into a structured SeyolInvoice.
 */
export function buildSeyolInvoiceFromOrder(
  order: ProductOrder,
  options?: {
    paymentPlan?: 'full' | 'deposit';
    fullPackageAmount?: number;
    serviceStartDate?: string;
    invoiceNumber?: string;
  }
): SeyolInvoice {
  const currency: 'SGD' | 'INR' =
    (order.currency || '').toUpperCase() === 'SGD' ? 'SGD' : 'INR';

  const todayIso = order.createdAt
    ? order.createdAt.split('T')[0]
    : new Date().toISOString().split('T')[0];

  const startDate =
    options?.serviceStartDate ||
    order.serviceDetails?.bookingDate ||
    todayIso;

  const lineItems: SeyolInvoiceLineItem[] = (order.items || []).map((item, idx) => {
    const codePrefix = order.orderType === 'service' ? 'SVC' : 'SEY';
    const rawCode =
      item.productId && item.productId.length <= 10 && !item.productId.startsWith('item-')
        ? item.productId.toUpperCase()
        : `${codePrefix}${idx + 1}`;
    const desc = item.volumeOrType
      ? `${item.title} (${item.volumeOrType})`
      : item.title;

    const sessionsLabel =
      order.orderType === 'service' && order.serviceDetails?.sessions
        ? String(order.serviceDetails.sessions)
        : String(item.quantity || 1);

    return {
      id: `li-${idx}-${item.productId || 'item'}`,
      code: rawCode,
      description: desc,
      sessions: sessionsLabel,
      totalAmount: Number(item.price) * Number(item.quantity || 1),
    };
  });

  if (order.discount && order.discount > 0) {
    lineItems.push({
      id: 'li-discount',
      code: 'DISC',
      description: 'Bundle / Promotional Savings Discount',
      sessions: '1',
      totalAmount: -Math.abs(order.discount),
    });
  }

  if (lineItems.length === 0) {
    lineItems.push({
      id: 'li-default',
      code: order.orderType === 'service' ? 'SVC1' : 'SEY1',
      description:
        order.serviceDetails?.serviceTitle ||
        'SEYOL Mother & Baby Care Purchase',
      sessions: order.serviceDetails?.sessions || '1',
      totalAmount: order.totalAmount,
    });
  }

  const fullTotal =
    options?.paymentPlan === 'deposit' &&
    options.fullPackageAmount &&
    options.fullPackageAmount > order.totalAmount
      ? options.fullPackageAmount
      : order.totalAmount;

  const isDeposit =
    options?.paymentPlan === 'deposit' && fullTotal > order.totalAmount;

  const advancePct =
    fullTotal > 0 ? Math.round((order.totalAmount / fullTotal) * 100) : 100;
  const balanceAmount = isDeposit ? Math.max(0, fullTotal - order.totalAmount) : 0;
  const formattedDate = formatInvoiceDate(todayIso);

  const paymentMethodLabel =
    order.paymentMethod === 'stripe'
      ? 'Stripe Online Gateway'
      : (order.paymentMethod || 'Online Payment').toUpperCase();

  return {
    id: `inv-order-${order.id}`,
    invoiceNumber: options?.invoiceNumber || order.orderNumber || generateInvoiceNumber(),
    invoiceDate: todayIso,
    dueDate: todayIso,
    serviceStartDate: startDate,
    agencyName: SEYOL_INVOICE_DEFAULTS.agencyName,
    licenseNumber: SEYOL_INVOICE_DEFAULTS.licenseNumber,
    agencyPhones: [...SEYOL_INVOICE_DEFAULTS.agencyPhones],
    agencyWebsite: SEYOL_INVOICE_DEFAULTS.agencyWebsite,
    agencyEmail: SEYOL_INVOICE_DEFAULTS.agencyEmail,
    agencySocials: SEYOL_INVOICE_DEFAULTS.agencySocials,
    customerName: order.customerName || 'Valued Customer',
    customerAddressLine1: order.shippingAddress?.street || 'Official SEYOL Care Client',
    customerAddressLine2: [
      order.shippingAddress?.city,
      order.shippingAddress?.state,
      order.shippingAddress?.pincode,
    ]
      .filter(Boolean)
      .join(', '),
    customerPhone: order.customerPhone || '',
    customerEmail: order.customerEmail || '',
    currency,
    items: lineItems,
    totalAmount: fullTotal,
    discount: order.discount || 0,
    paymentStructure: isDeposit ? 'advance_balance' : 'full_payment',
    advancePercentage: isDeposit ? advancePct : 100,
    advanceAmount: order.totalAmount,
    balanceAmount,
    balanceNote: isDeposit
      ? 'To Be Paid On The First Day Of Service'
      : 'No Balance Due (Paid in Full)',
    callToActionText: isDeposit
      ? `${advancePct}% Deposit Paid (${formattedDate})`
      : `Paid in Full via ${paymentMethodLabel}`,
    accountName: SEYOL_INVOICE_DEFAULTS.accountName,
    accountNumber: SEYOL_INVOICE_DEFAULTS.accountNumber,
    accountType: SEYOL_INVOICE_DEFAULTS.accountType,
    bankName: SEYOL_INVOICE_DEFAULTS.bankName,
    uenPayNow: SEYOL_INVOICE_DEFAULTS.uenPayNow,
    paymentMethodUsed: paymentMethodLabel,
    stripePaymentIntentId: order.stripePaymentIntentId,
    terms: buildDefaultTerms(startDate),
    status: isDeposit ? 'partial' : order.paymentStatus === 'paid' ? 'paid' : 'pending',
    source: 'website_payment',
    orderNumber: order.orderNumber,
    createdAt: order.createdAt || new Date().toISOString(),
  };
}

/**
 * Converts a legacy or synced CareInvoice from PortalDataContext to a full SeyolInvoice.
 */
export function careInvoiceToSeyolInvoice(
  inv: CareInvoice,
  client?: Pick<
    ClientPortalProfile,
    'clientId' | 'clientName' | 'clientPhone' | 'clientEmail' | 'location'
  >
): SeyolInvoice {
  if (inv.invoiceRecord) {
    return {
      ...inv.invoiceRecord,
      status: inv.status === 'paid' ? 'paid' : inv.invoiceRecord.status,
      paymentMethodUsed: inv.paymentMethodUsed || inv.invoiceRecord.paymentMethodUsed,
    };
  }

  const isPaid = inv.status === 'paid';
  const hasPartial = inv.paidAmount > 0 && inv.balanceDue > 0;
  const pct =
    inv.totalAmount > 0 && hasPartial
      ? Math.round((inv.paidAmount / inv.totalAmount) * 100)
      : isPaid
      ? 100
      : 20;

  return {
    id: `inv-portal-${inv.id}`,
    invoiceNumber: inv.invoiceNumber,
    invoiceDate: inv.date,
    dueDate: inv.dueDate,
    serviceStartDate: inv.dueDate || inv.date,
    agencyName: SEYOL_INVOICE_DEFAULTS.agencyName,
    licenseNumber: SEYOL_INVOICE_DEFAULTS.licenseNumber,
    agencyPhones: [...SEYOL_INVOICE_DEFAULTS.agencyPhones],
    agencyWebsite: SEYOL_INVOICE_DEFAULTS.agencyWebsite,
    agencyEmail: SEYOL_INVOICE_DEFAULTS.agencyEmail,
    agencySocials: SEYOL_INVOICE_DEFAULTS.agencySocials,
    customerName: client?.clientName || 'Valued SEYOL Client',
    customerAddressLine1: client?.location || 'Registered Care Residence',
    customerAddressLine2: client?.clientEmail || '',
    customerPhone: client?.clientPhone || '',
    customerEmail: client?.clientEmail || '',
    clientId: client?.clientId,
    currency: 'INR',
    items: [
      {
        id: 'li-portal-1',
        code: 'CARE1',
        description: inv.packageTitle,
        sessions: '1',
        totalAmount: inv.totalAmount,
      },
    ],
    totalAmount: inv.totalAmount,
    paymentStructure: isPaid ? 'full_payment' : 'advance_balance',
    advancePercentage: pct,
    advanceAmount: isPaid ? inv.totalAmount : inv.paidAmount || inv.balanceDue,
    balanceAmount: inv.balanceDue,
    balanceNote: isPaid
      ? 'No Balance Due (Paid in Full)'
      : 'To Be Paid On The First Day Of Service',
    callToActionText: isPaid
      ? `Paid in Full${inv.paymentMethodUsed ? ` via ${inv.paymentMethodUsed}` : ''}`
      : `Please pay the remaining balance`,
    accountName: SEYOL_INVOICE_DEFAULTS.accountName,
    accountNumber: SEYOL_INVOICE_DEFAULTS.accountNumber,
    accountType: SEYOL_INVOICE_DEFAULTS.accountType,
    bankName: SEYOL_INVOICE_DEFAULTS.bankName,
    uenPayNow: SEYOL_INVOICE_DEFAULTS.uenPayNow,
    paymentMethodUsed: inv.paymentMethodUsed,
    terms: buildDefaultTerms(inv.dueDate || inv.date),
    status: isPaid ? 'paid' : hasPartial ? 'partial' : 'pending',
    source: 'portal',
    createdAt: inv.date,
  };
}
