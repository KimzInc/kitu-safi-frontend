"use client";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "react-hot-toast";
import { useState } from "react";

export default function Providers({ children }: { children: React.ReactNode }) {
  const [queryClient] = useState(() => new QueryClient({
    defaultOptions: { queries: { retry: 1, refetchOnWindowFocus: false } },
  }));
  return (
    <QueryClientProvider client={queryClient}>
      {children}
      <Toaster position="top-right" toastOptions={{
        duration: 3000,
        style: { fontSize: "14px", borderRadius: "10px" },
        success: { iconTheme: { primary: "#3B1F6B", secondary: "#fff" } },
      }}/>
    </QueryClientProvider>
  );
}
