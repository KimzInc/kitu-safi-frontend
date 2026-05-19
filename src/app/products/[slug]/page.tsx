"use client";
import { useState } from "react";
import { useProduct } from "@/hooks/useProducts";
import { useCart } from "@/hooks/useCart";
import { formatPrice, formatDate } from "@/lib/utils";
import StarRating from "@/components/ui/StarRating";
import Button from "@/components/ui/Button";
import Badge from "@/components/ui/Badge";
import { ShoppingCart, Minus, Plus } from "lucide-react";
import Link from "next/link";
import Image from "next/image";

export default function ProductDetailPage({ params }: { params: { slug: string } }) {
  const { data: product, isLoading } = useProduct(params.slug);
  const { addItem, isAdding } = useCart();
  const [qty, setQty] = useState(1);
  const [selectedVariant, setSelectedVariant] = useState<string | undefined>();
  const [activeImage, setActiveImage] = useState(0);

  if (isLoading) return (
    <div className="max-w-7xl mx-auto px-4 py-8 animate-pulse">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
        <div className="aspect-square bg-gray-100 rounded-2xl" />
        <div className="space-y-4">
          <div className="h-8 bg-gray-100 rounded w-3/4" />
          <div className="h-6 bg-gray-100 rounded w-1/3" />
          <div className="h-24 bg-gray-100 rounded" />
          <div className="h-12 bg-gray-100 rounded" />
        </div>
      </div>
    </div>
  );

  if (!product) return (
    <div className="max-w-7xl mx-auto px-4 py-16 text-center">
      <p className="text-gray-500 mb-4">Product not found.</p>
      <Link
        href="/products"
        className="inline-flex items-center justify-center border border-brand-primary text-brand-primary font-medium rounded-lg px-4 py-2.5 text-sm hover:bg-brand-light transition-all"
      >
        Back to Products
      </Link>
    </div>
  );

  const images = product.images?.length
    ? product.images
    : product.primaryImage
    ? [{ id: "p", imageUrl: product.primaryImage.imageUrl, altText: product.primaryImage.altText, isPrimary: true, sortOrder: 0 }]
    : [];

  const hasDiscount = !!product.discountPrice;
  const discountPct = hasDiscount
    ? Math.round((1 - parseFloat(product.discountPrice!) / parseFloat(product.basePrice)) * 100)
    : 0;
  const activeVariantObj = product.variants?.find((v) => v.id === selectedVariant);
  const displayPrice = activeVariantObj ? activeVariantObj.effectivePrice : product.effectivePrice;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Breadcrumb */}
      <div className="flex items-center gap-2 text-sm text-gray-400 mb-6">
        <Link href="/" className="hover:text-brand-primary transition-colors">Home</Link>
        <span>/</span>
        <Link href="/products" className="hover:text-brand-primary transition-colors">Products</Link>
        <span>/</span>
        <span className="text-brand-dark truncate max-w-xs">{product.name}</span>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-10 lg:gap-16">
        {/* Images */}
        <div>
          <div className="relative aspect-square rounded-2xl overflow-hidden bg-brand-light mb-3">
            {images[activeImage] ? (
              <Image
                src={images[activeImage].imageUrl}
                alt={images[activeImage].altText ?? product.name}
                fill className="object-cover"
              />
            ) : (
              <div className="absolute inset-0 flex items-center justify-center text-brand-muted/30">
                <ShoppingCart size={64} />
              </div>
            )}
            {hasDiscount && (
              <div className="absolute top-4 left-4">
                <Badge variant="accent" className="text-sm px-2.5 py-1">-{discountPct}%</Badge>
              </div>
            )}
          </div>
          {images.length > 1 && (
            <div className="flex gap-2 overflow-x-auto pb-1">
              {images.map((img, i) => (
                <button
                  key={img.id}
                  onClick={() => setActiveImage(i)}
                  className={`relative w-16 h-16 rounded-lg overflow-hidden flex-shrink-0 border-2 transition-colors ${
                    i === activeImage ? "border-brand-primary" : "border-transparent hover:border-brand-primary/40"
                  }`}
                >
                  <Image src={img.imageUrl} alt={img.altText ?? ""} fill className="object-cover" />
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Info */}
        <div className="flex flex-col gap-5">
          {/* Categories */}
          {product.categories?.length > 0 && (
            <div className="flex flex-wrap gap-2">
              {product.categories.map((c) => (
                <Link key={c.category__id} href={`/categories/${c.category__slug}`}>
                  <Badge variant="primary">{c.category__name}</Badge>
                </Link>
              ))}
            </div>
          )}

          <h1 className="text-2xl lg:text-3xl font-semibold text-brand-dark leading-tight">
            {product.name}
          </h1>

          {product.averageRating != null && (
            <div className="flex items-center gap-2">
              <StarRating rating={product.averageRating} size="md" />
              <span className="text-sm text-gray-400">({product.reviewCount} reviews)</span>
            </div>
          )}

          {/* Price */}
          <div className="flex items-end gap-3">
            <span className="text-3xl font-semibold text-brand-primary">
              {formatPrice(displayPrice)}
            </span>
            {hasDiscount && !activeVariantObj && (
              <span className="text-lg text-gray-400 line-through mb-0.5">
                {formatPrice(product.basePrice)}
              </span>
            )}
          </div>

          {product.shortDescription && (
            <p className="text-gray-500 text-sm leading-relaxed">{product.shortDescription}</p>
          )}

          {/* Variants */}
          {product.variants?.filter((v) => v.isActive).length > 0 && (
            <div>
              <p className="text-sm font-medium text-brand-dark mb-2">Select variant:</p>
              <div className="flex flex-wrap gap-2">
                {product.variants.filter((v) => v.isActive).map((v) => (
                  <button
                    key={v.id}
                    onClick={() => setSelectedVariant(selectedVariant === v.id ? undefined : v.id)}
                    className={`px-3 py-1.5 rounded-lg text-sm border-2 transition-all ${
                      selectedVariant === v.id
                        ? "border-brand-primary bg-brand-light text-brand-primary font-medium"
                        : "border-gray-200 text-gray-600 hover:border-brand-primary/40"
                    }`}
                  >
                    {v.name}
                    {parseFloat(v.priceAdjustment) > 0 && (
                      <span className="ml-1 text-xs text-brand-accent">
                        +{formatPrice(v.priceAdjustment)}
                      </span>
                    )}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Stock status */}
          <div className="flex items-center gap-2">
            <div className={`w-2 h-2 rounded-full ${product.stockQuantity > 0 ? "bg-green-500" : "bg-red-400"}`} />
            <span className="text-sm text-gray-500">
              {product.stockQuantity === 0
                ? "Out of stock"
                : product.stockQuantity <= product.lowStockThreshold
                ? `Only ${product.stockQuantity} left`
                : "In stock"}
            </span>
          </div>

          {/* Quantity + Add to cart */}
          <div className="flex items-center gap-3">
            <div className="flex items-center border border-gray-200 rounded-lg overflow-hidden">
              <button
                onClick={() => setQty(Math.max(1, qty - 1))}
                className="w-10 h-11 flex items-center justify-center text-gray-500 hover:bg-gray-50 transition-colors"
              >
                <Minus size={14} />
              </button>
              <span className="w-10 text-center text-sm font-medium text-brand-dark">{qty}</span>
              <button
                onClick={() => setQty(Math.min(product.stockQuantity, qty + 1))}
                className="w-10 h-11 flex items-center justify-center text-gray-500 hover:bg-gray-50 transition-colors"
              >
                <Plus size={14} />
              </button>
            </div>
            <Button
              variant="primary" size="lg" className="flex-1"
              disabled={product.stockQuantity === 0}
              loading={isAdding === product.id}
              onClick={() => addItem(product.id, qty, selectedVariant)}
            >
              <ShoppingCart size={18} />
              {product.stockQuantity === 0 ? "Out of Stock" : "Add to Cart"}
            </Button>
          </div>

          <p className="text-xs text-gray-400">
            SKU: {activeVariantObj?.sku ?? product.sku}
          </p>
        </div>
      </div>

      {/* Description + Details */}
      <div className="mt-12 grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2">
          <h2 className="text-lg font-semibold text-brand-dark mb-4">Description</h2>
          <div className="text-sm text-gray-600 leading-relaxed whitespace-pre-line">
            {product.description}
          </div>
        </div>
        <div>
          <h2 className="text-lg font-semibold text-brand-dark mb-4">Details</h2>
          <dl className="space-y-2 text-sm">
            {product.weightKg && (
              <div className="flex justify-between py-2 border-b border-gray-100">
                <dt className="text-gray-400">Weight</dt>
                <dd className="font-medium text-brand-dark">{product.weightKg} kg</dd>
              </div>
            )}
            {product.taxClassName && (
              <div className="flex justify-between py-2 border-b border-gray-100">
                <dt className="text-gray-400">VAT Class</dt>
                <dd className="font-medium text-brand-dark">{product.taxClassName}</dd>
              </div>
            )}
            <div className="flex justify-between py-2 border-b border-gray-100">
              <dt className="text-gray-400">Added</dt>
              <dd className="font-medium text-brand-dark">{formatDate(product.createdAt)}</dd>
            </div>
            <div className="flex justify-between py-2 border-b border-gray-100">
              <dt className="text-gray-400">Type</dt>
              <dd className="font-medium text-brand-dark">{product.isDigital ? "Digital" : "Physical"}</dd>
            </div>
          </dl>
        </div>
      </div>
    </div>
  );
}
