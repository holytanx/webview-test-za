"use client"
import Button from "@/app/components/Button";
import Image from "next/image";
import { useRouter, useSearchParams } from "next/navigation";

export default function ImagePreview() {
  const router = useRouter();
  const searchParams = useSearchParams();

  const base64Image = searchParams.get("searchParams");

  const getBase64Image = (base64: string) => {
    if (base64.includes("data:image")) {
      return base64;
    }
    return `data:image/png;base64,${base64}`;
  };

  return (
    <div className=" flex flex-col gap-[32px]">
      <div className="text-center text-xl font-bold">Image Preview</div>
      <Image
        className="h-[512px] object-contain"
        src={getBase64Image(base64Image ?? "")}
        alt="preview-image"
      />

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
