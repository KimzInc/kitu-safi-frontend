"use client";
import { useProducts } from "@/hooks/useProducts";
import { useCategories } from "@/hooks/useCategories";
import ProductGrid from "@/components/product/ProductGrid";
import Button from "@/components/ui/Button";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export default function CategoryPage({ params }: { params: { slug: string } }) {
  const { data, isLoading } = useProducts({ category: params.slug });
  const { data: allCategories } = useCategories();
  const category = allCategories?.results?.find((c) => c.slug === params.slug);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="flex items-center gap-2 text-sm text-gray-400 mb-6">
        <Link href="/" className="hover:text-brand-primary">Home</Link>
        <span>/</span>
        <Link href="/categories" className="hover:text-brand-primary">Categories</Link>
        <span>/</span>
        <span className="text-brand-dark">{category?.name ?? params.slug}</span>
      </div>

      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-semibold text-brand-dark">{category?.name ?? params.slug}</h1>
          {data && <p className="text-sm text-gray-400 mt-0.5">{data.count} products</p>}
        </div>
        <Button variant="ghost" size="sm" asChild>
          <Link href="/products"><ArrowLeft size={14}/> All Products</Link>
        </Button>
      </div>

      <ProductGrid products={data?.results ?? []} loading={isLoading} />
    </div>
  );
}
