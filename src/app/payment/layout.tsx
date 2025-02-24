"use client";

import React, { Suspense } from "react";

type LayoutProps = {
  children: React.ReactNode;
};

export default function Layout({ children }: LayoutProps) {
  return (
    <Suspense>
      <div className="flex flex-col gap-[32px]">
        <div className="text-center text-xl font-bold">Payment</div>
        <div>{children}</div>
      </div>
    </Suspense>
  );
}
