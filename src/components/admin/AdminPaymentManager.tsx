'use client';

import React, { useState, useMemo } from 'react';
import { 
  CreditCard, CheckCircle2,
  Search, Plus, ArrowUpRight,
  Receipt, Download, Eye, Trash2, X, FileText, Building2, ScrollText
} from 'lucide-react';
import { usePortalData } from '../../context/PortalDataContext';
import { useAdminData } from '../../context/AdminDataContext';
import { CareInvoice, SeyolInvoice, SeyolInvoiceLineItem } from '../../types';
import { CustomSelect } from '../ui/CustomSelect';
import { SeyolInvoiceModal } from '../invoice/SeyolInvoiceModal';
import { downloadSeyolInvoicePdf } from '../../lib/invoicePdf';
import {
  SEYOL_INVOICE_DEFAULTS,
  buildDefaultTerms,
  buildSeyolInvoiceFromOrder,
  careInvoiceToSeyolInvoice,
  formatInvoiceCurrency,
  formatInvoiceDate,
  generateInvoiceNumber,
} from '../../lib/invoiceUtils';

export const AdminPaymentManager: React.FC = () => {
  const { allClientData, updateInvoice, addInvoice } = usePortalData();
  const {
    orders,
    generatedInvoices,
    addGeneratedInvoice,
    updateGeneratedInvoice,
    deleteGeneratedInvoice,
  } = useAdminData();

  const [activeLedgerTab, setActiveLedgerTab] = useState<'generated' | 'stripe' | 'invoices'>('generated');
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState<'all' | 'paid' | 'pending'>('all');
  const [isNewInvoiceOpen, setIsNewInvoiceOpen] = useState(false);
  const [previewInvoice, setPreviewInvoice] = useState<SeyolInvoice | null>(null);
  const [toastMsg, setToastMsg] = useState<string | null>(null);

  const showToast = (msg: string) => {
    setToastMsg(msg);
    setTimeout(() => setToastMsg(null), 3000);
  };

  // Compile all client portal invoices
  const clientInvoices = useMemo(() => {
    const list: {
      type: 'care_package';
      clientId: string;
      clientName: string;
      invoice: CareInvoice;
    }[] = [];

    Object.values(allClientData).forEach((c) => {
      c.invoices.forEach((inv) => {
        list.push({
          type: 'care_package',
          clientId: c.clientId,
          clientName: c.clientName,
          invoice: inv,
        });
      });
    });

    return list;
  }, [allClientData]);

  // Financial Metrics
  const totalCarePaid = clientInvoices.reduce((acc, item) => acc + (item.invoice.status === 'paid' ? item.invoice.totalAmount : item.invoice.paidAmount), 0);
  const totalCarePending = clientInvoices.reduce((acc, item) => acc + (item.invoice.status !== 'paid' ? item.invoice.balanceDue : 0), 0);
  const totalStoreOrdersRevenue = orders.reduce((acc, o) => acc + (o.orderStatus !== 'cancelled' ? o.totalAmount : 0), 0);
  const grandTotalRevenue = totalCarePaid + totalStoreOrdersRevenue;

  // Live Gateway Transactions (Stripe Cards, UPI, QR, NetBanking)
  const stripeOrders = useMemo(() => {
    return orders.filter(
      (o) =>
        o.paymentMethod === 'stripe' ||
        o.paymentMethod === 'card' ||
        o.paymentMethod === 'upi' ||
        o.paymentMethod === 'netbanking' ||
        Boolean(o.stripePaymentIntentId) ||
        (o.paymentStatus === 'paid' && o.orderType === 'service')
    );
  }, [orders]);
  const totalStripeRevenue = stripeOrders.reduce((acc, o) => acc + o.totalAmount, 0);

  // Filtered List
  const filteredInvoices = useMemo(() => {
    return clientInvoices.filter((item) => {
      const q = searchQuery.toLowerCase().trim();
      const matchesSearch =
        !q ||
        item.clientName.toLowerCase().includes(q) ||
        item.invoice.packageTitle.toLowerCase().includes(q) ||
        item.invoice.invoiceNumber.toLowerCase().includes(q);

      const matchesStatus =
        statusFilter === 'all' ||
        (statusFilter === 'paid' && item.invoice.status === 'paid') ||
        (statusFilter === 'pending' && item.invoice.status !== 'paid');

      return matchesSearch && matchesStatus;
    });
  }, [clientInvoices, searchQuery, statusFilter]);

  // Combine manually issued invoices + website-payment invoices (deduplicating with paid orders)
  const unifiedInvoices = useMemo(() => {
    const manualAndSaved = [...generatedInvoices];
    const orderBased = orders
      .filter((o) => o.paymentStatus === 'paid')
      .filter(
        (o) =>
          !manualAndSaved.some(
            (inv) =>
              (o.stripePaymentIntentId && inv.stripePaymentIntentId === o.stripePaymentIntentId) ||
              inv.orderNumber === o.orderNumber
          )
      )
      .map((o) => buildSeyolInvoiceFromOrder(o));

    return [...manualAndSaved, ...orderBased].sort(
      (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
    );
  }, [generatedInvoices, orders]);

  const filteredGeneratedInvoices = useMemo(() => {
    const q = searchQuery.toLowerCase().trim();
    return unifiedInvoices.filter((inv) => {
      const matchesSearch =
        !q ||
        inv.customerName.toLowerCase().includes(q) ||
        inv.invoiceNumber.toLowerCase().includes(q) ||
        (inv.customerPhone || '').toLowerCase().includes(q) ||
        inv.items.some((it) => it.description.toLowerCase().includes(q) || it.code.toLowerCase().includes(q));

      const matchesStatus =
        statusFilter === 'all' ||
        (statusFilter === 'paid' && inv.status === 'paid') ||
        (statusFilter === 'pending' && inv.status !== 'paid');

      return matchesSearch && matchesStatus;
    });
  }, [unifiedInvoices, searchQuery, statusFilter]);

  // Helper to resolve or generate a SeyolInvoice for a Stripe order
  const getInvoiceForOrder = (ord: (typeof orders)[number]): SeyolInvoice => {
    const existing = generatedInvoices.find(
      (inv) =>
        (ord.stripePaymentIntentId && inv.stripePaymentIntentId === ord.stripePaymentIntentId) ||
        inv.orderNumber === ord.orderNumber
    );
    return existing || buildSeyolInvoiceFromOrder(ord);
  };

  // Issue Customer Invoice Modal Form State
  const todayIso = new Date().toISOString().split('T')[0];
  const [selectedClientId, setSelectedClientId] = useState<string>('custom');
  const [custName, setCustName] = useState('');
  const [custAddress1, setCustAddress1] = useState('');
  const [custAddress2, setCustAddress2] = useState('');
  const [custPhone, setCustPhone] = useState('');
  const [custEmail, setCustEmail] = useState('');

  const [invNumber, setInvNumber] = useState(() => generateInvoiceNumber());
  const [invDate, setInvDate] = useState(todayIso);
  const [invDueDate, setInvDueDate] = useState(todayIso);
  const [serviceStartDate, setServiceStartDate] = useState(todayIso);
  const [invCurrency, setInvCurrency] = useState<'SGD' | 'INR'>('SGD');

  const [lineItems, setLineItems] = useState<SeyolInvoiceLineItem[]>([
    {
      id: 'item-1',
      code: 'SIMB1',
      description: 'Infant Massage & Bath Package - 50 Minutes',
      sessions: '10',
      totalAmount: 870,
    },
  ]);

  const [paymentStructure, setPaymentStructure] = useState<'advance_balance' | 'full_payment'>('advance_balance');
  const [advancePercentage, setAdvancePercentage] = useState<number>(20);
  const [balanceNote, setBalanceNote] = useState('To Be Paid On The First Day Of Service');
  const [callToActionText, setCallToActionText] = useState('Please pay the 20% Advance Payment');
  const [invStatus, setInvStatus] = useState<'pending' | 'partial' | 'paid'>('pending');

  // Payment Bank & Company Details (Pre-filled from template)
  const [accountName, setAccountName] = useState(SEYOL_INVOICE_DEFAULTS.accountName);
  const [accountNumber, setAccountNumber] = useState(SEYOL_INVOICE_DEFAULTS.accountNumber);
  const [accountType, setAccountType] = useState(SEYOL_INVOICE_DEFAULTS.accountType);
  const [bankName, setBankName] = useState(SEYOL_INVOICE_DEFAULTS.bankName);
  const [uenPayNow, setUenPayNow] = useState(SEYOL_INVOICE_DEFAULTS.uenPayNow);
  const [termsList, setTermsList] = useState<string[]>(() => buildDefaultTerms(todayIso));
  const [showAdvancedSections, setShowAdvancedSections] = useState(false);

  const computedTotal = useMemo(
    () => lineItems.reduce((sum, item) => sum + (Number(item.totalAmount) || 0), 0),
    [lineItems]
  );

  const computedAdvanceAmount = useMemo(() => {
    if (paymentStructure === 'full_payment') return computedTotal;
    const pct = Math.max(0, Math.min(100, Number(advancePercentage) || 0));
    return Number(((computedTotal * pct) / 100).toFixed(2));
  }, [computedTotal, advancePercentage, paymentStructure]);

  const computedBalanceAmount = useMemo(() => {
    return Math.max(0, Number((computedTotal - computedAdvanceAmount).toFixed(2)));
  }, [computedTotal, computedAdvanceAmount]);

  const openIssueInvoiceModal = () => {
    const freshDate = new Date().toISOString().split('T')[0];
    setSelectedClientId('custom');
    setCustName('');
    setCustAddress1('');
    setCustAddress2('');
    setCustPhone('');
    setCustEmail('');
    setInvNumber(generateInvoiceNumber());
    setInvDate(freshDate);
    setInvDueDate(freshDate);
    setServiceStartDate(freshDate);
    setInvCurrency('SGD');
    setPaymentStructure('advance_balance');
    setAdvancePercentage(20);
    setBalanceNote('To Be Paid On The First Day Of Service');
    setCallToActionText('Please pay the 20% Advance Payment');
    setInvStatus('pending');
    setLineItems([
      {
        id: `item-${Date.now()}`,
        code: 'SIMB1',
        description: '',
        sessions: '10',
        totalAmount: 0,
      },
    ]);
    setTermsList(buildDefaultTerms(freshDate));
    setShowAdvancedSections(false);
    setIsNewInvoiceOpen(true);
  };

  const handleSelectClientPreset = (clientId: string) => {
    setSelectedClientId(clientId);
    if (clientId === 'custom') return;
    const client = allClientData[clientId];
    if (!client) return;
    setCustName(client.clientName || '');
    setCustPhone(client.clientPhone || '');
    setCustEmail(client.clientEmail || '');
    setCustAddress1(client.location || '');
    setCustAddress2('');
  };

  const handleUpdateStartDate = (newStart: string) => {
    setServiceStartDate(newStart);
    const updatedDefaults = buildDefaultTerms(newStart);
    setTermsList((prev) => {
      if (prev.length >= 5) {
        const next = [...prev];
        next[4] = updatedDefaults[4];
        return next;
      }
      return updatedDefaults;
    });
  };

  const handlePaymentStructureChange = (mode: 'advance_balance' | 'full_payment') => {
    setPaymentStructure(mode);
    if (mode === 'full_payment') {
      setAdvancePercentage(100);
      setCallToActionText('Paid in Full');
      setInvStatus('paid');
    } else {
      setAdvancePercentage(20);
      setCallToActionText('Please pay the 20% Advance Payment');
      setInvStatus('pending');
    }
  };

  const handleAddLineItem = () => {
    setLineItems((prev) => [
      ...prev,
      {
        id: `item-${Date.now()}-${prev.length + 1}`,
        code: `SSP${prev.length + 1}`,
        description: '',
        sessions: '1',
        totalAmount: 0,
      },
    ]);
  };

  const handleUpdateLineItem = (index: number, patch: Partial<SeyolInvoiceLineItem>) => {
    setLineItems((prev) =>
      prev.map((item, idx) => (idx === index ? { ...item, ...patch } : item))
    );
  };

  const handleRemoveLineItem = (index: number) => {
    if (lineItems.length <= 1) return;
    setLineItems((prev) => prev.filter((_, idx) => idx !== index));
  };

  const handleCreateInvoice = (e: React.FormEvent) => {
    e.preventDefault();
    if (!custName.trim()) {
      showToast('Please enter the customer name.');
      return;
    }

    const validItems = lineItems.filter((it) => it.description.trim() || Number(it.totalAmount) > 0);
    if (validItems.length === 0) {
      showToast('Please add at least one product or service line item.');
      return;
    }

    const effectivePct = paymentStructure === 'full_payment' ? 100 : advancePercentage;
    const newSeyolInvoice: SeyolInvoice = {
      id: `inv-custom-${Date.now()}`,
      invoiceNumber: invNumber.trim() || generateInvoiceNumber(),
      invoiceDate: invDate,
      dueDate: invDueDate || invDate,
      serviceStartDate: serviceStartDate || invDate,
      agencyName: SEYOL_INVOICE_DEFAULTS.agencyName,
      licenseNumber: SEYOL_INVOICE_DEFAULTS.licenseNumber,
      agencyPhones: [...SEYOL_INVOICE_DEFAULTS.agencyPhones],
      agencyWebsite: SEYOL_INVOICE_DEFAULTS.agencyWebsite,
      agencyEmail: SEYOL_INVOICE_DEFAULTS.agencyEmail,
      agencySocials: SEYOL_INVOICE_DEFAULTS.agencySocials,
      customerName: custName.trim(),
      customerAddressLine1: custAddress1.trim(),
      customerAddressLine2: custAddress2.trim(),
      customerPhone: custPhone.trim(),
      customerEmail: custEmail.trim(),
      clientId: selectedClientId !== 'custom' ? selectedClientId : undefined,
      currency: invCurrency,
      items: validItems.map((it) => ({
        ...it,
        code: it.code.trim() || '-',
        description: it.description.trim() || 'SEYOL Care Service',
        sessions: it.sessions.trim() || '1',
        totalAmount: Number(it.totalAmount) || 0,
      })),
      totalAmount: computedTotal,
      paymentStructure,
      advancePercentage: effectivePct,
      advanceAmount: computedAdvanceAmount,
      balanceAmount: computedBalanceAmount,
      balanceNote: balanceNote.trim(),
      callToActionText:
        callToActionText.trim() ||
        (paymentStructure === 'full_payment'
          ? 'Paid in Full'
          : `Please pay the ${effectivePct}% Advance Payment`),
      accountName: accountName.trim() || SEYOL_INVOICE_DEFAULTS.accountName,
      accountNumber: accountNumber.trim() || SEYOL_INVOICE_DEFAULTS.accountNumber,
      accountType: accountType.trim() || SEYOL_INVOICE_DEFAULTS.accountType,
      bankName: bankName.trim() || SEYOL_INVOICE_DEFAULTS.bankName,
      uenPayNow: uenPayNow.trim() || SEYOL_INVOICE_DEFAULTS.uenPayNow,
      terms: termsList.filter((t) => t.trim()),
      status: invStatus,
      source: 'admin_manual',
      createdAt: new Date().toISOString(),
    };

    addGeneratedInvoice(newSeyolInvoice);

    if (selectedClientId !== 'custom' && allClientData[selectedClientId]) {
      const portalInv: CareInvoice = {
        id: newSeyolInvoice.id,
        invoiceNumber: newSeyolInvoice.invoiceNumber,
        date: newSeyolInvoice.invoiceDate,
        dueDate: newSeyolInvoice.dueDate,
        packageTitle: newSeyolInvoice.items.map((i) => i.description).join(' + '),
        totalAmount: newSeyolInvoice.totalAmount,
        paidAmount:
          newSeyolInvoice.status === 'paid'
            ? newSeyolInvoice.totalAmount
            : newSeyolInvoice.status === 'partial'
            ? newSeyolInvoice.advanceAmount
            : 0,
        balanceDue:
          newSeyolInvoice.status === 'paid'
            ? 0
            : newSeyolInvoice.status === 'partial'
            ? newSeyolInvoice.balanceAmount
            : newSeyolInvoice.totalAmount,
        status: newSeyolInvoice.status === 'paid' ? 'paid' : 'pending_milestone',
        invoiceRecord: newSeyolInvoice,
      };
      addInvoice(selectedClientId, portalInv);
    }

    setIsNewInvoiceOpen(false);
    setActiveLedgerTab('generated');
    setPreviewInvoice(newSeyolInvoice);
    showToast(`Invoice #${newSeyolInvoice.invoiceNumber} generated successfully!`);
  };

  return (
    <div className="space-y-6 font-sans">
      {/* Toast */}
      {toastMsg && (
        <div className="fixed top-6 right-6 z-50 flex items-center space-x-2 bg-neutral-900 text-white px-5 py-3 rounded-2xl shadow-2xl border border-gold/40 animate-fadeIn">
          <CheckCircle2 className="w-4 h-4 text-emerald-400" />
          <span className="text-xs font-bold">{toastMsg}</span>
        </div>
      )}

      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-neutral-200">
        <div>
          <span className="text-[10px] font-extrabold uppercase tracking-widest text-[#7B1131]">
            Finance &amp; Billing Control
          </span>
          <h1 className="font-heading text-2xl sm:text-3xl font-extrabold text-[#3a1d1d]">
            Payment Management
          </h1>
          <p className="text-xs text-neutral-500 mt-1">
            Track care package milestone installments, online product order transactions, and collection status.
          </p>
        </div>

        <button
          type="button"
          onClick={openIssueInvoiceModal}
          className="px-5 py-2.5 bg-[#7B1131] hover:bg-[#5e0c24] text-white font-bold text-xs rounded-xl flex items-center space-x-2 shadow-md cursor-pointer transition-colors shrink-0"
        >
          <Plus className="w-4 h-4" />
          <span>Issue Customer Invoice</span>
        </button>
      </div>

      {/* Financial Metric Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white p-5 rounded-2xl border border-neutral-200 shadow-xs">
          <div className="text-[11px] font-bold uppercase tracking-wider text-neutral-400">Total Revenue Collected</div>
          <div className="text-2xl font-serif font-black text-[#7B1131] mt-1">₹{grandTotalRevenue.toLocaleString()}</div>
          <div className="text-[11px] text-emerald-600 font-bold flex items-center space-x-1 mt-1">
            <ArrowUpRight className="w-3.5 h-3.5" />
            <span>Care Packages + Store Orders</span>
          </div>
        </div>

        <div className="bg-white p-5 rounded-2xl border border-neutral-200 shadow-xs">
          <div className="text-[11px] font-bold uppercase tracking-wider text-neutral-400">Care Milestone Collected</div>
          <div className="text-2xl font-serif font-black text-neutral-800 mt-1">₹{totalCarePaid.toLocaleString()}</div>
          <div className="text-[11px] text-neutral-500 font-semibold mt-1">From Enrolled Mothers</div>
        </div>

        <div className="bg-white p-5 rounded-2xl border border-neutral-200 shadow-xs">
          <div className="text-[11px] font-bold uppercase tracking-wider text-neutral-400">Outstanding Client Balance</div>
          <div className="text-2xl font-serif font-black text-rose-700 mt-1">₹{totalCarePending.toLocaleString()}</div>
          <div className="text-[11px] text-rose-600 font-semibold mt-1">Due on future milestones</div>
        </div>

        <div className="bg-white p-5 rounded-2xl border border-neutral-200 shadow-xs">
          <div className="text-[11px] font-bold uppercase tracking-wider text-neutral-400">Online Store Product Sales</div>
          <div className="text-2xl font-serif font-black text-amber-700 mt-1">₹{totalStoreOrdersRevenue.toLocaleString()}</div>
          <div className="text-[11px] text-neutral-500 font-semibold mt-1">{orders.length} orders processed</div>
        </div>
      </div>

      {/* Payment Methods Breakdown */}
      <div className="bg-white p-5 rounded-2xl border border-neutral-200 shadow-xs space-y-3">
        <div className="flex items-center justify-between">
          <h3 className="font-heading font-bold text-sm text-neutral-900">Payment Modes &amp; Channels</h3>
          <span className="text-[11px] text-neutral-400">Instant Settlements Supported</span>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs">
          <div className="p-3 bg-neutral-50 rounded-xl border border-neutral-200">
            <div className="font-bold text-neutral-800">UPI / QR Code</div>
            <div className="text-[11px] text-neutral-500 mt-0.5">Google Pay, PhonePe, Paytm</div>
            <div className="font-bold text-emerald-700 mt-1">54% Share</div>
          </div>
          <div className="p-3 bg-neutral-50 rounded-xl border border-neutral-200">
            <div className="font-bold text-neutral-800">Cards &amp; NetBanking</div>
            <div className="text-[11px] text-neutral-500 mt-0.5">Visa, Mastercard, RuPay</div>
            <div className="font-bold text-blue-700 mt-1">32% Share</div>
          </div>
          <div className="p-3 bg-neutral-50 rounded-xl border border-neutral-200">
            <div className="font-bold text-neutral-800">In-Home / COD</div>
            <div className="text-[11px] text-neutral-500 mt-0.5">Cash collected by Matron</div>
            <div className="font-bold text-amber-700 mt-1">10% Share</div>
          </div>
          <div className="p-3 bg-neutral-50 rounded-xl border border-neutral-200">
            <div className="font-bold text-neutral-800">Direct WhatsApp Pay</div>
            <div className="text-[11px] text-neutral-500 mt-0.5">Bank Wire / PayNow (SG)</div>
            <div className="font-bold text-purple-700 mt-1">4% Share</div>
          </div>
        </div>
      </div>

      {/* Invoices Ledger Table */}
      <div className="bg-white rounded-3xl border border-neutral-200 shadow-xs overflow-hidden">
        {/* Subheader & Tabs */}
        <div className="p-5 border-b border-neutral-200 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="space-y-1">
            <div className="flex items-center flex-wrap gap-2">
              <button
                type="button"
                onClick={() => setActiveLedgerTab('generated')}
                className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer flex items-center space-x-1.5 ${
                  activeLedgerTab === 'generated'
                    ? 'bg-[#7B1131] text-white shadow-xs'
                    : 'bg-neutral-100 text-neutral-600 hover:bg-neutral-200'
                }`}
              >
                <FileText className="w-3.5 h-3.5" />
                <span>Customer &amp; Website Invoices ({unifiedInvoices.length})</span>
              </button>
              <button
                type="button"
                onClick={() => setActiveLedgerTab('stripe')}
                className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer flex items-center space-x-1.5 ${
                  activeLedgerTab === 'stripe'
                    ? 'bg-[#7B1131] text-white shadow-xs'
                    : 'bg-neutral-100 text-neutral-600 hover:bg-neutral-200'
                }`}
              >
                <span>💳 Stripe Live Ledger ({stripeOrders.length})</span>
              </button>
              <button
                type="button"
                onClick={() => setActiveLedgerTab('invoices')}
                className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer flex items-center space-x-1.5 ${
                  activeLedgerTab === 'invoices'
                    ? 'bg-[#7B1131] text-white shadow-xs'
                    : 'bg-neutral-100 text-neutral-600 hover:bg-neutral-200'
                }`}
              >
                <span>Care Invoices ({clientInvoices.length})</span>
              </button>
            </div>
            <p className="text-[11px] text-neutral-500">
              {activeLedgerTab === 'generated'
                ? 'Manually issued SEYOL invoices & automatic invoices generated from website payments (PDF ready).'
                : activeLedgerTab === 'stripe'
                ? 'All customer payments processed through live Stripe API with downloadable PDF invoices.'
                : 'Live invoices synced with client care portals.'}
            </p>
          </div>

          <div className="flex items-center gap-3 flex-wrap">
            {activeLedgerTab !== 'stripe' && (
              <div className="w-36">
                <CustomSelect
                  fullWidth
                  menuAlign="right"
                  value={statusFilter}
                  onChange={(val) => setStatusFilter(val as 'all' | 'paid' | 'pending')}
                  options={[
                    { value: 'all', label: 'All Statuses' },
                    { value: 'paid', label: 'Paid Only' },
                    { value: 'pending', label: 'Pending Only' },
                  ]}
                  triggerClassName="px-3 py-2 rounded-xl bg-neutral-50 border-neutral-200 text-xs"
                />
              </div>
            )}
            {/* Search */}
            <div className="relative">
              <Search className="w-4 h-4 text-neutral-400 absolute left-3 top-2.5" />
              <input
                type="text"
                placeholder="Search transaction or client..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-9 pr-4 py-2 rounded-xl bg-neutral-50 border border-neutral-200 text-xs w-56 focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#7B1131]"
              />
            </div>
          </div>
        </div>

        {activeLedgerTab === 'generated' ? (
          /* Customer & Website Generated Invoices Table */
          <div className="overflow-x-auto w-full">
            <table className="w-full min-w-[780px] text-left text-xs">
              <thead className="bg-neutral-50 text-[10px] uppercase font-bold text-neutral-500 border-b border-neutral-200">
                <tr>
                  <th className="p-4">Invoice # &amp; Source</th>
                  <th className="p-4">Customer Details</th>
                  <th className="p-4">Items / Services</th>
                  <th className="p-4">Invoice / Due Date</th>
                  <th className="p-4 text-right">Total</th>
                  <th className="p-4 text-right">Advance / Paid</th>
                  <th className="p-4 text-center">Status</th>
                  <th className="p-4 text-right">Invoice &amp; PDF</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-neutral-100 font-sans">
                {filteredGeneratedInvoices.length === 0 ? (
                  <tr>
                    <td colSpan={8} className="p-8 text-center text-neutral-400">
                      No customer invoices issued yet. Click &ldquo;Issue Customer Invoice&rdquo; above or complete a live website payment to auto-generate one!
                    </td>
                  </tr>
                ) : (
                  filteredGeneratedInvoices.map((inv) => {
                    const isSavedManual = generatedInvoices.some((g) => g.id === inv.id);
                    return (
                      <tr key={inv.id} className="hover:bg-neutral-50/70 transition-colors">
                        <td className="p-4">
                          <div className="font-mono font-bold text-[#7B1131]">#{inv.invoiceNumber}</div>
                          <span
                            className={`mt-1 inline-block px-2 py-0.5 rounded-full text-[9px] font-bold uppercase tracking-wider ${
                              inv.source === 'website_payment'
                                ? 'bg-emerald-50 text-emerald-700 border border-emerald-200'
                                : 'bg-amber-50 text-amber-800 border border-amber-200'
                            }`}
                          >
                            {inv.source === 'website_payment' ? 'Auto (Website)' : 'Admin Issued'}
                          </span>
                        </td>
                        <td className="p-4">
                          <div className="font-bold text-neutral-900">{inv.customerName}</div>
                          <div className="text-[10px] text-neutral-500">
                            {inv.customerPhone || inv.customerEmail || inv.customerAddressLine1}
                          </div>
                        </td>
                        <td className="p-4 max-w-[230px]">
                          <div className="font-medium text-neutral-800 truncate">
                            {inv.items.map((it) => it.description).join(', ')}
                          </div>
                          <div className="text-[10px] text-neutral-400 font-mono">
                            {inv.items.map((it) => it.code).join(' · ')} ({inv.currency})
                          </div>
                        </td>
                        <td className="p-4 text-neutral-600">
                          <div>{formatInvoiceDate(inv.invoiceDate)}</div>
                          <div className="text-[10px] text-neutral-400">Due: {formatInvoiceDate(inv.dueDate)}</div>
                        </td>
                        <td className="p-4 text-right font-mono font-bold text-neutral-900">
                          {formatInvoiceCurrency(inv.totalAmount, inv.currency, false)}
                        </td>
                        <td className="p-4 text-right font-mono font-bold text-emerald-800">
                          {formatInvoiceCurrency(inv.advanceAmount, inv.currency, false)}
                        </td>
                        <td className="p-4 text-center">
                          <button
                            type="button"
                            onClick={() => {
                              if (!isSavedManual) return;
                              const nextStatus = inv.status === 'paid' ? 'pending' : 'paid';
                              updateGeneratedInvoice(inv.id, { status: nextStatus });
                              showToast(`Invoice #${inv.invoiceNumber} marked as ${nextStatus === 'paid' ? 'Paid' : 'Pending'}`);
                            }}
                            title={isSavedManual ? 'Click to toggle Paid / Pending status' : 'Verified payment status'}
                            className={`text-[10px] font-bold uppercase px-2.5 py-0.5 rounded-full ${
                              inv.status === 'paid'
                                ? 'bg-emerald-100 text-emerald-800'
                                : inv.status === 'partial'
                                ? 'bg-amber-100 text-amber-800'
                                : 'bg-rose-100 text-rose-800'
                            } ${isSavedManual ? 'cursor-pointer hover:opacity-80' : ''}`}
                          >
                            {inv.status === 'paid' ? 'Paid' : inv.status === 'partial' ? 'Partial Paid' : 'Pending'}
                          </button>
                        </td>
                        <td className="p-4 text-right">
                          <div className="inline-flex items-center space-x-1.5">
                            <button
                              type="button"
                              onClick={() => setPreviewInvoice(inv)}
                              className="px-2.5 py-1.5 rounded-lg bg-stone-100 hover:bg-stone-200 text-stone-800 font-bold text-[10px] inline-flex items-center space-x-1 cursor-pointer transition-colors"
                            >
                              <Eye className="w-3 h-3 text-[#7B1131]" />
                              <span>View</span>
                            </button>
                            <button
                              type="button"
                              onClick={() => downloadSeyolInvoicePdf(inv)}
                              className="px-2.5 py-1.5 rounded-lg bg-[#7B1131] hover:bg-[#5e0c24] text-white font-bold text-[10px] inline-flex items-center space-x-1 cursor-pointer transition-colors"
                            >
                              <Download className="w-3 h-3" />
                              <span>PDF</span>
                            </button>
                            {isSavedManual && (
                              <button
                                type="button"
                                onClick={() => {
                                  deleteGeneratedInvoice(inv.id);
                                  showToast(`Removed invoice #${inv.invoiceNumber}`);
                                }}
                                aria-label={`Delete invoice #${inv.invoiceNumber}`}
                                className="p-1.5 rounded-lg text-red-500 hover:bg-red-50 hover:text-red-700 cursor-pointer transition-colors"
                              >
                                <Trash2 className="w-3.5 h-3.5" />
                              </button>
                            )}
                          </div>
                        </td>
                      </tr>
                    );
                  })
                )}
              </tbody>
            </table>
          </div>
        ) : activeLedgerTab === 'stripe' ? (
          /* Stripe Live Transactions Table */
          <div className="overflow-x-auto w-full">
            <table className="w-full min-w-[720px] text-left text-xs">
              <thead className="bg-neutral-50 text-[10px] uppercase font-bold text-neutral-500 border-b border-neutral-200">
                <tr>
                  <th className="p-4">Customer &amp; Contact</th>
                  <th className="p-4">Type</th>
                  <th className="p-4">Service / Items</th>
                  <th className="p-4">Payment Method</th>
                  <th className="p-4">Gateway Ref / Intent ID</th>
                  <th className="p-4">Date &amp; Time</th>
                  <th className="p-4 text-right">Amount Paid</th>
                  <th className="p-4 text-center">Status</th>
                  <th className="p-4 text-right">Invoice</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-neutral-100 font-sans">
                {stripeOrders.length === 0 ? (
                  <tr>
                    <td colSpan={9} className="p-8 text-center text-neutral-400">
                      No live transactions recorded yet. When a customer pays for a product or service via UPI, Card, or Net Banking, it will appear here instantly!
                    </td>
                  </tr>
                ) : (
                  stripeOrders
                    .filter((ord) => {
                      if (!searchQuery) return true;
                      const q = searchQuery.toLowerCase();
                      return (
                        ord.customerName.toLowerCase().includes(q) ||
                        ord.orderNumber.toLowerCase().includes(q) ||
                        (ord.stripePaymentIntentId && ord.stripePaymentIntentId.toLowerCase().includes(q)) ||
                        ord.customerPhone.toLowerCase().includes(q)
                      );
                    })
                    .map((ord) => {
                      const sym = ord.currency === 'SGD' ? 'SGD $' : '₹';
                      return (
                        <tr key={ord.id} className="hover:bg-neutral-50/70 transition-colors">
                          <td className="p-4">
                            <div className="font-bold text-neutral-900">{ord.customerName}</div>
                            <div className="text-[10px] text-neutral-400 font-mono">
                              {ord.customerPhone} • {ord.customerEmail}
                            </div>
                          </td>
                          <td className="p-4">
                            {ord.orderType === 'service' ? (
                              <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-emerald-100 text-emerald-800 border border-emerald-300">
                                🌿 Service
                              </span>
                            ) : (
                              <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-purple-100 text-purple-800 border border-purple-300">
                                🛍️ Product
                              </span>
                            )}
                          </td>
                          <td className="p-4">
                            <div className="font-semibold text-neutral-800">
                              {ord.orderType === 'service'
                                ? ord.serviceDetails?.serviceTitle || ord.items[0]?.title
                                : ord.items.map((i) => `${i.title} x${i.quantity}`).join(', ')}
                            </div>
                            <div className="text-[10px] text-neutral-400">
                              Order #{ord.orderNumber}
                            </div>
                          </td>
                          <td className="p-4">
                            {ord.paymentMethod === 'upi' ? (
                              <span className="px-2.5 py-1 rounded-full text-[11px] font-bold bg-emerald-50 text-emerald-800 border border-emerald-300 inline-flex items-center space-x-1">
                                <span>📱 UPI / QR / GPay</span>
                              </span>
                            ) : ord.paymentMethod === 'netbanking' ? (
                              <span className="px-2.5 py-1 rounded-full text-[11px] font-bold bg-amber-50 text-amber-800 border border-amber-300 inline-flex items-center space-x-1">
                                <span>🏦 Net Banking</span>
                              </span>
                            ) : (
                              <span className="px-2.5 py-1 rounded-full text-[11px] font-bold bg-rose-50 text-rose-800 border border-rose-300 inline-flex items-center space-x-1">
                                <span>💳 ATM / Card (Stripe)</span>
                              </span>
                            )}
                          </td>
                          <td className="p-4">
                            <div className="font-mono text-[11px] text-neutral-700 bg-neutral-100 px-2 py-1 rounded inline-block">
                              {ord.stripePaymentIntentId || 'Verified Online'}
                            </div>
                          </td>
                          <td className="p-4 text-neutral-600">
                            {new Date(ord.createdAt).toLocaleDateString('en-IN', {
                              day: '2-digit',
                              month: 'short',
                              year: 'numeric',
                            })}
                          </td>
                          <td className="p-4 text-right font-mono font-bold text-emerald-800">
                            {sym}{ord.totalAmount.toLocaleString()}
                          </td>
                          <td className="p-4 text-center">
                            <span className="text-[10px] font-bold uppercase px-2.5 py-0.5 rounded-full bg-emerald-100 text-emerald-800 border border-emerald-200 inline-flex items-center space-x-1">
                              <CheckCircle2 className="w-3 h-3 text-emerald-600" />
                              <span>Paid (Live)</span>
                            </span>
                          </td>
                          <td className="p-4 text-right">
                            <div className="inline-flex items-center space-x-1">
                              <button
                                type="button"
                                onClick={() => setPreviewInvoice(getInvoiceForOrder(ord))}
                                className="px-2.5 py-1 rounded-lg bg-stone-100 hover:bg-stone-200 text-stone-800 font-bold text-[10px] inline-flex items-center space-x-1 cursor-pointer"
                              >
                                <Eye className="w-3 h-3 text-[#7B1131]" />
                                <span>View</span>
                              </button>
                              <button
                                type="button"
                                onClick={() => downloadSeyolInvoicePdf(getInvoiceForOrder(ord))}
                                className="px-2.5 py-1 rounded-lg bg-[#7B1131] hover:bg-[#5e0c24] text-white font-bold text-[10px] inline-flex items-center space-x-1 cursor-pointer"
                              >
                                <Download className="w-3 h-3" />
                                <span>PDF</span>
                              </button>
                            </div>
                          </td>
                        </tr>
                      );
                    })
                )}
              </tbody>
            </table>
          </div>
        ) : (
          /* Care Invoices Table */
          <div className="overflow-x-auto w-full">
            <table className="w-full min-w-[720px] text-left text-xs">
            <thead className="bg-neutral-50 text-[10px] uppercase font-bold text-neutral-500 border-b border-neutral-200">
              <tr>
                <th className="p-4">Customer</th>
                <th className="p-4">Package / Description</th>
                <th className="p-4">Invoice #</th>
                <th className="p-4">Due Date</th>
                <th className="p-4 text-right">Total</th>
                <th className="p-4 text-right">Balance Due</th>
                <th className="p-4 text-center">Status</th>
                <th className="p-4 text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-neutral-100 font-sans">
              {filteredInvoices.map((item) => (
                <tr key={item.invoice.id} className="hover:bg-neutral-50/70 transition-colors">
                  <td className="p-4">
                    <div className="font-bold text-neutral-900">{item.clientName}</div>
                    <div className="text-[10px] text-neutral-400 font-mono">{item.clientId}</div>
                  </td>
                  <td className="p-4">
                    <div className="font-semibold text-neutral-800">{item.invoice.packageTitle}</div>
                  </td>
                  <td className="p-4 font-mono text-neutral-600">{item.invoice.invoiceNumber}</td>
                  <td className="p-4 text-neutral-600">{item.invoice.dueDate}</td>
                  <td className="p-4 text-right font-mono font-bold text-neutral-900">
                    ₹{item.invoice.totalAmount.toLocaleString()}
                  </td>
                  <td className="p-4 text-right font-mono font-bold text-rose-700">
                    ₹{item.invoice.balanceDue.toLocaleString()}
                  </td>
                  <td className="p-4 text-center">
                    <span className={`text-[10px] font-bold uppercase px-2.5 py-0.5 rounded-full ${
                      item.invoice.status === 'paid'
                        ? 'bg-emerald-100 text-emerald-800'
                        : 'bg-rose-100 text-rose-800'
                    }`}>
                      {item.invoice.status === 'paid' ? 'Paid' : 'Pending'}
                    </span>
                  </td>
                  <td className="p-4 text-right">
                    <div className="inline-flex items-center space-x-1.5">
                      <button
                        type="button"
                        onClick={() => {
                          const client = allClientData[item.clientId];
                          setPreviewInvoice(careInvoiceToSeyolInvoice(item.invoice, client));
                        }}
                        className="px-2.5 py-1.5 bg-stone-100 hover:bg-stone-200 text-stone-800 font-bold text-[10px] rounded-lg inline-flex items-center space-x-1 cursor-pointer transition-colors"
                      >
                        <Download className="w-3 h-3 text-[#7B1131]" />
                        <span>PDF</span>
                      </button>
                      {item.invoice.status !== 'paid' ? (
                        <button
                          type="button"
                          onClick={() => {
                            updateInvoice(item.clientId, item.invoice.id, {
                              status: 'paid',
                              paidAmount: item.invoice.totalAmount,
                              balanceDue: 0,
                              receiptNumber: `RCPT-${Date.now().toString().slice(-6)}`,
                            });
                            showToast(`Invoice ${item.invoice.invoiceNumber} marked as Paid!`);
                          }}
                          className="px-3 py-1.5 bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-[10px] rounded-lg shadow-xs transition-colors cursor-pointer"
                        >
                          Mark Paid
                        </button>
                      ) : (
                        <button
                          type="button"
                          onClick={() => {
                            updateInvoice(item.clientId, item.invoice.id, {
                              status: 'pending_milestone',
                              paidAmount: 0,
                              balanceDue: item.invoice.totalAmount,
                            });
                            showToast(`Invoice ${item.invoice.invoiceNumber} marked as Pending.`);
                          }}
                          className="px-3 py-1.5 bg-neutral-200 hover:bg-neutral-300 text-neutral-700 font-bold text-[10px] rounded-lg transition-colors cursor-pointer"
                        >
                          Mark Unpaid
                        </button>
                      )}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>

      {/* Comprehensive Issue Customer Invoice Modal (Matches Official Template) */}
      {isNewInvoiceOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-5 bg-black/60 backdrop-blur-xs animate-fadeIn">
          <div className="bg-white rounded-3xl max-w-3xl w-full max-h-[92vh] flex flex-col shadow-2xl border border-neutral-200 overflow-hidden">
            {/* Modal Header */}
            <div className="px-6 py-4 bg-[#FAF8F5] border-b border-neutral-200 flex items-center justify-between shrink-0">
              <div>
                <h3 className="font-heading font-bold text-lg text-[#7B1131]">
                  Issue Customer Invoice
                </h3>
                <p className="text-[11px] text-neutral-500">
                  Fill in customer details, packages/products, payment terms &amp; generate official SEYOL PDF invoice.
                </p>
              </div>
              <button
                type="button"
                onClick={() => setIsNewInvoiceOpen(false)}
                aria-label="Close invoice form"
                className="p-2 rounded-xl bg-white border border-neutral-200 text-neutral-600 hover:text-neutral-900 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <form
              id="issue-customer-invoice-form"
              onSubmit={handleCreateInvoice}
              className="flex-1 overflow-y-auto p-5 sm:p-6 space-y-6 text-xs"
            >
              {/* 1. Customer & Invoice Header Block */}
              <div className="bg-neutral-50/80 p-4 rounded-2xl border border-neutral-200 space-y-4">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-2 border-b border-neutral-200">
                  <span className="font-bold text-xs uppercase tracking-wider text-[#7B1131]">
                    1. Customer &amp; Invoice Details
                  </span>
                  <div className="w-full sm:w-64">
                    <CustomSelect
                      fullWidth
                      menuAlign="right"
                      value={selectedClientId}
                      onChange={handleSelectClientPreset}
                      options={[
                        { value: 'custom', label: 'New / Custom Customer' },
                        ...Object.values(allClientData).map((c) => ({
                          value: c.clientId,
                          label: `${c.clientName} (${c.location})`,
                        })),
                      ]}
                      triggerClassName="px-3 py-1.5 rounded-xl bg-white border-neutral-200 text-[11px]"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-[11px] font-bold text-neutral-700 mb-1">
                      Customer Name <span className="text-[#7B1131]">*</span>
                    </label>
                    <input
                      required
                      placeholder="e.g. Ms Alpha Baid"
                      value={custName}
                      onChange={(e) => setCustName(e.target.value)}
                      className="w-full px-3 py-2 rounded-xl bg-white border border-neutral-200 focus:border-[#7B1131] focus:outline-none"
                    />
                  </div>

                  <div>
                    <label className="block text-[11px] font-bold text-neutral-700 mb-1">
                      Phone Number
                    </label>
                    <input
                      placeholder="e.g. +65 91334656"
                      value={custPhone}
                      onChange={(e) => setCustPhone(e.target.value)}
                      className="w-full px-3 py-2 rounded-xl bg-white border border-neutral-200 focus:border-[#7B1131] focus:outline-none"
                    />
                  </div>

                  <div>
                    <label className="block text-[11px] font-bold text-neutral-700 mb-1">
                      Address Line 1
                    </label>
                    <input
                      placeholder="e.g. 9 Amber Road, Coastline Residence"
                      value={custAddress1}
                      onChange={(e) => setCustAddress1(e.target.value)}
                      className="w-full px-3 py-2 rounded-xl bg-white border border-neutral-200 focus:border-[#7B1131] focus:outline-none"
                    />
                  </div>

                  <div>
                    <label className="block text-[11px] font-bold text-neutral-700 mb-1">
                      Address Line 2 / Unit &amp; Postal Code
                    </label>
                    <input
                      placeholder="e.g. #16-06, Singapore 439854"
                      value={custAddress2}
                      onChange={(e) => setCustAddress2(e.target.value)}
                      className="w-full px-3 py-2 rounded-xl bg-white border border-neutral-200 focus:border-[#7B1131] focus:outline-none"
                    />
                  </div>

                  <div>
                    <label className="block text-[11px] font-bold text-neutral-700 mb-1">
                      Customer Email (Optional)
                    </label>
                    <input
                      type="email"
                      placeholder="customer@email.com"
                      value={custEmail}
                      onChange={(e) => setCustEmail(e.target.value)}
                      className="w-full px-3 py-2 rounded-xl bg-white border border-neutral-200 focus:border-[#7B1131] focus:outline-none"
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-2">
                    <div>
                      <label className="block text-[11px] font-bold text-neutral-700 mb-1">
                        Invoice No. <span className="text-[#7B1131]">*</span>
                      </label>
                      <input
                        required
                        value={invNumber}
                        onChange={(e) => setInvNumber(e.target.value)}
                        className="w-full px-3 py-2 rounded-xl bg-white border border-neutral-200 font-mono font-bold focus:border-[#7B1131] focus:outline-none"
                      />
                    </div>
                    <div>
                      <label className="block text-[11px] font-bold text-neutral-700 mb-1">
                        Currency
                      </label>
                      <CustomSelect
                        fullWidth
                        menuAlign="right"
                        value={invCurrency}
                        onChange={(val) => setInvCurrency(val as 'SGD' | 'INR')}
                        options={[
                          { value: 'SGD', label: 'SGD ($)' },
                          { value: 'INR', label: 'INR (₹)' },
                        ]}
                        triggerClassName="px-3 py-2 rounded-xl bg-white border-neutral-200 text-xs"
                      />
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  <div>
                    <label className="block text-[11px] font-bold text-neutral-700 mb-1">
                      Invoice Date
                    </label>
                    <input
                      type="date"
                      required
                      value={invDate}
                      onChange={(e) => setInvDate(e.target.value)}
                      className="w-full px-3 py-2 rounded-xl bg-white border border-neutral-200"
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] font-bold text-neutral-700 mb-1">
                      Due Date (To Be Paid On)
                    </label>
                    <input
                      type="date"
                      required
                      value={invDueDate}
                      onChange={(e) => setInvDueDate(e.target.value)}
                      className="w-full px-3 py-2 rounded-xl bg-white border border-neutral-200"
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] font-bold text-neutral-700 mb-1">
                      Service Start Date (Term #5)
                    </label>
                    <input
                      type="date"
                      value={serviceStartDate}
                      onChange={(e) => handleUpdateStartDate(e.target.value)}
                      className="w-full px-3 py-2 rounded-xl bg-white border border-neutral-200"
                    />
                  </div>
                </div>
              </div>

              {/* 2. Products / Services Line Items */}
              <div className="bg-neutral-50/80 p-4 rounded-2xl border border-neutral-200 space-y-3">
                <div className="flex items-center justify-between pb-2 border-b border-neutral-200">
                  <span className="font-bold text-xs uppercase tracking-wider text-[#7B1131]">
                    2. Service Packages / Product Line Items
                  </span>
                  <button
                    type="button"
                    onClick={handleAddLineItem}
                    className="px-3 py-1.5 rounded-lg bg-[#7B1131] hover:bg-[#5e0c24] text-white font-bold text-[11px] inline-flex items-center space-x-1 cursor-pointer transition-colors"
                  >
                    <Plus className="w-3.5 h-3.5" />
                    <span>Add Item</span>
                  </button>
                </div>

                <div className="space-y-2.5">
                  {lineItems.map((item, idx) => (
                    <div
                      key={item.id}
                      className="grid grid-cols-12 gap-2 items-end bg-white p-3 rounded-xl border border-neutral-200"
                    >
                      <div className="col-span-4 sm:col-span-2">
                        <label className="block text-[10px] font-bold text-neutral-600 mb-1">
                          SIMB / Code
                        </label>
                        <input
                          placeholder="SIMB1"
                          value={item.code}
                          onChange={(e) => handleUpdateLineItem(idx, { code: e.target.value })}
                          className="w-full px-2.5 py-1.5 rounded-lg bg-neutral-50 border border-neutral-200 font-mono"
                        />
                      </div>
                      <div className="col-span-8 sm:col-span-5">
                        <label className="block text-[10px] font-bold text-neutral-600 mb-1">
                          Description <span className="text-[#7B1131]">*</span>
                        </label>
                        <input
                          required
                          placeholder="e.g. Infant Massage & Bath Package - 50 Minutes"
                          value={item.description}
                          onChange={(e) => handleUpdateLineItem(idx, { description: e.target.value })}
                          className="w-full px-2.5 py-1.5 rounded-lg bg-neutral-50 border border-neutral-200"
                        />
                      </div>
                      <div className="col-span-4 sm:col-span-2">
                        <label className="block text-[10px] font-bold text-neutral-600 mb-1">
                          Sessions / Qty
                        </label>
                        <input
                          placeholder="10"
                          value={item.sessions}
                          onChange={(e) => handleUpdateLineItem(idx, { sessions: e.target.value })}
                          className="w-full px-2.5 py-1.5 rounded-lg bg-neutral-50 border border-neutral-200 text-center"
                        />
                      </div>
                      <div className="col-span-6 sm:col-span-2">
                        <label className="block text-[10px] font-bold text-neutral-600 mb-1">
                          Amount ({invCurrency === 'SGD' ? '$' : '₹'})
                        </label>
                        <input
                          type="number"
                          step="0.01"
                          required
                          value={item.totalAmount || ''}
                          onChange={(e) =>
                            handleUpdateLineItem(idx, { totalAmount: Number(e.target.value) || 0 })
                          }
                          placeholder="870"
                          className="w-full px-2.5 py-1.5 rounded-lg bg-neutral-50 border border-neutral-200 font-mono font-bold"
                        />
                      </div>
                      <div className="col-span-2 sm:col-span-1 flex justify-end pb-1">
                        <button
                          type="button"
                          disabled={lineItems.length <= 1}
                          onClick={() => handleRemoveLineItem(idx)}
                          aria-label="Remove line item"
                          className="p-1.5 rounded-lg text-red-500 hover:bg-red-50 disabled:opacity-30 cursor-pointer"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* 3. Payment Calculation & Status */}
              <div className="bg-neutral-50/80 p-4 rounded-2xl border border-neutral-200 space-y-4">
                <div className="pb-2 border-b border-neutral-200">
                  <span className="font-bold text-xs uppercase tracking-wider text-[#7B1131]">
                    3. Advance / Balance &amp; Payment Status
                  </span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  <div>
                    <label className="block text-[11px] font-bold text-neutral-700 mb-1">
                      Payment Structure
                    </label>
                    <CustomSelect
                      fullWidth
                      menuAlign="left"
                      value={paymentStructure}
                      onChange={(val) =>
                        handlePaymentStructureChange(val as 'advance_balance' | 'full_payment')
                      }
                      options={[
                        { value: 'advance_balance', label: 'Advance + Balance (Template)' },
                        { value: 'full_payment', label: 'Full Payment (100%)' },
                      ]}
                      triggerClassName="px-3 py-2 rounded-xl bg-white border-neutral-200 text-xs"
                    />
                  </div>

                  {paymentStructure === 'advance_balance' && (
                    <div>
                      <label className="block text-[11px] font-bold text-neutral-700 mb-1">
                        Advance Percentage (%)
                      </label>
                      <input
                        type="number"
                        min={0}
                        max={100}
                        value={advancePercentage}
                        onChange={(e) => {
                          const pct = Number(e.target.value) || 0;
                          setAdvancePercentage(pct);
                          setCallToActionText(`Please pay the ${pct}% Advance Payment`);
                        }}
                        className="w-full px-3 py-2 rounded-xl bg-white border border-neutral-200 font-bold"
                      />
                    </div>
                  )}

                  <div>
                    <label className="block text-[11px] font-bold text-neutral-700 mb-1">
                      Invoice Status
                    </label>
                    <CustomSelect
                      fullWidth
                      menuAlign="right"
                      value={invStatus}
                      onChange={(val) => setInvStatus(val as 'pending' | 'partial' | 'paid')}
                      options={[
                        { value: 'pending', label: 'Pending Payment' },
                        { value: 'partial', label: 'Advance Paid (Partial)' },
                        { value: 'paid', label: 'Paid in Full' },
                      ]}
                      triggerClassName="px-3 py-2 rounded-xl bg-white border-neutral-200 text-xs"
                    />
                  </div>
                </div>

                {/* Live Financial Summary Bar */}
                <div className="grid grid-cols-3 gap-3 bg-white p-3.5 rounded-xl border border-neutral-200 text-center">
                  <div>
                    <div className="text-[10px] font-bold uppercase text-neutral-400">Total Amount</div>
                    <div className="text-sm font-bold text-neutral-900 font-mono mt-0.5">
                      {formatInvoiceCurrency(computedTotal, invCurrency, false)}
                    </div>
                  </div>
                  <div>
                    <div className="text-[10px] font-bold uppercase text-[#B91C1C]">
                      {paymentStructure === 'full_payment' ? 'Paid Amount (100%)' : `${advancePercentage}% Advance`}
                    </div>
                    <div className="text-sm font-bold text-[#B91C1C] font-mono mt-0.5">
                      {formatInvoiceCurrency(computedAdvanceAmount, invCurrency, false)}
                    </div>
                  </div>
                  <div>
                    <div className="text-[10px] font-bold uppercase text-neutral-400">
                      {paymentStructure === 'full_payment'
                        ? 'Balance Due'
                        : `${Math.max(0, 100 - advancePercentage)}% Balance`}
                    </div>
                    <div className="text-sm font-bold text-neutral-800 font-mono mt-0.5">
                      {formatInvoiceCurrency(computedBalanceAmount, invCurrency, false)}
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-[11px] font-bold text-neutral-700 mb-1">
                      Call-to-Action Footer Note
                    </label>
                    <input
                      value={callToActionText}
                      onChange={(e) => setCallToActionText(e.target.value)}
                      className="w-full px-3 py-2 rounded-xl bg-white border border-neutral-200"
                    />
                  </div>
                  {paymentStructure === 'advance_balance' && (
                    <div>
                      <label className="block text-[11px] font-bold text-neutral-700 mb-1">
                        Balance Due Note
                      </label>
                      <input
                        value={balanceNote}
                        onChange={(e) => setBalanceNote(e.target.value)}
                        className="w-full px-3 py-2 rounded-xl bg-white border border-neutral-200"
                      />
                    </div>
                  )}
                </div>
              </div>

              {/* 4. Bank Details & Terms & Conditions (Pre-filled, Expandable) */}
              <div className="bg-neutral-50/80 p-4 rounded-2xl border border-neutral-200 space-y-3">
                <button
                  type="button"
                  onClick={() => setShowAdvancedSections((prev) => !prev)}
                  className="w-full flex items-center justify-between text-left font-bold text-xs uppercase tracking-wider text-[#7B1131] cursor-pointer"
                >
                  <span className="inline-flex items-center space-x-2">
                    <Building2 className="w-4 h-4" />
                    <span>4. Bank Payment Details &amp; Terms &amp; Conditions (Pre-filled from Template)</span>
                  </span>
                  <span className="text-[11px] font-semibold underline text-neutral-600">
                    {showAdvancedSections ? 'Hide Details' : 'Customize Details'}
                  </span>
                </button>

                {showAdvancedSections && (
                  <div className="pt-3 border-t border-neutral-200 space-y-4">
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                      <div>
                        <label className="block text-[10px] font-bold text-neutral-600 mb-1">Account Name</label>
                        <input
                          value={accountName}
                          onChange={(e) => setAccountName(e.target.value)}
                          className="w-full px-2.5 py-1.5 rounded-lg bg-white border border-neutral-200"
                        />
                      </div>
                      <div>
                        <label className="block text-[10px] font-bold text-neutral-600 mb-1">Account Number</label>
                        <input
                          value={accountNumber}
                          onChange={(e) => setAccountNumber(e.target.value)}
                          className="w-full px-2.5 py-1.5 rounded-lg bg-white border border-neutral-200 font-mono"
                        />
                      </div>
                      <div>
                        <label className="block text-[10px] font-bold text-neutral-600 mb-1">Account Type</label>
                        <input
                          value={accountType}
                          onChange={(e) => setAccountType(e.target.value)}
                          className="w-full px-2.5 py-1.5 rounded-lg bg-white border border-neutral-200"
                        />
                      </div>
                      <div className="sm:col-span-2">
                        <label className="block text-[10px] font-bold text-neutral-600 mb-1">Bank Name</label>
                        <input
                          value={bankName}
                          onChange={(e) => setBankName(e.target.value)}
                          className="w-full px-2.5 py-1.5 rounded-lg bg-white border border-neutral-200"
                        />
                      </div>
                      <div>
                        <label className="block text-[10px] font-bold text-neutral-600 mb-1">UEN (PayNow)</label>
                        <input
                          value={uenPayNow}
                          onChange={(e) => setUenPayNow(e.target.value)}
                          className="w-full px-2.5 py-1.5 rounded-lg bg-white border border-neutral-200"
                        />
                      </div>
                    </div>

                    <div className="space-y-2">
                      <div className="flex items-center justify-between">
                        <span className="text-[11px] font-bold text-neutral-700 inline-flex items-center space-x-1">
                          <ScrollText className="w-3.5 h-3.5 text-[#7B1131]" />
                          <span>Terms &amp; Conditions Clauses</span>
                        </span>
                        <button
                          type="button"
                          onClick={() => setTermsList((prev) => [...prev, ''])}
                          className="text-[11px] font-bold text-[#7B1131] hover:underline cursor-pointer"
                        >
                          + Add Clause
                        </button>
                      </div>
                      {termsList.map((clause, tIdx) => (
                        <div key={tIdx} className="flex items-start gap-2">
                          <span className="font-bold text-neutral-500 pt-1.5 w-4">{tIdx + 1}.</span>
                          <textarea
                            rows={2}
                            value={clause}
                            onChange={(e) => {
                              const next = [...termsList];
                              next[tIdx] = e.target.value;
                              setTermsList(next);
                            }}
                            className="flex-1 px-2.5 py-1.5 rounded-lg bg-white border border-neutral-200 text-xs"
                          />
                          {termsList.length > 1 && (
                            <button
                              type="button"
                              onClick={() => setTermsList((prev) => prev.filter((_, i) => i !== tIdx))}
                              className="p-1.5 text-red-500 hover:bg-red-50 rounded-lg cursor-pointer"
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                            </button>
                          )}
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </form>

            {/* Footer */}
            <div className="px-6 py-4 bg-white border-t border-neutral-200 flex items-center justify-end space-x-3 shrink-0">
              <button
                type="button"
                onClick={() => setIsNewInvoiceOpen(false)}
                className="px-4 py-2.5 rounded-xl bg-neutral-100 hover:bg-neutral-200 text-neutral-700 font-bold text-xs cursor-pointer transition-colors"
              >
                Cancel
              </button>
              <button
                type="submit"
                form="issue-customer-invoice-form"
                className="px-6 py-2.5 rounded-xl bg-[#7B1131] hover:bg-[#5e0c24] text-white font-bold text-xs shadow-md cursor-pointer transition-colors inline-flex items-center space-x-2"
              >
                <Receipt className="w-4 h-4" />
                <span>Issue Invoice</span>
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Official SEYOL Invoice Preview & PDF Download Modal */}
      <SeyolInvoiceModal
        invoice={previewInvoice}
        onClose={() => setPreviewInvoice(null)}
      />
    </div>
  );
};
