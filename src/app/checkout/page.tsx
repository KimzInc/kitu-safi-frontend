"use client";
import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { useCartStore } from "@/store/cart.store";
import { useAuthStore } from "@/store/auth.store";
import { useCart } from "@/hooks/useCart";
import api from "@/lib/axios";
import { formatPrice } from "@/lib/utils";
import Input from "@/components/ui/Input";
import Button from "@/components/ui/Button";
import toast from "react-hot-toast";
import { ShieldCheck } from "lucide-react";
import Link from "next/link";

interface ShippingMethod {
  id: string;
  name: string;
  flatRate: string;
  estimatedDaysMin: number;
  estimatedDaysMax: number;
  isDigitalOnly: boolean;
}

export default function CheckoutPage() {
  const router = useRouter();
  const { isAuthenticated } = useAuthStore();
  const { cart } = useCartStore();
  const [shippingMethods, setShippingMethods] = useState<ShippingMethod[]>([]);
  const [loading, setLoading] = useState(false);
  const [form, setForm] = useState({
    shippingMethodId: "",
    shippingRecipientName: "",
    shippingPhone: "",
    shippingAddress: "",
    shippingCity: "Nairobi",
    shippingCounty: "Nairobi",
    couponCode: "",
    notes: "",
  });
  const [errors, setErrors] = useState<Record<string, string>>({});

  useEffect(() => {
    if (!isAuthenticated) { router.push("/login"); return; }
    api.get("/api/orders/shipping-methods/").then((res) => {
      const methods = res.data.results ?? res.data;
      setShippingMethods(methods);
      if (methods.length) setForm((f) => ({ ...f, shippingMethodId: methods[0].id }));
    });
  }, [isAuthenticated]);

  const handle = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) =>
    setForm((f) => ({ ...f, [e.target.name]: e.target.value }));

  const selectedMethod = shippingMethods.find((m) => m.id === form.shippingMethodId);
  const isDigitalOnly = cart?.items?.every((i: any) => i.isDigital);

  const validate = () => {
    const errs: Record<string, string> = {};
    if (!form.shippingMethodId) errs.shippingMethodId = "Select a shipping method";
    if (!isDigitalOnly) {
      if (!form.shippingRecipientName) errs.shippingRecipientName = "Recipient name required";
      if (!form.shippingPhone) errs.shippingPhone = "Phone required";
      if (!form.shippingAddress) errs.shippingAddress = "Address required";
      if (!form.shippingCity) errs.shippingCity = "City required";
      if (!form.shippingCounty) errs.shippingCounty = "County required";
    }
    setErrors(errs);
    return !Object.keys(errs).length;
  };

  const submit = async () => {
    if (!validate()) return;
    setLoading(true);
    try {
      const payload: Record<string, string> = {
        shippingMethodId: form.shippingMethodId,
        shippingCity: form.shippingCity,
        shippingCounty: form.shippingCounty,
      };
      if (!isDigitalOnly) {
        payload.shippingRecipientName = form.shippingRecipientName;
        payload.shippingPhone = form.shippingPhone;
        payload.shippingAddress = form.shippingAddress;
      }
      if (form.couponCode) payload.couponCode = form.couponCode;
      if (form.notes) payload.notes = form.notes;

      const res = await api.post("/api/orders/checkout/", payload);
      toast.success("Order placed! Complete payment via M-Pesa.");
      router.push(`/orders/${res.data.id}?new=true`);
    } catch (err: any) {
      const data = err.response?.data;
      if (typeof data === "object" && data !== null) {
        const fieldErrors: Record<string, string> = {};
        Object.entries(data).forEach(([k, v]) => {
          fieldErrors[k] = Array.isArray(v) ? v[0] : String(v);
        });
        setErrors(fieldErrors);
        toast.error("Please fix the errors below.");
      } else {
        toast.error("Checkout failed. Please try again.");
      }
    } finally {
      setLoading(false);
    }
  };

  if (!cart?.items?.length) return (
    <div className="max-w-md mx-auto px-4 py-16 text-center">
      <div className="text-5xl mb-4">🛒</div>
      <h2 className="text-lg font-semibold text-brand-dark mb-2">Your cart is empty</h2>
      <p className="text-sm text-gray-400 mb-6">Add some products before checking out.</p>
      <Link href="/products" className="inline-flex items-center justify-center bg-brand-primary text-white font-medium rounded-lg px-6 py-3 text-base hover:bg-brand-hover transition-all">
        Browse Products
      </Link>
    </div>
  );

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <h1 className="text-2xl font-semibold text-brand-dark mb-8">Checkout</h1>
      <div className="grid grid-cols-1 lg:grid-cols-5 gap-8">
        {/* Form */}
        <div className="lg:col-span-3 space-y-6">
          {/* Shipping method */}
          <div className="bg-white rounded-2xl border border-gray-100 p-6">
            <h2 className="font-medium text-brand-dark mb-4">Delivery Method</h2>
            <div className="space-y-3">
              {shippingMethods.map((m) => (
                <label
                  key={m.id}
                  className={`flex items-center gap-3 p-3 rounded-xl border-2 cursor-pointer transition-all ${form.shippingMethodId === m.id ? "border-brand-primary bg-brand-light" : "border-gray-100 hover:border-brand-primary/30"}`}
                >
                  <input type="radio" name="shippingMethodId" value={m.id}
                    checked={form.shippingMethodId === m.id} onChange={handle} className="sr-only" />
                  <div className={`w-4 h-4 rounded-full border-2 flex items-center justify-center flex-shrink-0 ${form.shippingMethodId === m.id ? "border-brand-primary" : "border-gray-300"}`}>
                    {form.shippingMethodId === m.id && <div className="w-2 h-2 rounded-full bg-brand-primary" />}
                  </div>
                  <div className="flex-1">
                    <p className="text-sm font-medium text-brand-dark">{m.name}</p>
                    <p className="text-xs text-gray-400">{m.estimatedDaysMin}–{m.estimatedDaysMax} business days</p>
                  </div>
                  <span className="text-sm font-semibold text-brand-primary">
                    {parseFloat(m.flatRate) === 0 ? "Free" : formatPrice(m.flatRate)}
                  </span>
                </label>
              ))}
            </div>
            {errors.shippingMethodId && <p className="text-xs text-red-600 mt-2">{errors.shippingMethodId}</p>}
          </div>

          {/* Shipping address */}
          {!isDigitalOnly && (
            <div className="bg-white rounded-2xl border border-gray-100 p-6 space-y-4">
              <h2 className="font-medium text-brand-dark">Delivery Address</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <Input label="Recipient Name" name="shippingRecipientName"
                  placeholder="Full name" value={form.shippingRecipientName}
                  onChange={handle} error={errors.shippingRecipientName} />
                <Input label="Phone" name="shippingPhone"
                  type="tel" placeholder="07XX XXX XXX"
                  value={form.shippingPhone} onChange={handle} error={errors.shippingPhone} />
              </div>
              <Input label="Address" name="shippingAddress"
                placeholder="Street, building, apartment"
                value={form.shippingAddress} onChange={handle} error={errors.shippingAddress} />
              <div className="grid grid-cols-2 gap-4">
                <Input label="City" name="shippingCity"
                  value={form.shippingCity} onChange={handle} error={errors.shippingCity} />
                <Input label="County" name="shippingCounty"
                  value={form.shippingCounty} onChange={handle} error={errors.shippingCounty} />
              </div>
            </div>
          )}

          {/* Optional */}
          <div className="bg-white rounded-2xl border border-gray-100 p-6 space-y-4">
            <h2 className="font-medium text-brand-dark">Optional</h2>
            <Input label="Coupon Code" name="couponCode"
              placeholder="Enter coupon code"
              value={form.couponCode} onChange={handle} error={errors.couponCode} />
            <div className="flex flex-col gap-1.5">
              <label className="text-sm font-medium text-brand-dark">Order Notes</label>
              <textarea name="notes" value={form.notes} onChange={handle}
                placeholder="Any special instructions..."
                rows={3}
                className="w-full rounded-lg border border-gray-200 px-3.5 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-brand-primary/20 focus:border-brand-primary resize-none" />
            </div>
          </div>
        </div>

        {/* Order summary */}
        <div className="lg:col-span-2">
          <div className="bg-white rounded-2xl border border-gray-100 p-6 sticky top-24">
            <h2 className="font-medium text-brand-dark mb-4">Order Summary</h2>
            <div className="space-y-3 mb-4 max-h-48 overflow-y-auto">
              {cart.items.map((item: any) => (
                <div key={item.id} className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-lg bg-brand-light flex-shrink-0" />
                  <div className="flex-1 min-w-0">
                    <p className="text-xs font-medium text-brand-dark truncate">{item.productName}</p>
                    <p className="text-xs text-gray-400">x{item.quantity}</p>
                  </div>
                  <span className="text-xs font-semibold text-brand-primary">
                    {formatPrice(parseFloat(item.unitPriceAtTime) * item.quantity)}
                  </span>
                </div>
              ))}
            </div>
            <div className="border-t border-gray-100 pt-4 space-y-2">
              <div className="flex justify-between text-sm">
                <span className="text-gray-400">Subtotal</span>
                <span className="font-medium">{formatPrice(cart.total)}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-gray-400">Shipping</span>
                <span className="font-medium">
                  {selectedMethod
                    ? parseFloat(selectedMethod.flatRate) === 0 ? "Free" : formatPrice(selectedMethod.flatRate)
                    : "—"}
                </span>
              </div>
              <div className="flex justify-between text-sm font-semibold border-t border-gray-100 pt-2 mt-2">
                <span className="text-brand-dark">Total (est.)</span>
                <span className="text-brand-primary text-base">
                  {selectedMethod
                    ? formatPrice(parseFloat(cart.total) + parseFloat(selectedMethod.flatRate))
                    : formatPrice(cart.total)}
                </span>
              </div>
            </div>
            <Button variant="primary" size="lg" className="w-full mt-6" loading={loading} onClick={submit}>
              Place Order
            </Button>
            <div className="flex items-center gap-2 mt-4 justify-center">
              <ShieldCheck size={14} className="text-green-500" />
              <p className="text-xs text-gray-400">Pay with M-Pesa after placing order</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
