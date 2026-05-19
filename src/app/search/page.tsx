"use client";
import { useState } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import ProductGrid from "@/components/product/ProductGrid";
import { useProducts } from "@/hooks/useProducts";
import { Search, X } from "lucide-react";

export default function SearchPage() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const [query, setQuery] = useState(searchParams.get("q") ?? "");
  const term = searchParams.get("q") ?? "";

  const { data, isLoading } = useProducts({ search: term || undefined });

  const handleSearch = () => {
    if (query.trim()) router.push(`/search?q=${encodeURIComponent(query.trim())}`);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Search bar */}
      <div className="max-w-2xl mx-auto mb-10">
        <h1 className="text-2xl font-semibold text-brand-dark text-center mb-6">
          Search Products
        </h1>
        <div className="relative">
          <Search size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && handleSearch()}
            placeholder="Search for phones, beauty, laptops..."
            className="w-full pl-12 pr-12 py-4 text-base border border-gray-200 rounded-2xl shadow-card focus:outline-none focus:ring-2 focus:ring-brand-primary/20 focus:border-brand-primary"
          />
          {query && (
            <button
              onClick={() => { setQuery(""); router.push("/search"); }}
              className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
            >
              <X size={18} />
            </button>
          )}
        </div>
        {term && (
          <p className="text-sm text-gray-400 text-center mt-3">
            {isLoading ? "Searching..." : `${data?.count ?? 0} results for "${term}"`}
          </p>
        )}
      </div>

      {/* Results */}
      {term ? (
        <ProductGrid products={data?.results ?? []} loading={isLoading} />
      ) : (
        <div className="text-center py-12 text-gray-400">
          <Search size={48} className="mx-auto mb-4 opacity-20" />
          <p className="text-sm">Start typing to search products</p>
        </div>
      )}
    </div>
  );
}
