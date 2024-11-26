"use client";

import Button from "@/components/Button";
import { useRouter, useSearchParams } from "next/navigation";

export default function DeeplinkUnsuccess() {
  const router = useRouter();
  const searchParams = useSearchParams();

  const errorCode = searchParams.get("code");
  const errorDescription = searchParams.get("description");

  return (
    <div className="h-screen flex flex-col justify-center items-center">
      <div className="text-center flex flex-col gap-[16px]">
        <p className="font-bold text-[18px]">Deeplink Unsuccess</p>
        <p>Error code: {errorCode}</p>
        <p>Error desc: {errorDescription}</p>
        <Button
          className="w-full"
          label="Back"
          onClick={() => {
            router.push("/payment");
          }}
        />
      </div>
    </div>
  );
}
