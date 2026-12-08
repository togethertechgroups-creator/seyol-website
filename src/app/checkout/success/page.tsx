'use client';

import React, { useEffect, useState, Suspense } from 'react';
import { useSearchParams, useRouter } from 'next/navigation';
import Link from 'next/link';
import {
  CheckCircle2,
  AlertCircle,
  Loader2,
  ArrowRight,
  ShieldCheck,
  MessageCircle,
  Download,
  FileText,
} from 'lucide-react';
import { useAdminData } from '@/context/AdminDataContext';
import { useCart } from '@/context/CartContext';
import { ProductOrder, SeyolInvoice } from '@/types';
import { buildSeyolInvoiceFromOrder } from '@/lib/invoiceUtils';
import { downloadSeyolInvoicePdf } from '@/lib/invoicePdf';
import { SeyolInvoiceModal } from '@/components/invoice/SeyolInvoiceModal';

function SuccessContent() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const sessionId = searchParams.get('session_id');

  const { orders, generatedInvoices, addOrder, addGeneratedInvoice, isHydrated } = useAdminData();
  const { clearCart } = useCart();

  const [isLoading, setIsLoading] = useState(true);
  const [isVerified, setIsVerified] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [invoiceRecord, setInvoiceRecord] = useState<SeyolInvoice | null>(null);
  const [isPreviewOpen, setIsPreviewOpen] = useState(false);
  const [orderDetails, setOrderDetails] = useState<{
    orderNumber: string;
    amount: number;
    currency: string;
    customerName: string;
    customerPhone: string;
    orderType: 'product' | 'service';
    title: string;
  } | null>(null);

  useEffect(() => {
    if (!sessionId) {
      setErrorMsg('No checkout session found. Please complete checkout to place an order.');
      setIsLoading(false);
      return;
    }
    if (!isHydrated) return;

    let isCancelled = false;

    fetch(`/api/stripe/verify-session?sessionId=${encodeURIComponent(sessionId)}`)
      .then((res) => res.json())
      .then((data) => {
        if (isCancelled) return;

        if (data.error || !data.isPaid) {
          setErrorMsg(data.error || 'Payment has not been completed or was interrupted.');
          setIsLoading(false);
          return;
        }

        const meta = data.metadata || {};
        const orderType = (meta.orderType || 'product') as 'product' | 'service';
        const customerName = meta.customerName || data.customerName || 'Valued Customer';
        const customerPhone = meta.customerPhone || data.customerPhone || '';
        const customerEmail = meta.customerEmail || data.customerEmail || 'client@seyolcare.com';
        const amount = data.amountTotal || 0;
        const currency = (data.currency || 'inr').toUpperCase();
        const title = meta.title || (orderType === 'service' ? 'Sacred Service Booking' : 'Product Order');
        const paymentPlan = (meta.paymentPlan === 'deposit' ? 'deposit' : 'full') as 'full' | 'deposit';
        const fullPackageAmount = meta.fullPackageAmount ? Number(meta.fullPackageAmount) : amount;
        const parsedSubtotal = meta.subtotal ? Number(meta.subtotal) : amount;
        const parsedDiscount = meta.discount ? Number(meta.discount) : 0;

        // Check if this payment intent was already recorded to avoid duplicates
        const existingOrder = orders.find(
          (o) =>
            (data.paymentIntentId && o.stripePaymentIntentId === data.paymentIntentId) ||
            o.stripePaymentIntentId === sessionId
        );

        let orderForInvoice: ProductOrder;
        let finalOrderNumber = existingOrder?.orderNumber || `SEY-${Date.now().toString().slice(-6)}`;

        if (!existingOrder) {
          let items: any[] = [];
          if (meta.itemsJson) {
            try {
              items = JSON.parse(meta.itemsJson);
            } catch (e) {}
          }
          if (items.length === 0 && Array.isArray(data.lineItems) && data.lineItems.length > 0) {
            items = data.lineItems.map((li: any, idx: number) => ({
              productId: `stripe-li-${idx + 1}`,
              title: li.title || title,
              volumeOrType: orderType === 'service' ? 'Care Service' : 'SEYOL Product',
              price: li.quantity > 0 ? li.amountTotal / li.quantity : li.amountTotal,
              quantity: li.quantity || 1,
              image: '',
            }));
          }
          if (items.length === 0) {
            items = [
              {
                productId: `item-${Date.now()}`,
                title: title,
                volumeOrType: orderType === 'service' ? 'In-Home Care Service' : 'Organic Mother & Baby Care',
                price: amount,
                quantity: 1,
                image: 'https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?auto=format&fit=crop&q=80&w=600',
              },
            ];
          }

          let serviceDetails: any = undefined;
          if (meta.serviceDetailsJson) {
            try {
              serviceDetails = JSON.parse(meta.serviceDetailsJson);
            } catch (e) {}
          }

          const newOrder: ProductOrder = {
            id: `ord-${Date.now()}`,
            orderNumber: finalOrderNumber,
            createdAt: new Date().toISOString(),
            customerName,
            customerPhone,
            customerEmail,
            shippingAddress: {
              street:
                meta.shippingStreet ||
                data.customerAddress?.line1 ||
                'Official SEYOL Address',
              city:
                meta.shippingCity ||
                data.customerAddress?.city ||
                (currency === 'SGD' ? 'Singapore' : 'Chennai'),
              state:
                meta.shippingState ||
                data.customerAddress?.state ||
                (currency === 'SGD' ? 'Singapore' : 'Tamil Nadu'),
              pincode:
                meta.shippingPincode ||
                data.customerAddress?.postal_code ||
                (currency === 'SGD' ? '238801' : '600020'),
            },
            items,
            subtotal: parsedSubtotal,
            discount: parsedDiscount,
            shippingFee: 0,
            totalAmount: amount,
            paymentMethod: 'stripe',
            paymentStatus: 'paid',
            orderStatus: 'confirmed',
            orderType,
            currency,
            stripePaymentIntentId: data.paymentIntentId || sessionId,
            notes: meta.notes || `Live Stripe Verified Payment: ${title}`,
            serviceDetails,
            timeline: [
              {
                status: 'confirmed',
                timestamp: new Date().toISOString(),
                note: `Order Confirmed! Real Stripe Payment of ${currency} ${amount} Verified (Stripe ID: ${
                  data.paymentIntentId || sessionId
                })`,
                actor: 'Stripe Live Gateway',
              },
            ],
          };

          addOrder(newOrder);
          clearCart();
          orderForInvoice = newOrder;
        } else {
          orderForInvoice = existingOrder;
        }

        // Automatically generate (or retrieve existing) SEYOL Invoice
        const existingInvoice = generatedInvoices.find(
          (inv) =>
            (orderForInvoice.stripePaymentIntentId &&
              inv.stripePaymentIntentId === orderForInvoice.stripePaymentIntentId) ||
            inv.orderNumber === orderForInvoice.orderNumber
        );

        const resolvedInvoice =
          existingInvoice ||
          buildSeyolInvoiceFromOrder(orderForInvoice, {
            paymentPlan,
            fullPackageAmount,
            serviceStartDate: orderForInvoice.serviceDetails?.bookingDate,
          });

        if (!existingInvoice) {
          addGeneratedInvoice(resolvedInvoice);
        }

        setInvoiceRecord(resolvedInvoice);
        setOrderDetails({
          orderNumber: finalOrderNumber,
          amount,
          currency,
          customerName,
          customerPhone,
          orderType,
          title,
        });
        setIsVerified(true);
      })
      .catch((err) => {
        if (isCancelled) return;
        setErrorMsg(err.message || 'Verification failed. Please contact care team.');
      })
      .finally(() => {
        if (!isCancelled) setIsLoading(false);
      });

    return () => {
      isCancelled = true;
    };
  }, [sessionId, isHydrated]);

  if (isLoading) {
    return (
      <div className="min-h-[70vh] flex flex-col items-center justify-center p-6 text-center">
        <div className="w-16 h-16 rounded-full bg-[#FAF6F0] flex items-center justify-center mb-4 border border-[#E8DCC4]">
          <Loader2 className="w-8 h-8 animate-spin text-[#7B1131]" />
        </div>
        <h2 className="font-heading font-bold text-2xl text-[#3a1d1d] mb-2">
          Verifying Payment with Stripe...
        </h2>
        <p className="text-sm text-neutral-600 max-w-md">
          Please wait while we confirm your transaction securely with your bank. Do not close this window.
        </p>
      </div>
    );
  }

  if (errorMsg || !isVerified) {
    return (
      <div className="min-h-[70vh] flex flex-col items-center justify-center p-6 text-center">
        <div className="w-16 h-16 rounded-full bg-red-50 flex items-center justify-center mb-4 border border-red-200">
          <AlertCircle className="w-8 h-8 text-red-600" />
        </div>
        <h2 className="font-heading font-bold text-2xl text-[#3a1d1d] mb-2">
          Payment Not Verified
        </h2>
        <p className="text-sm text-neutral-600 max-w-md mb-6">
          {errorMsg || 'No completed payment was received. If money was debited, it will be refunded or contact us.'}
        </p>
        <Link
          href="/shop"
          className="px-6 py-3 rounded-xl bg-[#7B1131] hover:bg-[#5e0c24] text-white font-bold text-xs tracking-wider uppercase transition-colors"
        >
          Return to Store
        </Link>
      </div>
    );
  }

  const currencySymbol = orderDetails?.currency === 'SGD' ? 'SGD $' : '₹';
  const whatsappMsg = encodeURIComponent(
    `Hello SEYOL Team, I have completed payment for Order #${orderDetails?.orderNumber} (${orderDetails?.title}) of ${currencySymbol}${orderDetails?.amount}. Please confirm my booking!`
  );

  return (
    <div className="min-h-[80vh] bg-gradient-to-b from-[#FAF6F0] to-white py-16 px-4">
      <div className="max-w-xl mx-auto bg-white rounded-3xl p-8 border border-[#E8DCC4] shadow-warm-lg text-center space-y-6">
        {/* Animated Green Badge */}
        <div className="w-20 h-20 rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center mx-auto border-4 border-emerald-50 shadow-inner animate-bounce">
          <CheckCircle2 className="w-10 h-10" />
        </div>

        <div>
          <span className="text-[11px] font-bold uppercase tracking-wider text-emerald-800 bg-emerald-50 px-3 py-1 rounded-full border border-emerald-200 inline-block mb-3">
            ✓ Live Payment Succeeded
          </span>
          <h1 className="font-heading font-bold text-3xl text-[#3a1d1d] mb-2">
            Payment &amp; Order Confirmed!
          </h1>
          <p className="text-sm text-[#6d534a]">
            Thank you, <strong className="text-[#3a1d1d]">{orderDetails?.customerName}</strong>. Your payment was verified by Stripe and your care request is now registered in our system.
          </p>
        </div>

        {/* Order Details Card */}
        <div className="bg-[#FAF6F0] rounded-2xl p-5 border border-[#E8DCC4] text-left space-y-3">
          <div className="flex items-center justify-between text-xs border-b border-[#E8DCC4]/60 pb-2.5">
            <span className="text-[#8B6B4D] font-medium">Order / Booking Ref:</span>
            <span className="font-mono font-bold text-[#3a1d1d]">#{orderDetails?.orderNumber}</span>
          </div>

          <div className="flex items-center justify-between text-xs border-b border-[#E8DCC4]/60 pb-2.5">
            <span className="text-[#8B6B4D] font-medium">Item / Service:</span>
            <span className="font-semibold text-[#3a1d1d]">{orderDetails?.title}</span>
          </div>

          <div className="flex items-center justify-between text-xs border-b border-[#E8DCC4]/60 pb-2.5">
            <span className="text-[#8B6B4D] font-medium">Amount Paid (Verified):</span>
            <span className="font-heading font-extrabold text-lg text-emerald-800">
              {currencySymbol}{orderDetails?.amount.toLocaleString()}
            </span>
          </div>

          <div className="flex items-center justify-between text-xs border-b border-[#E8DCC4]/60 pb-2.5">
            <span className="text-[#8B6B4D] font-medium">Gateway Status:</span>
            <span className="font-bold text-emerald-800 flex items-center space-x-1">
              <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />
              <span>Paid (Stripe Live)</span>
            </span>
          </div>

          {invoiceRecord && (
            <div className="flex items-center justify-between text-xs pt-0.5">
              <span className="text-[#8B6B4D] font-medium">Official Invoice:</span>
              <span className="font-mono font-bold text-[#7B1131]">
                #{invoiceRecord.invoiceNumber}
              </span>
            </div>
          )}
        </div>

        {/* Auto-Generated Invoice Actions */}
        {invoiceRecord && (
          <div className="grid grid-cols-2 gap-3">
            <button
              type="button"
              onClick={() => setIsPreviewOpen(true)}
              className="py-3 px-4 rounded-2xl border border-[#7B1131]/30 bg-[#FAF6F0] hover:bg-[#7B1131]/5 text-[#7B1131] font-bold text-xs transition-all flex items-center justify-center space-x-2 cursor-pointer"
            >
              <FileText className="w-4 h-4" />
              <span>View Invoice</span>
            </button>
            <button
              type="button"
              onClick={() => downloadSeyolInvoicePdf(invoiceRecord)}
              className="py-3 px-4 rounded-2xl bg-[#7B1131] hover:bg-[#5e0c24] text-white font-bold text-xs shadow-warm-sm transition-all flex items-center justify-center space-x-2 cursor-pointer"
            >
              <Download className="w-4 h-4" />
              <span>Download PDF Invoice</span>
            </button>
          </div>
        )}

        {/* Action Buttons */}
        <div className="space-y-3 pt-2">
          <a
            href={`https://wa.me/919840793262?text=${whatsappMsg}`}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full py-4 px-6 rounded-2xl bg-[#25D366] hover:bg-[#1ebd59] text-white font-bold text-sm tracking-wide shadow-warm-md hover:scale-[1.01] transition-all flex items-center justify-center space-x-2"
          >
            <MessageCircle className="w-5 h-5" />
            <span>Instant Coordination on WhatsApp</span>
          </a>

          <div className="grid grid-cols-2 gap-3 pt-1">
            <Link
              href="/portal"
              className="py-3 px-4 rounded-xl border border-[#D5C2A5] text-[#3a1d1d] hover:bg-[#FAF6F0] font-bold text-xs transition-colors flex items-center justify-center space-x-1"
            >
              <span>View Portal</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>

            <Link
              href="/"
              className="py-3 px-4 rounded-xl bg-[#7B1131] hover:bg-[#5e0c24] text-white font-bold text-xs transition-colors flex items-center justify-center space-x-1"
            >
              <span>Back to Home</span>
            </Link>
          </div>
        </div>

        <div className="text-[11px] text-neutral-400 pt-2 flex items-center justify-center space-x-2">
          <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />
          <span>Payment secured by Stripe Live Gateway &amp; RBI Compliant Standards</span>
        </div>
      </div>

      {isPreviewOpen && (
        <SeyolInvoiceModal
          invoice={invoiceRecord}
          onClose={() => setIsPreviewOpen(false)}
          title="Your Official SEYOL Invoice"
        />
      )}
    </div>
  );
}

export default function CheckoutSuccessPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-[70vh] flex items-center justify-center">
          <Loader2 className="w-8 h-8 animate-spin text-[#7B1131]" />
        </div>
      }
    >
      <SuccessContent />
    </Suspense>
  );
}
