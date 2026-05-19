"use client";
import { useState, useEffect } from "react";
import { useSearchParams } from "next/navigation";
import api from "@/lib/axios";
import { formatPrice, formatDate, getStatusColor, getStatusLabel } from "@/lib/utils";
import Button from "@/components/ui/Button";
import toast from "react-hot-toast";
import Link from "next/link";
import { CheckCircle, Phone, Package, Clock } from "lucide-react";

interface Order {
  id: string; orderNumber: string; status: string;
  subtotal: string; shippingCost: string; taxAmount: string;
  discountAmount: string; totalAmount: string; currency: string;
  shippingRecipientName: string; shippingPhone: string;
  shippingAddress: string; shippingCity: string; shippingCounty: string;
  shippingMethodName: string; paidAt: string | null;
  couponCode: string | null; notes: string | null;
  items: any[]; statusHistory: any[]; createdAt: string;
}

export default function OrderDetailPage({ params }: { params: { id: string } }) {
  const searchParams = useSearchParams();
  const isNew = searchParams.get("new") === "true";
  const [order, setOrder] = useState<Order | null>(null);
  const [loading, setLoading] = useState(true);
  const [paying, setPaying] = useState(false);
  const [phone, setPhone] = useState("");

  useEffect(() => {
    api.get(`/api/orders/${params.id}/`)
      .then((res) => setOrder(res.data))
      .catch(() => toast.error("Could not load order."))
      .finally(() => setLoading(false));
  }, [params.id]);

  const initiatePayment = async () => {
    if (!phone) { toast.error("Enter your M-Pesa phone number"); return; }
    setPaying(true);
    try {
      await api.post("/api/payments/mpesa/stk-push/", {
        orderId: params.id, phoneNumber: phone,
      });
      toast.success("M-Pesa prompt sent! Check your phone and enter your PIN.");
    } catch (err: any) {
      toast.error(err.response?.data?.detail ?? "Payment initiation failed.");
    } finally {
      setPaying(false);
    }
  };

  if (loading) return (
    <div className="max-w-3xl mx-auto px-4 py-12 animate-pulse space-y-4">
      <div className="h-8 bg-gray-100 rounded w-1/3" />
      <div className="h-32 bg-gray-100 rounded-2xl" />
      <div className="h-48 bg-gray-100 rounded-2xl" />
    </div>
  );

  if (!order) return (
    <div className="max-w-md mx-auto px-4 py-16 text-center">
      <p className="text-gray-500">Order not found.</p>
      <Link href="/orders" className="inline-flex items-center justify-center mt-4 border border-brand-primary text-brand-primary font-medium rounded-lg px-4 py-2.5 text-sm hover:bg-brand-light transition-all">
        My Orders
      </Link>
    </div>
  );

  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 py-8">
      {/* Success banner */}
      {isNew && (
        <div className="bg-green-50 border border-green-200 rounded-2xl p-5 mb-6 flex items-start gap-3">
          <CheckCircle size={20} className="text-green-600 flex-shrink-0 mt-0.5" />
          <div>
            <p className="text-sm font-semibold text-green-800">Order placed successfully!</p>
            <p className="text-sm text-green-600 mt-0.5">Complete payment below to confirm your order.</p>
          </div>
        </div>
      )}

      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-6">
        <div>
          <h1 className="text-xl font-semibold text-brand-dark">{order.orderNumber}</h1>
          <p className="text-sm text-gray-400 mt-0.5">Placed {formatDate(order.createdAt)}</p>
        </div>
        <span className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold ${getStatusColor(order.status)}`}>
          {getStatusLabel(order.status)}
        </span>
      </div>

      {/* M-Pesa payment */}
      {order.status === "pending_payment" && (
        <div className="bg-brand-light border border-brand-primary/20 rounded-2xl p-6 mb-6">
          <div className="flex items-center gap-2 mb-4">
            <Phone size={18} className="text-brand-primary" />
            <h2 className="font-medium text-brand-dark">Pay with M-Pesa</h2>
          </div>
          <p className="text-sm text-gray-500 mb-4">
            Enter your Safaricom M-Pesa number. You will receive a PIN prompt on your phone.
          </p>
          <div className="flex gap-3">
            <input
              type="tel"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              placeholder="e.g. 254712345678"
              className="flex-1 rounded-lg border border-gray-200 px-3.5 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-brand-primary/20 focus:border-brand-primary"
            />
            <Button variant="accent" loading={paying} onClick={initiatePayment}>
              Pay {formatPrice(order.totalAmount)}
            </Button>
          </div>
          <p className="text-xs text-gray-400 mt-3">
            Amount: <strong>{formatPrice(order.totalAmount)}</strong> · Ref: {order.orderNumber}
          </p>
        </div>
      )}

      {/* Order items */}
      <div className="bg-white rounded-2xl border border-gray-100 p-6 mb-4">
        <h2 className="font-medium text-brand-dark mb-4 flex items-center gap-2">
          <Package size={16} /> Order Items
        </h2>
        <div className="space-y-4">
          {order.items.map((item) => (
            <div key={item.id} className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-xl bg-brand-light flex-shrink-0" />
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium text-brand-dark">{item.productName}</p>
                {item.variantName && <p className="text-xs text-gray-400">{item.variantName}</p>}
                <p className="text-xs text-gray-400">Qty: {item.quantity} × {formatPrice(item.unitPrice)}</p>
              </div>
              <span className="text-sm font-semibold text-brand-primary">{formatPrice(item.totalPrice)}</span>
            </div>
          ))}
        </div>

        {/* Totals */}
        <div className="border-t border-gray-100 mt-4 pt-4 space-y-2">
          {[
            ["Subtotal", order.subtotal],
            ["Shipping", order.shippingCost],
            ["Tax (VAT 16%)", order.taxAmount],
            ...(parseFloat(order.discountAmount) > 0
              ? [[`Discount${order.couponCode ? ` (${order.couponCode})` : ""}`, `-${order.discountAmount}`]]
              : []),
          ].map(([label, val]) => (
            <div key={label} className="flex justify-between text-sm">
              <span className="text-gray-400">{label}</span>
              <span className="font-medium text-brand-dark">{formatPrice(val)}</span>
            </div>
          ))}
          <div className="flex justify-between text-base font-semibold border-t border-gray-100 pt-2 mt-2">
            <span className="text-brand-dark">Total</span>
            <span className="text-brand-primary">{formatPrice(order.totalAmount)}</span>
          </div>
        </div>
      </div>

      {/* Shipping info */}
      {order.shippingAddress && (
        <div className="bg-white rounded-2xl border border-gray-100 p-6 mb-4">
          <h2 className="font-medium text-brand-dark mb-3">Delivery Address</h2>
          <div className="text-sm text-gray-600 space-y-1">
            <p className="font-medium text-brand-dark">{order.shippingRecipientName}</p>
            <p>{order.shippingAddress}</p>
            <p>{order.shippingCity}, {order.shippingCounty}</p>
            <p>{order.shippingPhone}</p>
          </div>
          <p className="text-xs text-gray-400 mt-3">Via: {order.shippingMethodName}</p>
        </div>
      )}

      {/* Status history */}
      {order.statusHistory.length > 0 && (
        <div className="bg-white rounded-2xl border border-gray-100 p-6">
          <h2 className="font-medium text-brand-dark mb-4 flex items-center gap-2">
            <Clock size={16} /> Order Timeline
          </h2>
          <div className="space-y-4">
            {order.statusHistory.map((h: any, i: number) => (
              <div key={h.id} className="flex gap-3">
                <div className="flex flex-col items-center">
                  <div className={`w-2.5 h-2.5 rounded-full mt-1 flex-shrink-0 ${i === 0 ? "bg-brand-primary" : "bg-gray-300"}`} />
                  {i < order.statusHistory.length - 1 && (
                    <div className="w-px flex-1 bg-gray-200 mt-1" />
                  )}
                </div>
                <div className="pb-4">
                  <p className="text-sm font-medium text-brand-dark">
                    {h.toStatus ? getStatusLabel(h.toStatus) : "Order Created"}
                  </p>
                  {h.notes && <p className="text-xs text-gray-400">{h.notes}</p>}
                  <p className="text-xs text-gray-300 mt-0.5">{formatDate(h.createdAt)}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      <div className="flex justify-center mt-6">
        <Link href="/orders" className="text-sm text-brand-primary hover:text-brand-hover font-medium transition-colors">
          ← Back to my orders
        </Link>
      </div>
    </div>
  );
}
