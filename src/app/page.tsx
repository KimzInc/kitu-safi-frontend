"use client";
import Link from "next/link";
import ProductGrid from "@/components/product/ProductGrid";
import { useProducts } from "@/hooks/useProducts";
import { useTopLevelCategories } from "@/hooks/useCategories";
import { ArrowRight, Zap, Shield, Truck } from "lucide-react";

function getCategoryEmoji(slug: string): string {
  const map: Record<string, string> = {
    "electronics": "📱", "smartphones": "📱", "laptops-computers": "💻",
    "tv-audio": "📺", "accessories-cables": "🔌", "power-solar": "⚡",
    "fashion-clothing": "👗", "health-beauty": "💄", "skincare": "✨",
    "home-kitchen": "🏠", "supermarket": "🛒", "sports-outdoors": "⚽",
    "books-stationery": "📚", "toys-baby": "🧸", "automotive": "🚗",
  };
  return map[slug] ?? "🛍️";
}

export default function HomePage() {
  const { data: featured, isLoading: loadingFeatured } = useProducts({ ordering: "-createdAt" });
  const { data: deals, isLoading: loadingDeals } = useProducts({ hasDiscount: true });
  const { data: categories } = useTopLevelCategories();

  return (
    <div>
      {/* Hero */}
      <section className="bg-hero-pattern">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 md:py-28">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 bg-brand-accent/20 text-amber-800 text-xs font-medium px-3 py-1.5 rounded-full mb-6">
              <Zap size={12} />
              New arrivals every week
            </div>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-semibold text-brand-dark leading-tight mb-6">
              Quality products,<br />
              <span className="text-brand-primary">delivered fast</span>
            </h1>
            <p className="text-lg text-gray-500 mb-8 leading-relaxed">
              Premium electronics and beauty products for urban Nairobi. Pay securely with M-Pesa — no card needed.
            </p>
            <div className="flex flex-wrap gap-3">
              <Link
                href="/products"
                className="inline-flex items-center gap-2 bg-brand-primary text-white font-medium rounded-lg px-6 py-3 text-base hover:bg-brand-hover active:scale-[0.98] transition-all"
              >
                Shop Now <ArrowRight size={18} />
              </Link>
              <Link
                href="/products?hasDiscount=true"
                className="inline-flex items-center gap-2 bg-brand-light text-brand-primary font-medium rounded-lg px-6 py-3 text-base hover:bg-purple-100 active:scale-[0.98] transition-all"
              >
                View Deals
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Trust badges */}
      <section className="border-y border-gray-100 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="grid grid-cols-3 gap-4 md:gap-8">
            {[
              { icon: <Truck size={20} />, title: "Fast Delivery", sub: "Nairobi same-day" },
              { icon: <Shield size={20} />, title: "Secure Payments", sub: "M-Pesa protected" },
              { icon: <Zap size={20} />, title: "Quality Assured", sub: "Verified products" },
            ].map(({ icon, title, sub }) => (
              <div key={title} className="flex flex-col sm:flex-row items-center sm:gap-3 text-center sm:text-left">
                <div className="w-10 h-10 rounded-full bg-brand-light flex items-center justify-center text-brand-primary flex-shrink-0 mb-2 sm:mb-0">
                  {icon}
                </div>
                <div>
                  <p className="text-sm font-medium text-brand-dark">{title}</p>
                  <p className="text-xs text-gray-400">{sub}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Categories */}
      {categories && categories.length > 0 && (
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-semibold text-brand-dark">Shop by Category</h2>
            <Link href="/categories" className="text-sm text-brand-primary hover:text-brand-hover flex items-center gap-1">
              All categories <ArrowRight size={14} />
            </Link>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3">
            {categories.slice(0, 5).map((cat) => (
              <Link
                key={cat.id}
                href={`/categories/${cat.slug}`}
                className="group flex flex-col items-center gap-2 p-4 bg-white rounded-xl border border-gray-100 shadow-card hover:shadow-card-hover hover:border-brand-primary/20 transition-all text-center"
              >
                <div className="w-12 h-12 rounded-full bg-brand-light flex items-center justify-center text-2xl group-hover:bg-brand-primary/10 transition-colors">
                  {getCategoryEmoji(cat.slug)}
                </div>
                <span className="text-xs font-medium text-brand-dark group-hover:text-brand-primary transition-colors leading-tight">
                  {cat.name}
                </span>
              </Link>
            ))}
          </div>
        </section>
      )}

      {/* Deals */}
      {(deals?.results?.length ?? 0) > 0 && (
        <section className="bg-brand-light py-12">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex items-center justify-between mb-6">
              <div className="flex items-center gap-2">
                <span className="text-brand-accent text-xl">🔥</span>
                <h2 className="text-xl font-semibold text-brand-dark">Hot Deals</h2>
              </div>
              <Link href="/products?hasDiscount=true" className="text-sm text-brand-primary hover:text-brand-hover flex items-center gap-1">
                See all <ArrowRight size={14} />
              </Link>
            </div>
            <ProductGrid products={deals!.results.slice(0, 4)} loading={loadingDeals} />
          </div>
        </section>
      )}

      {/* New Arrivals */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-xl font-semibold text-brand-dark">New Arrivals</h2>
          <Link href="/products?ordering=-createdAt" className="text-sm text-brand-primary hover:text-brand-hover flex items-center gap-1">
            View all <ArrowRight size={14} />
          </Link>
        </div>
        <ProductGrid products={featured?.results?.slice(0, 8) ?? []} loading={loadingFeatured} />
      </section>

      {/* M-Pesa CTA banner */}
      <section className="mx-4 sm:mx-6 lg:mx-8 rounded-2xl mb-12 bg-brand-primary">
        <div className="max-w-7xl mx-auto px-8 py-10 flex flex-col md:flex-row items-center justify-between gap-6 text-center md:text-left">
          <div>
            <h3 className="text-xl font-semibold text-white mb-2">Pay with M-Pesa</h3>
            <p className="text-brand-light/70 text-sm">Enter your phone number at checkout. No card required.</p>
          </div>
          <Link
            href="/products"
            className="inline-flex items-center gap-2 bg-brand-accent text-brand-dark font-medium rounded-lg px-6 py-3 text-base hover:bg-amber-400 active:scale-[0.98] transition-all whitespace-nowrap"
          >
            Start Shopping
          </Link>
        </div>
      </section>
    </div>
  );
}
