"use client";

import React, { Suspense } from "react";

type LayoutProps = {
  children: React.ReactNode;
};

export default function Layout({ children }: LayoutProps) {
  return <Suspense>{children}</Suspense>;
}
