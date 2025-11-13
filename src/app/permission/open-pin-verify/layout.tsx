"use client";

import PermissionLayout from "@/components/PermissionLayout";
import React from "react";

type LayoutProps = {
  children: React.ReactNode;
};

export default function Layout({ children }: LayoutProps) {
  return <PermissionLayout title="Open Pin Verify">{children}</PermissionLayout>; 
}
