"use client";
import { useCartStore } from "@/store/cart.store";
import { useCart } from "@/hooks/useCart";
import { formatPrice } from "@/lib/utils";
import Button from "@/components/ui/Button";
import { X, ShoppingBag, Minus, Plus, Trash2 } from "lucide-react";
import Link from "next/link";
import { useEffect } from "react";

export default function CartDrawer() {
  const { cart, isOpen, closeCart } = useCartStore();
  const { removeItem, updateQuantity } = useCart();

  useEffect(() => {
    if (isOpen) document.body.style.overflow = "hidden";
    else document.body.style.overflow = "";
    return () => { document.body.style.overflow = ""; };
  }, [isOpen]);

  return (
    <>
      {isOpen && (
        <div
          className="fixed inset-0 bg-black/40 z-40 transition-opacity"
          onClick={closeCart}
        />
      )}
      <div className={`fixed top-0 right-0 h-full w-full max-w-sm bg-white z-50 shadow-2xl flex flex-col transition-transform duration-300 ${isOpen ? "translate-x-0" : "translate-x-full"}`}>
        {/* Header */}
        <div className="flex items-center justify-between px-5 py-4 border-b border-gray-100">
          <div className="flex items-center gap-2">
            <ShoppingBag size={18} className="text-brand-primary" />
            <h2 className="font-medium text-brand-dark">
              Cart {cart?.itemCount ? `(${cart.itemCount})` : ""}
            </h2>
          </div>
          <button
            onClick={closeCart}
            className="p-1.5 rounded-lg text-gray-400 hover:text-gray-600 hover:bg-gray-100"
          >
            <X size={18} />
          </button>
        </div>

        {/* Items */}
        <div className="flex-1 overflow-y-auto py-4 px-5 space-y-4">
          {!cart?.items?.length ? (
            <div className="flex flex-col items-center justify-center h-full text-center py-12">
              <div className="w-16 h-16 rounded-full bg-brand-light flex items-center justify-center mb-4">
                <ShoppingBag size={28} className="text-brand-muted" />
              </div>
              <p className="text-sm font-medium text-brand-dark mb-1">Your cart is empty</p>
              <p className="text-xs text-gray-400 mb-4">Add some products to get started</p>
              <Link
                href="/products"
                onClick={closeCart}
                className="inline-flex items-center justify-center font-medium rounded-lg border border-brand-primary text-brand-primary hover:bg-brand-light px-3 py-1.5 text-sm transition-all"
              >
                Browse Products
              </Link>
            </div>
          ) : (
            cart.items.map((item) => (
              <div key={item.id} className="flex gap-3">
                <div className="w-16 h-16 rounded-lg bg-brand-light flex-shrink-0 overflow-hidden">
                  {item.imageUrl ? (
                    <img src={item.imageUrl} alt={item.productName} className="w-full h-full object-cover" />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center text-brand-muted/40">
                      <ShoppingBag size={20} />
                    </div>
                  )}
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-brand-dark truncate">{item.productName}</p>
                  {item.variantName && (
                    <p className="text-xs text-gray-400">{item.variantName}</p>
                  )}
                  <p className="text-sm font-semibold text-brand-primary mt-1">
                    {formatPrice(item.unitPriceAtTime)}
                  </p>
                  <div className="flex items-center gap-2 mt-2">
                    <button
                      onClick={() => updateQuantity(item.id, item.quantity - 1)}
                      className="w-6 h-6 rounded-md border border-gray-200 flex items-center justify-center text-gray-500 hover:border-brand-primary hover:text-brand-primary transition-colors"
                    >
                      <Minus size={12} />
                    </button>
                    <span className="text-sm font-medium w-5 text-center">{item.quantity}</span>
                    <button
                      onClick={() => updateQuantity(item.id, item.quantity + 1)}
                      className="w-6 h-6 rounded-md border border-gray-200 flex items-center justify-center text-gray-500 hover:border-brand-primary hover:text-brand-primary transition-colors"
                    >
                      <Plus size={12} />
                    </button>
                    <button
                      onClick={() => removeItem(item.id)}
                      className="ml-auto p-1 rounded text-gray-300 hover:text-red-500 transition-colors"
                    >
                      <Trash2 size={14} />
                    </button>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        {/* Footer */}
        {!!cart?.items?.length && (
          <div className="border-t border-gray-100 p-5 space-y-3">
            <div className="flex items-center justify-between text-sm">
              <span className="text-gray-500">Subtotal</span>
              <span className="font-semibold text-brand-dark">{formatPrice(cart.total)}</span>
            </div>
            <p className="text-xs text-gray-400">Shipping calculated at checkout</p>
            <Link
              href="/checkout"
              onClick={closeCart}
              className="flex items-center justify-center w-full bg-brand-primary text-white font-medium rounded-lg px-6 py-3 text-base hover:bg-brand-hover transition-all"
            >
              Proceed to Checkout
            </Link>
            <Link
              href="/products"
              onClick={closeCart}
              className="flex items-center justify-center w-full text-brand-primary font-medium rounded-lg px-4 py-2.5 text-sm hover:bg-brand-light transition-all"
            >
              Continue Shopping
            </Link>
          </div>
        )}
      </div>
    </>
  );
}
