import { ErrorBoundary } from "next/dist/client/components/error-boundary";
import React, { Suspense } from "react";
import Error from "./error";

interface propsType {
  children: React.ReactNode;
}

export default function PermissionLayout({ children }: propsType) {
  return <Suspense>{children}</Suspense>;
}
