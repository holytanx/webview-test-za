"use client";

import React, { Suspense } from "react";

interface propsType {
  children: React.ReactNode;
}

export default function PermissionLayout({ children }: propsType) {
  return <Suspense>{children}</Suspense>;
}
