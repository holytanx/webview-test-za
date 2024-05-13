"use client";
import Button from "@/app/components/Button";
import { useRouter, useSearchParams } from "next/navigation";

export default function QrCode() {
  const router = useRouter();
  const searchParams = useSearchParams();

  const qrData = searchParams.get("data");

  return (
    <div className=" flex flex-col gap-[32px] items-center">
      <div className="text-center text-xl font-bold">QR Code data</div>

      <p>{qrData ?? "no data"}</p>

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
