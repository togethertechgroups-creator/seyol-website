'use client';

import React, { useState } from 'react';
import { X, Download, Printer, CheckCircle2, Loader2 } from 'lucide-react';
import { SeyolInvoice } from '../../types';
import { SeyolInvoiceTemplate } from './SeyolInvoiceTemplate';
import { downloadSeyolInvoicePdf } from '../../lib/invoicePdf';

interface SeyolInvoiceModalProps {
  invoice: SeyolInvoice | null;
  onClose: () => void;
  title?: string;
}

export const SeyolInvoiceModal: React.FC<SeyolInvoiceModalProps> = ({
  invoice,
  onClose,
  title = 'SEYOL Official Invoice',
}) => {
  const [isDownloading, setIsDownloading] = useState(false);

  if (!invoice) return null;

  const handleDownloadPdf = async () => {
    setIsDownloading(true);
    try {
      await downloadSeyolInvoicePdf(invoice);
    } finally {
      setIsDownloading(false);
    }
  };

  const handlePrint = () => {
    if (typeof window !== 'undefined') {
      window.print();
    }
  };

  return (
    <div className="fixed inset-0 z-[999] flex items-center justify-center p-3 sm:p-6 bg-black/65 backdrop-blur-xs overflow-y-auto print:bg-white print:p-0 print:static">
      <div className="bg-stone-100 rounded-3xl max-w-4xl w-full max-h-[94vh] flex flex-col shadow-2xl border border-stone-300 overflow-hidden print:shadow-none print:border-0 print:max-h-none print:bg-white">
        {/* Top Modal Action Bar */}
        <div className="bg-white px-5 py-3.5 border-b border-stone-200 flex flex-wrap items-center justify-between gap-3 shrink-0 print:hidden">
          <div className="flex items-center space-x-3">
            <div>
              <div className="flex items-center space-x-2">
                <h3 className="font-heading font-bold text-sm sm:text-base text-stone-900">
                  {title}
                </h3>
                <span className="font-mono text-xs font-bold px-2.5 py-0.5 rounded-full bg-[#721832]/10 text-[#721832]">
                  #{invoice.invoiceNumber}
                </span>
                {invoice.status === 'paid' && (
                  <span className="inline-flex items-center space-x-1 text-[10px] font-bold uppercase px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-800">
                    <CheckCircle2 className="w-3 h-3" />
                    <span>Paid</span>
                  </span>
                )}
              </div>
              <p className="text-[11px] text-stone-500">
                Customer: <strong className="text-stone-800">{invoice.customerName}</strong>
              </p>
            </div>
          </div>

          <div className="flex items-center space-x-2">
            <button
              type="button"
              onClick={handlePrint}
              className="px-3.5 py-2 rounded-xl bg-stone-100 hover:bg-stone-200 text-stone-700 text-xs font-bold inline-flex items-center space-x-1.5 transition-colors cursor-pointer"
            >
              <Printer className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Print</span>
            </button>

            <button
              type="button"
              onClick={handleDownloadPdf}
              disabled={isDownloading}
              className="px-4 py-2 rounded-xl bg-[#7B1131] hover:bg-[#5e0c24] text-white text-xs font-bold inline-flex items-center space-x-1.5 shadow-sm transition-colors cursor-pointer disabled:opacity-60"
            >
              {isDownloading ? (
                <Loader2 className="w-3.5 h-3.5 animate-spin" />
              ) : (
                <Download className="w-3.5 h-3.5" />
              )}
              <span>{isDownloading ? 'Generating PDF...' : 'Download PDF'}</span>
            </button>

            <button
              type="button"
              onClick={onClose}
              aria-label="Close invoice preview"
              className="p-2 rounded-xl bg-stone-100 hover:bg-stone-200 text-stone-600 cursor-pointer transition-colors"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Scrollable Invoice Document Container */}
        <div className="flex-1 overflow-y-auto p-4 sm:p-8 print:overflow-visible print:p-0">
          <SeyolInvoiceTemplate invoice={invoice} />
        </div>
      </div>
    </div>
  );
};
