'use client';

import React from 'react';
import { SeyolInvoice } from '../../types';
import { formatInvoiceCurrency, formatInvoiceDate } from '../../lib/invoiceUtils';

interface SeyolInvoiceTemplateProps {
  invoice: SeyolInvoice;
}

export const SeyolInvoiceTemplate: React.FC<SeyolInvoiceTemplateProps> = ({ invoice }) => {
  const isFullPaid =
    invoice.paymentStructure === 'full_payment' || invoice.status === 'paid';
  const currency = invoice.currency || 'SGD';
  const fmt = (amt: number) => formatInvoiceCurrency(amt, currency, false);

  const codeColLabel =
    invoice.source === 'website_payment' ? 'Item Code' : 'SIMB No.';
  const qtyColLabel =
    invoice.source === 'website_payment' ? 'Qty / Sessions' : 'No. of Sessions';

  const balancePct = Math.max(0, 100 - (invoice.advancePercentage || 0));
  const paddedRowsCount = Math.max(0, 4 - invoice.items.length);

  return (
    <div
      id="seyol-invoice-printable"
      className="bg-white text-neutral-900 w-full max-w-[760px] mx-auto p-5 sm:p-8 font-sans shadow-xs border border-stone-200"
    >
      {/* Main Bordered Invoice Table Box */}
      <div className="border-[2.5px] border-black">
        {/* Top Header Row: Logo | INVOICE | Tagline */}
        <div className="grid grid-cols-12 items-center border-b-[1.5px] border-black px-4 sm:px-6 py-3 gap-2">
          <div className="col-span-4 flex items-center justify-start">
            <img
              src="/logo.png"
              alt="SEYOL Logo"
              className="w-16 h-16 sm:w-20 sm:h-20 object-contain"
            />
          </div>
          <div className="col-span-4 text-center">
            <h2 className="text-xl sm:text-2xl font-bold tracking-wide text-[#721832] uppercase !font-sans">
              INVOICE
            </h2>
          </div>
          <div className="col-span-4 text-center text-[#721832] text-[10px] sm:text-xs font-medium tracking-wider leading-snug">
            <div>TRADITION</div>
            <div>PASSION</div>
            <div>DEDICATION</div>
          </div>
        </div>

        {/* Agency & Customer Block */}
        <div className="grid grid-cols-1 sm:grid-cols-2 border-b-[1.5px] border-black">
          {/* Left: Company Info */}
          <div className="bg-white text-[#721832] px-4 py-4 text-center text-[11px] sm:text-xs leading-relaxed border-b sm:border-b-0 sm:border-r-[1.5px] border-black flex flex-col justify-center">
            <div className="font-bold text-[12px] sm:text-[13px] mb-0.5">
              {invoice.agencyName}
            </div>
            <div>{invoice.licenseNumber}</div>
            {(invoice.agencyPhones || []).map((phone, idx) => (
              <div key={idx}>{phone}</div>
            ))}
            <div>{invoice.agencyWebsite}</div>
            <div>{invoice.agencyEmail}</div>
            <div className="text-[10.5px] mt-0.5">{invoice.agencySocials}</div>
          </div>

          {/* Right: Customer Block (Solid Burgundy Background) */}
          <div className="bg-[#721832] text-white px-4 py-4 text-center text-[11px] sm:text-xs leading-relaxed flex flex-col justify-center">
            <div>Name: {invoice.customerName}</div>
            {invoice.customerAddressLine1 && <div>{invoice.customerAddressLine1}</div>}
            {invoice.customerAddressLine2 && <div>{invoice.customerAddressLine2}</div>}
            {invoice.customerPhone ? (
              <div>{invoice.customerPhone}</div>
            ) : invoice.customerEmail ? (
              <div>{invoice.customerEmail}</div>
            ) : null}
            <div className="font-bold mt-1">Invoice No. {invoice.invoiceNumber}</div>
            <div>Invoice Date: {formatInvoiceDate(invoice.invoiceDate)}</div>
          </div>
        </div>

        {/* Line Items & Summary Grid */}
        <div className="overflow-x-auto">
          <table className="w-full border-collapse text-center text-[11px] sm:text-xs">
            <colgroup>
              <col className="w-[13%]" />
              <col className="w-[29%]" />
              <col className="w-[24%]" />
              <col className="w-[17%]" />
              <col className="w-[17%]" />
            </colgroup>

            <thead>
              <tr className="border-b-[1.5px] border-black font-bold text-black">
                <th className="py-2 px-2 border-r border-black">{codeColLabel}</th>
                <th colSpan={2} className="py-2 px-2 border-r border-black">
                  Description
                </th>
                <th className="py-2 px-2 border-r border-black">{qtyColLabel}</th>
                <th className="py-2 px-2">Total Amount</th>
              </tr>
            </thead>

            <tbody>
              {invoice.items.map((item) => (
                <tr key={item.id} className="border-b border-black">
                  <td className="py-2 px-2 border-r border-black align-middle">
                    {item.code || '-'}
                  </td>
                  <td colSpan={2} className="py-2 px-2 border-r border-black align-middle">
                    {item.description}
                  </td>
                  <td className="py-2 px-2 border-r border-black align-middle">
                    {item.sessions || '1'}
                  </td>
                  <td className="py-2 px-2 align-middle whitespace-nowrap">
                    {fmt(item.totalAmount)}
                  </td>
                </tr>
              ))}

              {/* Empty Grid Filler Rows Matching Template */}
              {Array.from({ length: paddedRowsCount }).map((_, idx) => (
                <tr key={`pad-${idx}`} className="border-b border-black h-7">
                  <td className="border-r border-black">&nbsp;</td>
                  <td colSpan={2} className="border-r border-black">&nbsp;</td>
                  <td className="border-r border-black">&nbsp;</td>
                  <td>&nbsp;</td>
                </tr>
              ))}

              {/* Summary Row 1: Total */}
              <tr>
                <td className="border-r border-black py-1.5">&nbsp;</td>
                <td className="border-r border-black py-1.5">&nbsp;</td>
                <td className="border-r border-b border-black py-1.5">&nbsp;</td>
                <td className="border-r border-b border-black py-1.5 px-2 font-bold">
                  Total
                </td>
                <td className="border-b border-black py-1.5 px-2 font-medium whitespace-nowrap">
                  {fmt(invoice.totalAmount)}
                </td>
              </tr>

              {/* Summary Row 2: Advance or Paid */}
              <tr>
                <td className="border-r border-black py-1.5">&nbsp;</td>
                <td className="border-r border-black py-1.5">&nbsp;</td>
                <td className="border-r border-b border-black py-1.5">&nbsp;</td>
                <td
                  className={`border-r border-b border-black py-1.5 px-2 font-medium ${
                    isFullPaid ? 'text-emerald-700' : 'text-[#B91C1C]'
                  }`}
                >
                  {isFullPaid ? 'Paid in Full' : `${invoice.advancePercentage}% Advance`}
                </td>
                <td
                  className={`border-b border-black py-1.5 px-2 font-medium whitespace-nowrap ${
                    isFullPaid ? 'text-emerald-700' : 'text-[#B91C1C]'
                  }`}
                >
                  {fmt(invoice.advanceAmount)}
                </td>
              </tr>

              {/* Summary Row 3: Balance */}
              <tr className="border-b-[1.5px] border-black">
                <td className="border-r border-black py-2">&nbsp;</td>
                <td className="border-r border-black py-2">&nbsp;</td>
                <td className="border-r border-black py-2 px-2 text-[10.5px] leading-tight">
                  <div>{isFullPaid ? 'Balance Due' : `${balancePct}% Balance`}</div>
                  <div>
                    {isFullPaid
                      ? 'Settled Online'
                      : invoice.balanceNote || 'To Be Paid On The First Day Of Service'}
                  </div>
                </td>
                <td className="border-r border-black py-2 px-2 font-medium whitespace-nowrap align-middle">
                  {fmt(invoice.balanceAmount)}
                </td>
                <td className="py-2 px-2 align-middle font-bold text-emerald-700">
                  {isFullPaid ? 'PAID' : ''}
                </td>
              </tr>

              {/* Bottom Full Call-to-Action Row */}
              <tr className="font-bold">
                <td colSpan={3} className="border-r border-black py-2.5 px-3 text-center">
                  {invoice.callToActionText ||
                    (isFullPaid
                      ? 'Paid in Full'
                      : `Please pay the ${invoice.advancePercentage}% Advance Payment`)}
                </td>
                <td className="border-r border-black py-2 px-2 text-[10.5px] leading-snug">
                  <div>{isFullPaid ? 'Paid On' : 'To Be Paid On'}</div>
                  <div>{formatInvoiceDate(invoice.dueDate)}</div>
                </td>
                <td className="py-2 px-2 whitespace-nowrap align-middle">
                  {fmt(invoice.advanceAmount)}
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>

      {/* Payment Details */}
      <div className="mt-5 text-[11px] sm:text-xs leading-relaxed text-neutral-900 space-y-3">
        <div>
          <div className="font-bold text-xs sm:text-[13px] mb-1">Payment Details</div>
          <div>Account Name: {invoice.accountName}</div>
          <div>Account Number: {invoice.accountNumber}</div>
          <div>Account Type: {invoice.accountType}</div>
          <div>Bank Name: {invoice.bankName}</div>
          <div className="mt-2">UEN: {invoice.uenPayNow}</div>
          {invoice.stripePaymentIntentId && (
            <div className="mt-1 font-mono text-[11px] text-emerald-800">
              Online Payment Reference: {invoice.stripePaymentIntentId}
            </div>
          )}
        </div>

        {/* Terms & Conditions */}
        <div>
          <div className="font-bold text-xs sm:text-[13px] mb-1">Terms &amp; Conditions</div>
          <ol className="list-decimal pl-5 space-y-0.5">
            {(invoice.terms || []).map((term, idx) => (
              <li key={idx}>{term}</li>
            ))}
          </ol>
          <p className="italic mt-2">
            By making this payment, you hereby agree to this Terms &amp; Conditions
          </p>
        </div>
      </div>
    </div>
  );
};
