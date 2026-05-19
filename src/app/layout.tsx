import type { Metadata } from "next";
import "./globals.css";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import CartDrawer from "@/components/cart/CartDrawer";
import Providers from "./providers";

export const metadata: Metadata = {
  title: { default: "Kitu Safi — Quality Store", template: "%s | Kitu Safi" },
  description: "Premium electronics and beauty products in Nairobi, Kenya. Pay with M-Pesa.",
  keywords: ["electronics", "beauty", "nairobi", "kenya", "mpesa", "online shopping"],
  openGraph: {
    siteName: "Kitu Safi",
    locale: "en_KE",
    type: "website",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="min-h-screen flex flex-col bg-gray-50 antialiased">
        <Providers>
          <Navbar />
          <main className="flex-1">{children}</main>
          <Footer />
          <CartDrawer />
        </Providers>
      </body>
    </html>
  );
}
