"use client";
import Link from "next/link";
import Image from "next/image";
import { Product } from "@/types";
import { formatPrice } from "@/lib/utils";
import Badge from "@/components/ui/Badge";
import StarRating from "@/components/ui/StarRating";
import Button from "@/components/ui/Button";
import { useCart } from "@/hooks/useCart";
import { ShoppingCart } from "lucide-react";

export default function ProductCard({ product }: { product: Product }) {
  const { addItem, isAdding } = useCart();
  const hasDiscount = !!product.discountPrice;
  const discountPct = hasDiscount
    ? Math.round((1 - parseFloat(product.discountPrice!) / parseFloat(product.basePrice)) * 100)
    : 0;

  return (
    <div className="group bg-white rounded-xl border border-gray-100 shadow-card hover:shadow-card-hover transition-all duration-200 overflow-hidden flex flex-col">
      {/* Image */}
      <Link href={`/products/${product.slug}`} className="relative block aspect-square bg-brand-light overflow-hidden">
        {product.primaryImage?.imageUrl ? (
          <Image
            src={product.primaryImage.imageUrl}
            alt={product.primaryImage.altText ?? product.name}
            fill
            className="object-cover group-hover:scale-105 transition-transform duration-300"
          />
        ) : (
          <div className="absolute inset-0 flex items-center justify-center text-brand-muted/30">
            <ShoppingCart size={48} />
          </div>
        )}
        {hasDiscount && (
          <div className="absolute top-2 left-2">
            <Badge variant="accent">-{discountPct}%</Badge>
          </div>
        )}
        {product.stockQuantity <= product.lowStockThreshold && product.stockQuantity > 0 && (
          <div className="absolute top-2 right-2">
            <Badge variant="danger">Low Stock</Badge>
          </div>
        )}
        {product.stockQuantity === 0 && (
          <div className="absolute inset-0 bg-white/60 flex items-center justify-center">
            <Badge variant="muted">Out of Stock</Badge>
          </div>
        )}
      </Link>

      {/* Info */}
      <div className="flex flex-col flex-1 p-4 gap-2">
        <Link href={`/products/${product.slug}`}>
          <h3 className="text-sm font-medium text-brand-dark leading-snug line-clamp-2 hover:text-brand-primary transition-colors">
            {product.name}
          </h3>
        </Link>

        {product.averageRating != null && (
          <div className="flex items-center gap-1.5">
            <StarRating rating={product.averageRating} />
            <span className="text-xs text-gray-400">({product.reviewCount})</span>
          </div>
        )}

        <div className="flex items-center gap-2 mt-auto">
          <span className="text-base font-semibold text-brand-primary">
            {formatPrice(product.effectivePrice)}
          </span>
          {hasDiscount && (
            <span className="text-xs text-gray-400 line-through">
              {formatPrice(product.basePrice)}
            </span>
          )}
        </div>

        <Button
          variant="outline"
          size="sm"
          className="w-full mt-1"
          disabled={product.stockQuantity === 0}
          loading={isAdding === product.id}
          onClick={() => addItem(product.id, 1)}
        >
          <ShoppingCart size={14} />
          {product.stockQuantity === 0 ? "Out of Stock" : "Add to Cart"}
        </Button>
      </div>
    </div>
  );
}
