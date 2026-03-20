"use client";

import PermissionLayout from "@/components/PermissionLayout";
import React from "react";

type LayoutProps = {
  children: React.ReactNode;
};

export default function Layout({ children }: LayoutProps) {
  return <PermissionLayout title="Generate Pay Slip">{children}</PermissionLayout>; 
}
