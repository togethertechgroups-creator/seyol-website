import { jsPDF } from 'jspdf';
import { SeyolInvoice } from '../types';
import { formatInvoiceCurrency, formatInvoiceDate } from './invoiceUtils';

const MAROON_RGB: [number, number, number] = [114, 24, 50]; // #721832
const CRIMSON_RGB: [number, number, number] = [185, 28, 28]; // #B91C1C
const EMERALD_RGB: [number, number, number] = [4, 120, 87]; // #047857
const BLACK_RGB: [number, number, number] = [15, 15, 15];

async function loadLogoDataUrl(): Promise<string | null> {
  if (typeof window === 'undefined') return null;
  try {
    const res = await fetch('/logo.png');
    if (!res.ok) return null;
    const blob = await res.blob();
    return await new Promise<string | null>((resolve) => {
      const reader = new FileReader();
      reader.onloadend = () =>
        resolve(typeof reader.result === 'string' ? reader.result : null);
      reader.onerror = () => resolve(null);
      reader.readAsDataURL(blob);
    });
  } catch {
    return null;
  }
}

/**
 * Generates and downloads a single/multi-page vector A4 PDF matching the official SEYOL invoice template.
 */
export async function downloadSeyolInvoicePdf(invoice: SeyolInvoice): Promise<void> {
  const doc = new jsPDF({
    orientation: 'portrait',
    unit: 'mm',
    format: 'a4',
  });

  const pageWidth = 210;
  const pageHeight = 297;
  const marginX = 14;
  const boxWidth = pageWidth - marginX * 2; // 182mm

  // Outer geometry columns matching the template (total = 182mm)
  const col1W = 24; // SIMB No.
  const col2LeftW = 52; // Description (left portion)
  const col2RightW = 44; // Description (right portion for Balance box)
  const col2W = col2LeftW + col2RightW; // 96mm Description total
  const col3W = 31; // No. of Sessions
  const col4W = 31; // Total Amount

  const col1X = marginX;
  const col2X = col1X + col1W;
  const col2SplitX = col2X + col2LeftW;
  const col3X = col2X + col2W;
  const col4X = col3X + col3W;

  const isFullPaid =
    invoice.paymentStructure === 'full_payment' || invoice.status === 'paid';
  const currency = invoice.currency || 'SGD';
  const fmt = (amt: number) => formatInvoiceCurrency(amt, currency, true);

  let y = 14;
  const topBoxY = y;

  // =========================================================================
  // 1. TOP HEADER ROW (Logo | INVOICE | TRADITION PASSION DEDICATION)
  // =========================================================================
  const headerH = 26;
  const logoDataUrl = await loadLogoDataUrl();
  if (logoDataUrl) {
    doc.addImage(logoDataUrl, 'PNG', marginX + 6, y + 2, 22, 22);
  }

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(17);
  doc.setTextColor(...MAROON_RGB);
  doc.text('INVOICE', marginX + boxWidth / 2, y + 15, { align: 'center' });

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(9);
  doc.setTextColor(...MAROON_RGB);
  const taglineX = marginX + boxWidth - 22;
  doc.text('TRADITION', taglineX, y + 9, { align: 'center' });
  doc.text('PASSION', taglineX, y + 14, { align: 'center' });
  doc.text('DEDICATION', taglineX, y + 19, { align: 'center' });

  doc.setDrawColor(0, 0, 0);
  doc.setLineWidth(0.45);
  doc.line(marginX, y + headerH, marginX + boxWidth, y + headerH);
  y += headerH;

  // =========================================================================
  // 2. AGENCY & CUSTOMER SPLIT ROW
  // =========================================================================
  const halfW = boxWidth / 2; // 91mm
  const rightX = marginX + halfW;

  const agencyLines = [
    { text: invoice.agencyName, bold: true },
    { text: invoice.licenseNumber, bold: false },
    ...(invoice.agencyPhones || []).map((p) => ({ text: p, bold: false })),
    { text: invoice.agencyWebsite, bold: false },
    { text: invoice.agencyEmail, bold: false },
    { text: invoice.agencySocials, bold: false },
  ].filter((l) => l.text?.trim());

  const customerLines: { text: string; bold: boolean }[] = [
    { text: `Name: ${invoice.customerName}`, bold: false },
  ];
  if (invoice.customerAddressLine1?.trim()) {
    doc
      .splitTextToSize(invoice.customerAddressLine1.trim(), halfW - 10)
      .forEach((line: string) => customerLines.push({ text: line, bold: false }));
  }
  if (invoice.customerAddressLine2?.trim()) {
    doc
      .splitTextToSize(invoice.customerAddressLine2.trim(), halfW - 10)
      .forEach((line: string) => customerLines.push({ text: line, bold: false }));
  }
  if (invoice.customerPhone?.trim()) {
    customerLines.push({ text: invoice.customerPhone.trim(), bold: false });
  } else if (invoice.customerEmail?.trim()) {
    customerLines.push({ text: invoice.customerEmail.trim(), bold: false });
  }
  customerLines.push({
    text: `Invoice No. ${invoice.invoiceNumber}`,
    bold: true,
  });
  customerLines.push({
    text: `Invoice Date: ${formatInvoiceDate(invoice.invoiceDate)}`,
    bold: false,
  });

  const infoRowCount = Math.max(agencyLines.length, customerLines.length);
  const infoRowH = Math.max(36, infoRowCount * 4.7 + 8);

  // Maroon right customer block background
  doc.setFillColor(...MAROON_RGB);
  doc.rect(rightX, y, halfW, infoRowH, 'F');

  // Agency info text (left, centered, maroon)
  doc.setFontSize(8.2);
  doc.setTextColor(...MAROON_RGB);
  const agencyStartY = y + (infoRowH - agencyLines.length * 4.5) / 2 + 3.2;
  agencyLines.forEach((line, idx) => {
    doc.setFont('helvetica', line.bold ? 'bold' : 'normal');
    doc.text(line.text, marginX + halfW / 2, agencyStartY + idx * 4.5, {
      align: 'center',
      maxWidth: halfW - 6,
    });
  });

  // Customer info text (right, centered, white)
  doc.setFontSize(8.2);
  doc.setTextColor(255, 255, 255);
  const custStartY = y + (infoRowH - customerLines.length * 4.5) / 2 + 3.2;
  customerLines.forEach((line, idx) => {
    doc.setFont('helvetica', line.bold ? 'bold' : 'normal');
    doc.text(line.text, rightX + halfW / 2, custStartY + idx * 4.5, {
      align: 'center',
      maxWidth: halfW - 8,
    });
  });

  // Divider lines around split block
  doc.setDrawColor(0, 0, 0);
  doc.setLineWidth(0.45);
  doc.line(rightX, y, rightX, y + infoRowH);
  doc.line(marginX, y + infoRowH, marginX + boxWidth, y + infoRowH);
  y += infoRowH;

  // =========================================================================
  // 3. LINE ITEMS TABLE HEADER
  // =========================================================================
  const tableHeaderH = 7.5;
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(8.5);
  doc.setTextColor(...BLACK_RGB);

  const codeColLabel =
    invoice.source === 'website_payment' ? 'Item Code' : 'SIMB No.';
  const qtyColLabel =
    invoice.source === 'website_payment' ? 'Qty / Sessions' : 'No. of Sessions';

  doc.text(codeColLabel, col1X + col1W / 2, y + 5, { align: 'center' });
  doc.text('Description', col2X + col2W / 2, y + 5, { align: 'center' });
  doc.text(qtyColLabel, col3X + col3W / 2, y + 5, { align: 'center' });
  doc.text('Total Amount', col4X + col4W / 2, y + 5, { align: 'center' });

  doc.setLineWidth(0.35);
  doc.line(col2X, y, col2X, y + tableHeaderH);
  doc.line(col3X, y, col3X, y + tableHeaderH);
  doc.line(col4X, y, col4X, y + tableHeaderH);
  doc.setLineWidth(0.45);
  doc.line(marginX, y + tableHeaderH, marginX + boxWidth, y + tableHeaderH);
  y += tableHeaderH;

  // =========================================================================
  // 4. LINE ITEM ROWS (+ blank grid rows up to 4 rows min for balanced layout)
  // =========================================================================
  const minDisplayRows = 4;
  const totalDisplayRows = Math.max(minDisplayRows, invoice.items.length);

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(8.5);
  doc.setTextColor(...BLACK_RGB);

  for (let i = 0; i < totalDisplayRows; i++) {
    const item = invoice.items[i];
    const wrappedDesc: string[] = item
      ? doc.splitTextToSize(item.description || '-', col2W - 5)
      : [];
    const rowH = Math.max(7, wrappedDesc.length * 4.2 + 2.8);

    // Prevent overflow on extreme line counts
    if (y + rowH > pageHeight - 75) {
      doc.setLineWidth(0.65);
      doc.rect(marginX, topBoxY, boxWidth, y - topBoxY);
      doc.addPage();
      y = 16;
    }

    if (item) {
      doc.text(item.code || '-', col1X + col1W / 2, y + 4.6, {
        align: 'center',
        maxWidth: col1W - 3,
      });
      wrappedDesc.forEach((line, lIdx) => {
        doc.text(line, col2X + col2W / 2, y + 4.5 + lIdx * 4.2, {
          align: 'center',
        });
      });
      doc.text(String(item.sessions || '1'), col3X + col3W / 2, y + 4.6, {
        align: 'center',
        maxWidth: col3W - 3,
      });
      doc.text(fmt(item.totalAmount), col4X + col4W / 2, y + 4.6, {
        align: 'center',
        maxWidth: col4W - 3,
      });
    }

    doc.setLineWidth(0.35);
    doc.line(col2X, y, col2X, y + rowH);
    doc.line(col3X, y, col3X, y + rowH);
    doc.line(col4X, y, col4X, y + rowH);
    doc.line(marginX, y + rowH, marginX + boxWidth, y + rowH);
    y += rowH;
  }

  // =========================================================================
  // 5. SUMMARY ROWS (Total | Advance / Paid | Balance | Call-To-Action)
  // =========================================================================
  const summaryRowH = 7;

  // Row A: Total
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(8.5);
  doc.setTextColor(...BLACK_RGB);
  doc.text('Total', col3X + col3W / 2, y + 4.7, { align: 'center' });
  doc.setFont('helvetica', 'normal');
  doc.text(fmt(invoice.totalAmount), col4X + col4W / 2, y + 4.7, {
    align: 'center',
  });

  doc.setLineWidth(0.35);
  doc.line(col2X, y, col2X, y + summaryRowH);
  doc.line(col2SplitX, y, col2SplitX, y + summaryRowH);
  doc.line(col3X, y, col3X, y + summaryRowH);
  doc.line(col4X, y, col4X, y + summaryRowH);
  doc.line(col2SplitX, y + summaryRowH, marginX + boxWidth, y + summaryRowH);
  y += summaryRowH;

  // Row B: Advance or Amount Paid
  const advanceLabel = isFullPaid
    ? 'Paid in Full'
    : `${invoice.advancePercentage}% Advance`;
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(8.5);
  if (isFullPaid) {
    doc.setTextColor(...EMERALD_RGB);
  } else {
    doc.setTextColor(...CRIMSON_RGB);
  }
  doc.text(advanceLabel, col3X + col3W / 2, y + 4.7, { align: 'center' });
  doc.text(fmt(invoice.advanceAmount), col4X + col4W / 2, y + 4.7, {
    align: 'center',
  });

  doc.setLineWidth(0.35);
  doc.line(col2X, y, col2X, y + summaryRowH);
  doc.line(col2SplitX, y, col2SplitX, y + summaryRowH);
  doc.line(col3X, y, col3X, y + summaryRowH);
  doc.line(col4X, y, col4X, y + summaryRowH);
  doc.line(col2SplitX, y + summaryRowH, marginX + boxWidth, y + summaryRowH);
  y += summaryRowH;

  // Row C: Balance row (taller ~13.5mm matching multi-line note)
  const balanceRowH = 13.5;
  doc.setTextColor(...BLACK_RGB);
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(7.2);
  const balancePct = Math.max(0, 100 - (invoice.advancePercentage || 0));
  const balanceHeader = isFullPaid
    ? 'Balance Due'
    : `${balancePct}% Balance`;
  const balanceSub = isFullPaid
    ? 'Settled Online'
    : invoice.balanceNote || 'To Be Paid On The First Day Of Service';

  doc.text(balanceHeader, col2SplitX + col2RightW / 2, y + 3.8, {
    align: 'center',
  });
  doc.splitTextToSize(balanceSub, col2RightW - 4).forEach((l: string, idx: number) => {
    doc.text(l, col2SplitX + col2RightW / 2, y + 7.1 + idx * 3.1, {
      align: 'center',
    });
  });

  doc.setFontSize(8.5);
  doc.text(fmt(invoice.balanceAmount), col3X + col3W / 2, y + 7.6, {
    align: 'center',
  });
  if (isFullPaid) {
    doc.setFont('helvetica', 'bold');
    doc.setTextColor(...EMERALD_RGB);
    doc.text('PAID', col4X + col4W / 2, y + 7.6, { align: 'center' });
  }

  doc.setLineWidth(0.35);
  doc.line(col2X, y, col2X, y + balanceRowH);
  doc.line(col2SplitX, y, col2SplitX, y + balanceRowH);
  doc.line(col3X, y, col3X, y + balanceRowH);
  doc.line(col4X, y, col4X, y + balanceRowH);
  doc.setLineWidth(0.45);
  doc.line(marginX, y + balanceRowH, marginX + boxWidth, y + balanceRowH);
  y += balanceRowH;

  // Row D: Bottom Call-to-Action & Final Payment Date / Amount
  const ctaRowH = 10.5;
  doc.setTextColor(...BLACK_RGB);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(8.5);
  doc.text(
    invoice.callToActionText ||
      (isFullPaid
        ? 'Paid in Full'
        : `Please pay the ${invoice.advancePercentage}% Advance Payment`),
    marginX + (col1W + col2W) / 2,
    y + 6.5,
    { align: 'center', maxWidth: col1W + col2W - 6 }
  );

  doc.setFontSize(7.5);
  doc.text(isFullPaid ? 'Paid On' : 'To Be Paid On', col3X + col3W / 2, y + 4.3, {
    align: 'center',
  });
  doc.text(formatInvoiceDate(invoice.dueDate), col3X + col3W / 2, y + 8.3, {
    align: 'center',
  });

  doc.setFontSize(9);
  doc.text(fmt(invoice.advanceAmount), col4X + col4W / 2, y + 6.5, {
    align: 'center',
  });

  doc.setLineWidth(0.35);
  doc.line(col3X, y, col3X, y + ctaRowH);
  doc.line(col4X, y, col4X, y + ctaRowH);
  y += ctaRowH;

  // Outer thick border around entire invoice box
  doc.setDrawColor(0, 0, 0);
  doc.setLineWidth(0.65);
  doc.rect(marginX, topBoxY, boxWidth, y - topBoxY);

  // =========================================================================
  // 6. PAYMENT DETAILS SECTION
  // =========================================================================
  y += 8;
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(9.5);
  doc.setTextColor(...BLACK_RGB);
  doc.text('Payment Details', marginX, y);
  y += 4.5;

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(8.8);
  const bankLines = [
    `Account Name: ${invoice.accountName}`,
    `Account Number: ${invoice.accountNumber}`,
    `Account Type: ${invoice.accountType}`,
    `Bank Name: ${invoice.bankName}`,
    '',
    `UEN: ${invoice.uenPayNow}`,
  ];
  if (invoice.stripePaymentIntentId) {
    bankLines.push(`Online Payment Reference: ${invoice.stripePaymentIntentId}`);
  }
  bankLines.forEach((line) => {
    if (line === '') {
      y += 3;
    } else {
      doc.text(line, marginX, y);
      y += 4.2;
    }
  });

  // =========================================================================
  // 7. TERMS & CONDITIONS SECTION
  // =========================================================================
  y += 4;
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(9.5);
  doc.text('Terms & Conditions', marginX, y);
  y += 4.5;

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(8.6);
  const terms = invoice.terms || [];
  terms.forEach((clause, idx) => {
    const numberLabel = `${idx + 1}. `;
    doc.text(numberLabel, marginX, y);
    const wrapped = doc.splitTextToSize(clause, boxWidth - 6);
    wrapped.forEach((line: string) => {
      doc.text(line, marginX + 5.5, y);
      y += 4.1;
    });
  });

  y += 1.5;
  doc.setFont('helvetica', 'italic');
  doc.setFontSize(8.5);
  doc.text(
    'By making this payment, you hereby agree to this Terms & Conditions',
    marginX,
    y
  );

  doc.save(`SEYOL-Invoice-${invoice.invoiceNumber}.pdf`);
}
