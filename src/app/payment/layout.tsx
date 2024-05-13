"use client";

import React, { ReactNode, Suspense, useEffect } from "react";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";

interface propsType {
  children: ReactNode;
}

export default function PaymentLayout({ children }: propsType) {
  const queryClient = new QueryClient({
    defaultOptions: {
      queries: {
        refetchOnWindowFocus: false,
        retry: false,
      },
      mutations: {
        onSuccess: () => {},
      },
    },
  });

  useEffect(() => {
    window.bridge = {
      openPwPCallbackError: null,
    };
  }, []);

  return (
    <QueryClientProvider client={queryClient}>
      <Suspense>{children}</Suspense>
    </QueryClientProvider>
  );
}
