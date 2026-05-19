"use client";
import { useState } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import ProductGrid from "@/components/product/ProductGrid";
import { useProducts } from "@/hooks/useProducts";
import { useTopLevelCategories } from "@/hooks/useCategories";
import { Search, SlidersHorizontal, X, ChevronLeft, ChevronRight } from "lucide-react";

export default function ProductsPage() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const [search, setSearch] = useState(searchParams.get("search") ?? "");
  const [showFilters, setShowFilters] = useState(false);

  const filters = {
    search:      searchParams.get("search")      ?? undefined,
    category:    searchParams.get("category")    ?? undefined,
    minPrice:    searchParams.get("minPrice")    ? Number(searchParams.get("minPrice"))  : undefined,
    maxPrice:    searchParams.get("maxPrice")    ? Number(searchParams.get("maxPrice"))  : undefined,
    inStock:     searchParams.get("inStock")     === "true" ? true : undefined,
    hasDiscount: searchParams.get("hasDiscount") === "true" ? true : undefined,
    ordering:    searchParams.get("ordering")    ?? "-createdAt",
    page:        searchParams.get("page")        ? Number(searchParams.get("page")) : undefined,
  };

  const { data, isLoading } = useProducts(filters);
  const { data: categories }  = useTopLevelCategories();

  const setParam = (key: string, value: string | null) => {
    const params = new URLSearchParams(searchParams.toString());
    if (value) params.set(key, value); else params.delete(key);
    if (key !== "page") params.delete("page");
    router.push(`/products?${params}`);
  };

  const currentPage = Number(searchParams.get("page") ?? 1);
  const activeCount = [
    filters.category, filters.minPrice, filters.maxPrice,
    filters.inStock, filters.hasDiscount,
  ].filter(Boolean).length;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
        <div>
          <h1 className="text-2xl font-semibold text-brand-dark">Products</h1>
          {data && (
            <p className="text-sm text-gray-400 mt-0.5">{data.count} products found</p>
          )}
        </div>
        <div className="flex items-center gap-2">
          {/* Search */}
          <div className="relative flex-1 sm:w-64">
            <Search size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              onKeyDown={(e) => { if (e.key === "Enter") setParam("search", search || null); }}
              placeholder="Search products..."
              className="w-full pl-9 pr-9 py-2.5 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-brand-primary/20 focus:border-brand-primary"
            />
            {search && (
              <button
                onClick={() => { setSearch(""); setParam("search", null); }}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
              >
                <X size={14} />
              </button>
            )}
          </div>

          {/* Filters toggle */}
          <button
            onClick={() => setShowFilters(!showFilters)}
            className="inline-flex items-center gap-2 border border-brand-primary text-brand-primary font-medium rounded-lg px-4 py-2.5 text-sm hover:bg-brand-light transition-all"
          >
            <SlidersHorizontal size={15} />
            Filters
            {activeCount > 0 && (
              <span className="bg-brand-primary text-white text-[10px] w-4 h-4 rounded-full flex items-center justify-center">
                {activeCount}
              </span>
            )}
          </button>
        </div>
      </div>

      {/* Filters panel */}
      {showFilters && (
        <div className="bg-white border border-gray-100 rounded-xl p-5 mb-6 grid grid-cols-2 md:grid-cols-4 gap-4">
          {/* Category */}
          <div>
            <label className="block text-xs font-medium text-gray-500 mb-2">Category</label>
            <select
              value={filters.category ?? ""}
              onChange={(e) => setParam("category", e.target.value || null)}
              className="w-full text-sm border border-gray-200 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-brand-primary/20"
            >
              <option value="">All categories</option>
              {categories?.map((c) => (
                <option key={c.id} value={c.slug}>{c.name}</option>
              ))}
            </select>
          </div>

          {/* Sort */}
          <div>
            <label className="block text-xs font-medium text-gray-500 mb-2">Sort by</label>
            <select
              value={filters.ordering ?? ""}
              onChange={(e) => setParam("ordering", e.target.value)}
              className="w-full text-sm border border-gray-200 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-brand-primary/20"
            >
              <option value="-createdAt">Newest first</option>
              <option value="basePrice">Price: Low to High</option>
              <option value="-basePrice">Price: High to Low</option>
              <option value="name">Name A–Z</option>
            </select>
          </div>

          {/* Toggles */}
          <div className="flex flex-col gap-2 justify-center">
            <label className="text-xs font-medium text-gray-500">Options</label>
            <label className="flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                checked={!!filters.inStock}
                onChange={(e) => setParam("inStock", e.target.checked ? "true" : null)}
                className="rounded border-gray-300 text-brand-primary"
              />
              <span className="text-sm text-gray-600">In stock only</span>
            </label>
            <label className="flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                checked={!!filters.hasDiscount}
                onChange={(e) => setParam("hasDiscount", e.target.checked ? "true" : null)}
                className="rounded border-gray-300 text-brand-primary"
              />
              <span className="text-sm text-gray-600">On sale only</span>
            </label>
          </div>

          {/* Clear */}
          <div className="flex items-end">
            <button
              onClick={() => router.push("/products")}
              className="text-sm text-brand-primary hover:text-brand-hover font-medium transition-colors"
            >
              Clear all filters
            </button>
          </div>
        </div>
      )}

      {/* Product grid */}
      <ProductGrid products={data?.results ?? []} loading={isLoading} />

      {/* Pagination */}
      {data && (data.next || data.previous) && (
        <div className="flex items-center justify-center gap-3 mt-10">
          {data.previous ? (
            <button
              onClick={() => setParam("page", String(currentPage - 1))}
              className="inline-flex items-center gap-1.5 border border-brand-primary text-brand-primary font-medium rounded-lg px-4 py-2.5 text-sm hover:bg-brand-light transition-all"
            >
              <ChevronLeft size={16} /> Previous
            </button>
          ) : (
            <button disabled className="inline-flex items-center gap-1.5 border border-gray-200 text-gray-300 font-medium rounded-lg px-4 py-2.5 text-sm cursor-not-allowed">
              <ChevronLeft size={16} /> Previous
            </button>
          )}

          <span className="text-sm text-gray-500 px-2">Page {currentPage}</span>

          {data.next ? (
            <button
              onClick={() => setParam("page", String(currentPage + 1))}
              className="inline-flex items-center gap-1.5 bg-brand-primary text-white font-medium rounded-lg px-4 py-2.5 text-sm hover:bg-brand-hover transition-all"
            >
              Next <ChevronRight size={16} />
            </button>
          ) : (
            <button disabled className="inline-flex items-center gap-1.5 bg-gray-100 text-gray-300 font-medium rounded-lg px-4 py-2.5 text-sm cursor-not-allowed">
              Next <ChevronRight size={16} />
            </button>
          )}
        </div>
      )}
    </div>
  );
}
