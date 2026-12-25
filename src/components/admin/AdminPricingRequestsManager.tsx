'use client';

import React, { useEffect, useRef, useState } from 'react';
import {
  Check,
  CheckCircle2,
  Clock,
  ExternalLink,
  FileText,
  Mail,
  MessageCircle,
  RefreshCw,
  Save,
  Search,
  Send,
  Settings2,
  Trash2,
  Upload,
} from 'lucide-react';
import { useRequestPricing } from '../../context/RequestPricingContext';
import { DEFAULT_WHATSAPP_PRICE_MESSAGE, PricingRequest } from '../../types/pricing';

interface AdminPricingRequestsManagerProps {
  onNotify?: (msg: string) => void;
}

export function AdminPricingRequestsManager({
  onNotify,
}: AdminPricingRequestsManagerProps) {
  const {
    requests,
    settings,
    cloudApiConfigured,
    isLoading,
    acceptPricingRequest,
    markPricingRequestSent,
    deletePricingRequest,
    savePricingSettings,
    refreshData,
  } = useRequestPricing();

  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const [messageDraft, setMessageDraft] = useState(
    settings.whatsappMessageTemplate || DEFAULT_WHATSAPP_PRICE_MESSAGE,
  );
  const [phoneNumberIdDraft, setPhoneNumberIdDraft] = useState(
    settings.whatsappPhoneNumberId || '',
  );
  const [accessTokenDraft, setAccessTokenDraft] = useState(
    settings.whatsappAccessToken || '',
  );
  const [showApiConfig, setShowApiConfig] = useState(false);
  const [isSavingSettings, setIsSavingSettings] = useState(false);
  const [acceptingId, setAcceptingId] = useState<string | null>(null);
  const [statusFilter, setStatusFilter] = useState<'all' | 'Pending' | 'Accepted' | 'Sent'>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [lastDispatchInfo, setLastDispatchInfo] = useState<{
    name: string;
    mode: 'cloud_api' | 'whatsapp_link';
    note: string;
    waMeUrl?: string;
  } | null>(null);

  useEffect(() => {
    setMessageDraft(
      settings.whatsappMessageTemplate || DEFAULT_WHATSAPP_PRICE_MESSAGE,
    );
    setPhoneNumberIdDraft(settings.whatsappPhoneNumberId || '');
    setAccessTokenDraft(settings.whatsappAccessToken || '');
  }, [
    settings.whatsappMessageTemplate,
    settings.whatsappPhoneNumberId,
    settings.whatsappAccessToken,
  ]);

  const handlePdfUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (file.type !== 'application/pdf' && !file.name.toLowerCase().endsWith('.pdf')) {
      onNotify?.('Please upload a valid PDF (.pdf) file.');
      return;
    }

    if (file.size > 4.5 * 1024 * 1024) {
      onNotify?.('Please keep the PDF price list under 4.5 MB.');
      return;
    }

    const reader = new FileReader();
    reader.onload = async () => {
      const dataUrl = typeof reader.result === 'string' ? reader.result : '';
      if (!dataUrl) {
        onNotify?.('Unable to read the selected PDF file.');
        return;
      }
      setIsSavingSettings(true);
      try {
        await savePricingSettings({
          pdfFileName: file.name,
          pdfDataUrl: dataUrl,
          pdfUpdatedAt: new Date().toISOString(),
        });
        onNotify?.(`Uploaded Price List PDF: ${file.name}`);
      } finally {
        setIsSavingSettings(false);
        if (fileInputRef.current) fileInputRef.current.value = '';
      }
    };
    reader.readAsDataURL(file);
  };

  const handleRemovePdf = async () => {
    setIsSavingSettings(true);
    try {
      await savePricingSettings({
        pdfFileName: '',
        pdfDataUrl: '',
        pdfUpdatedAt: '',
      });
      onNotify?.('Price List PDF removed.');
    } finally {
      setIsSavingSettings(false);
    }
  };

  const handleSaveMessageAndConfig = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSavingSettings(true);
    try {
      await savePricingSettings({
        whatsappMessageTemplate:
          messageDraft.trim() || DEFAULT_WHATSAPP_PRICE_MESSAGE,
        whatsappPhoneNumberId: phoneNumberIdDraft.trim(),
        whatsappAccessToken: accessTokenDraft.trim(),
      });
      onNotify?.('WhatsApp message & delivery settings saved.');
    } finally {
      setIsSavingSettings(false);
    }
  };

  const handleAccept = async (reqItem: PricingRequest) => {
    if (!settings.pdfDataUrl && !settings.pdfFileName) {
      onNotify?.('Please upload a PDF Price List before accepting requests.');
      return;
    }

    setAcceptingId(reqItem.id);
    try {
      const result = await acceptPricingRequest(reqItem.id);
      if (!result.success) {
        onNotify?.(result.error || 'Could not accept request.');
        return;
      }

      if (result.deliveryMode === 'cloud_api') {
        setLastDispatchInfo({
          name: reqItem.fullName,
          mode: 'cloud_api',
          note: result.deliveryNote || 'PDF & message sent automatically via WhatsApp Cloud API.',
        });
        onNotify?.(`Accepted & automatically sent PDF to ${reqItem.fullName} on WhatsApp.`);
      } else {
        setLastDispatchInfo({
          name: reqItem.fullName,
          mode: 'whatsapp_link',
          note:
            result.deliveryNote ||
            'Accepted & launched WhatsApp message with hosted PDF Price List link.',
          waMeUrl: result.waMeUrl,
        });
        if (result.waMeUrl) {
          window.open(result.waMeUrl, '_blank', 'noopener,noreferrer');
        }
        onNotify?.(`Accepted ${reqItem.fullName}'s request & prepared WhatsApp PDF dispatch.`);
      }
    } finally {
      setAcceptingId(null);
    }
  };

  const filteredRequests = requests.filter((item) => {
    const matchesStatus = statusFilter === 'all' || item.status === statusFilter;
    const q = searchQuery.toLowerCase().trim();
    const matchesSearch =
      !q ||
      item.fullName.toLowerCase().includes(q) ||
      item.whatsapp.toLowerCase().includes(q) ||
      item.email.toLowerCase().includes(q) ||
      item.serviceTitle.toLowerCase().includes(q);
    return matchesStatus && matchesSearch;
  });

  const pendingCount = requests.filter((r) => r.status === 'Pending').length;
  const acceptedCount = requests.filter((r) => r.status === 'Accepted').length;
  const sentCount = requests.filter((r) => r.status === 'Sent').length;
  const hasPdf = Boolean(settings.pdfDataUrl || settings.pdfFileName);

  return (
    <div className="space-y-6">
      {/* Top Status Banner */}
      {lastDispatchInfo && (
        <div
          className={`rounded-2xl border p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3 ${
            lastDispatchInfo.mode === 'cloud_api'
              ? 'bg-emerald-50 border-emerald-200 text-emerald-950'
              : 'bg-amber-50 border-amber-200 text-amber-950'
          }`}
        >
          <div className="space-y-0.5 text-xs sm:text-sm">
            <p className="font-bold flex items-center gap-1.5">
              <CheckCircle2 className="w-4 h-4 shrink-0" />
              <span>WhatsApp Dispatch Triggered for {lastDispatchInfo.name}</span>
            </p>
            <p className="opacity-85 text-xs">{lastDispatchInfo.note}</p>
          </div>
          {lastDispatchInfo.waMeUrl && (
            <a
              href={lastDispatchInfo.waMeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-[#25D366] hover:bg-[#1FB858] text-white font-bold text-xs shrink-0 shadow-xs transition-colors"
            >
              <MessageCircle className="w-3.5 h-3.5" />
              <span>Open WhatsApp Chat</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          )}
        </div>
      )}

      {/* Configuration Row: PDF Price List + Editable WhatsApp Message */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* 1. PDF Price List Manager */}
        <div className="bg-white rounded-2xl border border-stone-200 p-6 shadow-xs flex flex-col justify-between space-y-5">
          <div className="space-y-4">
            <div className="flex items-start justify-between gap-3">
              <div>
                <h2 className="font-serif font-bold text-lg text-stone-900 flex items-center gap-2">
                  <FileText className="w-5 h-5 text-[#7B1131]" />
                  <span>PDF Price List</span>
                </h2>
                <p className="text-xs text-stone-500 mt-1">
                  Upload or replace the PDF brochure automatically sent to customers when you accept their pricing request.
                </p>
              </div>
              <span
                className={`px-2.5 py-1 rounded-full text-[11px] font-bold shrink-0 ${
                  hasPdf
                    ? 'bg-emerald-50 text-emerald-700 border border-emerald-200'
                    : 'bg-amber-50 text-amber-700 border border-amber-200'
                }`}
              >
                {hasPdf ? 'PDF Ready' : 'Upload Required'}
              </span>
            </div>

            {hasPdf ? (
              <div className="rounded-xl border border-stone-200 bg-[#FAF8F5] p-4 flex items-center justify-between gap-3">
                <div className="flex items-center gap-3 min-w-0">
                  <div className="w-10 h-10 rounded-lg bg-[#7B1131]/10 text-[#7B1131] flex items-center justify-center shrink-0">
                    <FileText className="w-5 h-5" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-sm font-bold text-stone-900 truncate">
                      {settings.pdfFileName || 'SEYOL-Price-List.pdf'}
                    </p>
                    <p className="text-[11px] text-stone-500">
                      {settings.pdfUpdatedAt
                        ? `Updated ${new Date(settings.pdfUpdatedAt).toLocaleString()}`
                        : 'Active PDF Price List'}
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-2 shrink-0">
                  {settings.pdfDataUrl ? (
                    <a
                      href={settings.pdfDataUrl}
                      download={settings.pdfFileName || 'SEYOL-Price-List.pdf'}
                      className="px-3 py-1.5 rounded-lg bg-white border border-stone-200 hover:border-stone-300 text-xs font-bold text-stone-700 transition-colors"
                    >
                      Preview
                    </a>
                  ) : (
                    <a
                      href="/api/pricing-settings/pdf"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="px-3 py-1.5 rounded-lg bg-white border border-stone-200 hover:border-stone-300 text-xs font-bold text-stone-700 transition-colors"
                    >
                      Preview
                    </a>
                  )}
                  <button
                    type="button"
                    onClick={handleRemovePdf}
                    disabled={isSavingSettings}
                    title="Remove PDF"
                    className="p-1.5 rounded-lg bg-white border border-stone-200 hover:bg-red-50 hover:border-red-200 text-stone-500 hover:text-red-600 transition-colors cursor-pointer"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ) : (
              <div className="rounded-xl border border-dashed border-stone-300 bg-[#FAF8F5] p-5 text-center space-y-2">
                <p className="text-xs font-semibold text-stone-700">
                  No PDF Price List uploaded yet
                </p>
                <p className="text-[11px] text-stone-500">
                  Upload a PDF file (max 4.5 MB) to enable WhatsApp price list delivery.
                </p>
              </div>
            )}
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <input
              ref={fileInputRef}
              type="file"
              accept="application/pdf,.pdf"
              onChange={handlePdfUpload}
              className="hidden"
            />
            <button
              type="button"
              onClick={() => fileInputRef.current?.click()}
              disabled={isSavingSettings}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#7B1131] hover:bg-[#5E0C24] text-white font-bold text-xs shadow-xs transition-colors cursor-pointer disabled:opacity-60"
            >
              <Upload className="w-4 h-4" />
              <span>{hasPdf ? 'Replace PDF Price List' : 'Upload PDF Price List'}</span>
            </button>
            <button
              type="button"
              onClick={() => setShowApiConfig((prev) => !prev)}
              className="inline-flex items-center gap-1.5 px-3.5 py-2.5 rounded-xl bg-stone-100 hover:bg-stone-200 text-stone-700 font-semibold text-xs transition-colors cursor-pointer"
            >
              <Settings2 className="w-3.5 h-3.5" />
              <span>
                {cloudApiConfigured ? 'WhatsApp Cloud API Active' : 'WhatsApp Cloud API Settings'}
              </span>
            </button>
          </div>
        </div>

        {/* 2. Editable Outgoing WhatsApp Message */}
        <form
          onSubmit={handleSaveMessageAndConfig}
          className="bg-white rounded-2xl border border-stone-200 p-6 shadow-xs flex flex-col justify-between space-y-4"
        >
          <div className="space-y-3">
            <div className="flex items-start justify-between gap-2">
              <div>
                <h2 className="font-serif font-bold text-lg text-stone-900 flex items-center gap-2">
                  <MessageCircle className="w-5 h-5 text-[#25D366]" />
                  <span>Outgoing WhatsApp Message</span>
                </h2>
                <p className="text-xs text-stone-500 mt-1">
                  Customize the WhatsApp message sent with the PDF. Supported variables:{' '}
                  <code className="bg-stone-100 px-1 py-0.5 rounded text-[11px]">{'{name}'}</code>,{' '}
                  <code className="bg-stone-100 px-1 py-0.5 rounded text-[11px]">{'{service}'}</code>,{' '}
                  <code className="bg-stone-100 px-1 py-0.5 rounded text-[11px]">{'{pdfLink}'}</code>.
                </p>
              </div>
            </div>

            <textarea
              rows={3}
              value={messageDraft}
              onChange={(e) => setMessageDraft(e.target.value)}
              className="w-full rounded-xl border border-stone-200 bg-[#FAF8F5] px-3.5 py-2.5 text-xs sm:text-sm text-stone-800 focus:outline-none focus:ring-2 focus:ring-[#7B1131]/20 focus:border-[#7B1131]"
            />

            {showApiConfig && (
              <div className="rounded-xl border border-stone-200 bg-stone-50 p-3.5 space-y-3">
                <p className="text-[11px] text-stone-600 leading-relaxed">
                  Optional Meta WhatsApp Cloud API credentials for background PDF attachment delivery without opening WhatsApp Web. If left blank, clicking <strong>Accept</strong> opens WhatsApp pre-filled with your message and hosted PDF link.
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  <div>
                    <label className="block text-[11px] font-bold text-stone-700 mb-1">
                      Phone Number ID
                    </label>
                    <input
                      type="text"
                      value={phoneNumberIdDraft}
                      onChange={(e) => setPhoneNumberIdDraft(e.target.value)}
                      className="w-full rounded-lg border border-stone-200 bg-white px-2.5 py-1.5 text-xs text-stone-800 focus:outline-none focus:border-[#7B1131]"
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] font-bold text-stone-700 mb-1">
                      Permanent Access Token
                    </label>
                    <input
                      type="password"
                      value={accessTokenDraft}
                      onChange={(e) => setAccessTokenDraft(e.target.value)}
                      className="w-full rounded-lg border border-stone-200 bg-white px-2.5 py-1.5 text-xs text-stone-800 focus:outline-none focus:border-[#7B1131]"
                    />
                  </div>
                </div>
              </div>
            )}
          </div>

          <div className="flex items-center justify-between gap-3">
            <button
              type="button"
              onClick={() => setMessageDraft(DEFAULT_WHATSAPP_PRICE_MESSAGE)}
              className="text-xs font-semibold text-stone-500 hover:text-stone-800 cursor-pointer"
            >
              Reset Default Message
            </button>
            <button
              type="submit"
              disabled={isSavingSettings}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-stone-900 hover:bg-stone-800 text-white font-bold text-xs shadow-xs transition-colors cursor-pointer disabled:opacity-60"
            >
              <Save className="w-3.5 h-3.5" />
              <span>{isSavingSettings ? 'Saving...' : 'Save Message'}</span>
            </button>
          </div>
        </form>
      </div>

      {/* Customer Pricing Requests List */}
      <div className="bg-white rounded-2xl border border-stone-200 shadow-xs overflow-hidden">
        <div className="p-5 sm:p-6 border-b border-stone-100 flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <h2 className="font-serif font-bold text-lg text-stone-900">
              Customer Pricing Requests
            </h2>
            <p className="text-xs text-stone-500 mt-0.5">
              {pendingCount} Pending · {acceptedCount} Accepted · {sentCount} Sent · Click Accept to send your PDF Price List via WhatsApp.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <div className="relative">
              <Search className="w-3.5 h-3.5 text-stone-400 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search customer..."
                className="pl-8 pr-3 py-1.5 rounded-lg border border-stone-200 bg-[#FAF8F5] text-xs text-stone-800 focus:outline-none focus:border-[#7B1131]"
              />
            </div>

            <div className="inline-flex rounded-lg border border-stone-200 bg-[#FAF8F5] p-0.5 text-xs">
              {(['all', 'Pending', 'Accepted', 'Sent'] as const).map((tab) => (
                <button
                  key={tab}
                  type="button"
                  onClick={() => setStatusFilter(tab)}
                  className={`px-2.5 py-1 rounded-md font-semibold transition-colors cursor-pointer ${
                    statusFilter === tab
                      ? 'bg-[#7B1131] text-white'
                      : 'text-stone-600 hover:text-stone-900'
                  }`}
                >
                  {tab === 'all' ? 'All' : tab}
                </button>
              ))}
            </div>

            <button
              type="button"
              onClick={() => void refreshData()}
              title="Refresh requests"
              className="p-2 rounded-lg border border-stone-200 hover:bg-stone-50 text-stone-600 cursor-pointer"
            >
              <RefreshCw className={`w-3.5 h-3.5 ${isLoading ? 'animate-spin' : ''}`} />
            </button>
          </div>
        </div>

        {filteredRequests.length === 0 ? (
          <div className="p-10 text-center space-y-2">
            <p className="font-serif font-bold text-base text-stone-800">
              No Pricing Requests Found
            </p>
            <p className="text-xs text-stone-500 max-w-md mx-auto">
              When customers click &ldquo;Request Pricing&rdquo; on a SEYOL service page and submit their Name, WhatsApp Number, and Email Address, their request appears here.
            </p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-[#FAF8F5] border-b border-stone-200 text-[11px] font-bold uppercase tracking-wider text-stone-500">
                  <th className="py-3.5 px-5">Customer Name</th>
                  <th className="py-3.5 px-5">WhatsApp Number</th>
                  <th className="py-3.5 px-5">Email Address</th>
                  <th className="py-3.5 px-5">Service</th>
                  <th className="py-3.5 px-5">Status</th>
                  <th className="py-3.5 px-5 text-right">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-stone-100 text-xs sm:text-sm">
                {filteredRequests.map((reqItem) => {
                  const isSent = reqItem.status === 'Sent';
                  const isAccepted = reqItem.status === 'Accepted' || isSent;
                  const isBusy = acceptingId === reqItem.id;
                  return (
                    <tr key={reqItem.id} className="hover:bg-[#FAF8F5]/70 transition-colors">
                      <td className="py-4 px-5">
                        <div className="font-bold text-stone-900">{reqItem.fullName}</div>
                        <div className="text-[11px] text-stone-400">
                          {new Date(reqItem.createdAt).toLocaleString()}
                        </div>
                      </td>
                      <td className="py-4 px-5">
                        <span className="inline-flex items-center gap-1.5 font-semibold text-stone-800">
                          <MessageCircle className="w-3.5 h-3.5 text-[#25D366]" />
                          {reqItem.whatsapp}
                        </span>
                      </td>
                      <td className="py-4 px-5">
                        <span className="inline-flex items-center gap-1.5 text-stone-700">
                          <Mail className="w-3.5 h-3.5 text-stone-400" />
                          {reqItem.email}
                        </span>
                      </td>
                      <td className="py-4 px-5 text-stone-700 font-medium">
                        {reqItem.serviceTitle}
                      </td>
                      <td className="py-4 px-5">
                        {isSent ? (
                          <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-blue-50 border border-blue-200 text-blue-700 text-[11px] font-bold">
                            <CheckCircle2 className="w-3 h-3" />
                            <span>Sent</span>
                          </span>
                        ) : isAccepted ? (
                          <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-700 text-[11px] font-bold">
                            <Check className="w-3 h-3" />
                            <span>Accepted</span>
                          </span>
                        ) : (
                          <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-amber-50 border border-amber-200 text-amber-800 text-[11px] font-bold">
                            <Clock className="w-3 h-3" />
                            <span>Pending</span>
                          </span>
                        )}
                      </td>
                      <td className="py-4 px-5">
                        <div className="flex items-center justify-end gap-2">
                          <button
                            type="button"
                            onClick={() => handleAccept(reqItem)}
                            disabled={isBusy}
                            className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl font-bold text-xs transition-all cursor-pointer disabled:opacity-60 ${
                              isAccepted
                                ? 'bg-stone-100 hover:bg-stone-200 text-stone-700'
                                : 'bg-[#7B1131] hover:bg-[#5E0C24] text-white shadow-xs'
                            }`}
                          >
                            <Send className="w-3.5 h-3.5" />
                            <span>
                              {isBusy
                                ? 'Sending...'
                                : isAccepted
                                  ? 'Resend PDF'
                                  : 'Accept'}
                            </span>
                          </button>
                          {reqItem.status === 'Accepted' && (
                            <button
                              type="button"
                              onClick={() => {
                                void markPricingRequestSent(reqItem.id);
                                onNotify?.(`Marked ${reqItem.fullName}'s request as Sent.`);
                              }}
                              className="px-2.5 py-2 rounded-xl border border-blue-200 bg-blue-50 hover:bg-blue-100 text-blue-700 font-bold text-[11px] transition-colors cursor-pointer"
                            >
                              Mark Sent
                            </button>
                          )}
                          <button
                            type="button"
                            onClick={() => void deletePricingRequest(reqItem.id)}
                            title="Delete request"
                            className="p-2 rounded-xl border border-stone-200 hover:bg-red-50 hover:border-red-200 text-stone-400 hover:text-red-600 transition-colors cursor-pointer"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
