"use client";

import React, { Suspense } from "react";

interface propsType {
  children: React.ReactNode;
}

export default function PermissionLayout({ children }: propsType) {
  return (
    <Suspense>
      <div className="flex flex-col gap-[32px]">
        <div className="text-center text-xl font-bold">Microsite</div>
        <div>{children}</div>
      </div>
    </Suspense>
  );
}
