import { useQuery } from "@tanstack/react-query";
import api from "@/lib/axios";
import { Product, PaginatedResponse } from "@/types";

interface ProductFilters {
  search?: string;
  category?: string;
  minPrice?: number;
  maxPrice?: number;
  isDigital?: boolean;
  inStock?: boolean;
  hasDiscount?: boolean;
  ordering?: string;
  page?: number;
}

export function useProducts(filters: ProductFilters = {}) {
  return useQuery<PaginatedResponse<Product>>({
    queryKey: ["products", filters],
    queryFn: async () => {
      const params = new URLSearchParams();
      if (filters.search)     params.set("search", filters.search);
      if (filters.category)   params.set("category", filters.category);
      if (filters.minPrice)   params.set("minPrice", String(filters.minPrice));
      if (filters.maxPrice)   params.set("maxPrice", String(filters.maxPrice));
      if (filters.inStock)    params.set("inStock", "true");
      if (filters.hasDiscount) params.set("hasDiscount", "true");
      if (filters.ordering)   params.set("ordering", filters.ordering);
      if (filters.page && filters.page > 1) params.set("page", String(filters.page));
      const res = await api.get(`/api/catalog/products/?${params}`);
      return res.data;
    },
    staleTime: 60_000,
  });
}

export function useProduct(slug: string) {
  return useQuery<Product>({
    queryKey: ["product", slug],
    queryFn: async () => {
      const res = await api.get(`/api/catalog/products/${slug}/`);
      return res.data;
    },
    enabled: !!slug,
    staleTime: 60_000,
  });
}
