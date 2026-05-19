"use client";
import { useCategories } from "@/hooks/useCategories";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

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

export default function CategoriesPage() {
  const { data, isLoading } = useCategories();
  const topLevel = data?.results?.filter((c) => !c.parentId) ?? [];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <h1 className="text-2xl font-semibold text-brand-dark mb-8">All Categories</h1>

      {isLoading ? (
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
          {[1,2,3,4,5,6].map((i) => (
            <div key={i} className="bg-gray-100 rounded-2xl h-32 animate-pulse"/>
          ))}
        </div>
      ) : (
        <div className="space-y-10">
          {topLevel.map((cat) => {
            const children = data?.results?.filter((c) => c.parentId === cat.id) ?? [];
            return (
              <div key={cat.id}>
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-3">
                    <span className="text-2xl">{getCategoryEmoji(cat.slug)}</span>
                    <h2 className="text-lg font-semibold text-brand-dark">{cat.name}</h2>
                  </div>
                  <Link href={`/categories/${cat.slug}`}
                    className="text-sm text-brand-primary hover:text-brand-hover flex items-center gap-1">
                    View all <ArrowRight size={14}/>
                  </Link>
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-3">
                  <Link href={`/categories/${cat.slug}`}
                    className="group flex flex-col items-center gap-2 p-4 bg-brand-light rounded-xl hover:bg-brand-primary/10 transition-all text-center">
                    <span className="text-2xl">{getCategoryEmoji(cat.slug)}</span>
                    <span className="text-xs font-semibold text-brand-primary">All {cat.name}</span>
                  </Link>

                  {children.map((child) => (
                    <Link key={child.id} href={`/categories/${child.slug}`}
                      className="group flex flex-col items-center gap-2 p-4 bg-white rounded-xl border border-gray-100 hover:border-brand-primary/20 hover:shadow-card transition-all text-center">
                      <span className="text-2xl">{getCategoryEmoji(child.slug)}</span>
                      <span className="text-xs font-medium text-brand-dark group-hover:text-brand-primary transition-colors leading-tight">
                        {child.name}
                      </span>
                    </Link>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
