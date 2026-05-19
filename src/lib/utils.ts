import { type ClassValue, clsx } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function formatPrice(amount: string | number, currency = "KES"): string {
  const num = typeof amount === "string" ? parseFloat(amount) : amount;
  return `${currency} ${num.toLocaleString("en-KE", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
}

export function formatDate(dateStr: string): string {
  return new Date(dateStr).toLocaleDateString("en-KE", {
    day: "numeric", month: "long", year: "numeric",
  });
}

export function getStatusColor(status: string): string {
  const map: Record<string, string> = {
    pending_payment: "bg-amber-100 text-amber-800",
    confirmed:       "bg-blue-100 text-blue-800",
    processing:      "bg-purple-100 text-purple-800",
    shipped:         "bg-teal-100 text-teal-800",
    delivered:       "bg-green-100 text-green-800",
    cancelled:       "bg-red-100 text-red-800",
    refunded:        "bg-gray-100 text-gray-800",
  };
  return map[status] ?? "bg-gray-100 text-gray-800";
}

export function getStatusLabel(status: string): string {
  const map: Record<string, string> = {
    pending_payment: "Pending Payment",
    confirmed:       "Confirmed",
    processing:      "Processing",
    shipped:         "Shipped",
    delivered:       "Delivered",
    cancelled:       "Cancelled",
    refunded:        "Refunded",
  };
  return map[status] ?? status;
}

export function truncate(str: string, n: number): string {
  return str.length > n ? str.slice(0, n - 1) + "…" : str;
}

export function formatPhone(phone: string): string {
  const digits = phone.replace(/\D/g, "");
  if (digits.startsWith("0") && digits.length === 10)
    return "254" + digits.slice(1);
  if (digits.startsWith("254")) return digits;
  return "254" + digits;
}
