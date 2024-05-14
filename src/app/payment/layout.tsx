"use client";

import {
  QueryClient,
  QueryClientProvider
} from "@tanstack/react-query";
import React, { Suspense } from "react";

interface propsType {
  children: React.ReactNode;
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

  return (
    <Suspense>
      <QueryClientProvider client={queryClient}>{children}</QueryClientProvider>
    </Suspense>
  );
}
