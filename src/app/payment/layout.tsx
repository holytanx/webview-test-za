"use client";

import Button from "@/components/Button";
import { useRouter } from "next/navigation";
import React, { Suspense } from "react";

type LayoutProps = {
  children: React.ReactNode;
};

export default function Layout({ children }: LayoutProps) {
  const router = useRouter();

  return (
    <Suspense>
      <div className="flex flex-col gap-[32px]">
        <div className="text-center text-xl font-bold">Payment</div>
        <div>{children}</div>
        <div className="w-full h-[1px] bg-[#000] my-[16px]"></div>
        <Button
          className="w-full"
          label="Back"
          onClick={() => {
            router.push("/");
          }}
        />
      </div>
    </Suspense>
  );
}
