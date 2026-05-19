import { useQuery } from "@tanstack/react-query";
import api from "@/lib/axios";
import { Category } from "@/types";

export function useCategories() {
  return useQuery<{ results: Category[] }>({
    queryKey: ["categories"],
    queryFn: async () => {
      const res = await api.get("/api/catalog/categories/");
      return res.data;
    },
    staleTime: 5 * 60_000,
  });
}

export function useTopLevelCategories() {
  const { data, ...rest } = useCategories();
  return {
    ...rest,
    data: data?.results?.filter((c) => !c.parentId) ?? [],
  };
}
