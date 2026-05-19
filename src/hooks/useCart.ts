"use client";
import { useState } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import api from "@/lib/axios";
import { useCartStore } from "@/store/cart.store";
import { Cart } from "@/types";
import toast from "react-hot-toast";

export function useCart() {
  const { setCart } = useCartStore();
  const queryClient = useQueryClient();
  const [isAdding, setIsAdding] = useState<string | null>(null);

  const { data: cart, isLoading } = useQuery<Cart>({
    queryKey: ["cart"],
    queryFn: async () => {
      const res = await api.get("/api/orders/cart/");
      setCart(res.data);
      return res.data;
    },
    staleTime: 30_000,
  });

  const addItem = async (productId: string, quantity = 1, variantId?: string) => {
    setIsAdding(productId);
    try {
      const res = await api.post("/api/orders/cart/items/", {
        productId, quantity, ...(variantId && { variantId }),
      });
      setCart(res.data);
      queryClient.invalidateQueries({ queryKey: ["cart"] });
      toast.success("Added to cart");
    } catch (err: any) {
      toast.error(err.response?.data?.detail ?? "Failed to add item");
    } finally {
      setIsAdding(null);
    }
  };

  const removeItem = async (itemId: string) => {
    try {
      const res = await api.delete(`/api/orders/cart/items/${itemId}/`);
      setCart(res.data);
      queryClient.invalidateQueries({ queryKey: ["cart"] });
      toast.success("Item removed");
    } catch {
      toast.error("Failed to remove item");
    }
  };

  const updateQuantity = async (itemId: string, quantity: number) => {
    if (quantity < 1) { removeItem(itemId); return; }
    try {
      const res = await api.patch(`/api/orders/cart/items/${itemId}/`, { quantity });
      setCart(res.data);
      queryClient.invalidateQueries({ queryKey: ["cart"] });
    } catch (err: any) {
      toast.error(err.response?.data?.detail ?? "Failed to update quantity");
    }
  };

  const clearCart = async () => {
    try {
      await api.delete("/api/orders/cart/clear/");
      queryClient.invalidateQueries({ queryKey: ["cart"] });
    } catch { /* silent */ }
  };

  return { cart, isLoading, isAdding, addItem, removeItem, updateQuantity, clearCart };
}
