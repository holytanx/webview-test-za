"use client";

import Button from "@/components/Button";
import { useRouter } from "next/navigation";
import React, { Suspense } from "react";

interface propsType {
  children: React.ReactNode;
}

export default function PermissionLayout({ children }: propsType) {
  const router = useRouter();

  return (
    <div className="flex flex-col gap-[32px]">
      <div className="text-center text-xl font-bold">Microsite</div>
      <div>{children}</div>
      <div className="w-full h-[1px] bg-[#000] my-[16px]"></div>
      <Button
        className="w-full"
        label="Back"
        onClick={() => {
          router.push("/permission");
        }}
      />
    </div>
  );
}
