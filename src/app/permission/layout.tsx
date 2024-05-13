import { ErrorBoundary } from "next/dist/client/components/error-boundary";
import React from "react";
import Error from "./error";

interface propsType {
  children: React.ReactNode;
}

export default function PermissionLayout({ children }: propsType) {
  return (
    <section>
      {children}
      {/* <ErrorBoundary errorComponent={<Error />}>{children}</ErrorBoundary> */}
    </section>
  );
}
