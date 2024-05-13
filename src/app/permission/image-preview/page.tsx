"use client";
import Button from "@/app/components/Button";
import Image from "next/image";
import { useRouter, useSearchParams } from "next/navigation";

export default function ImagePreview() {
  const router = useRouter();
  const searchParams = useSearchParams();

  const base64Image = searchParams.get("base64Image");

  const getBase64Image = (base64Encode: string) => {
    // console.log(base64Encode);

    const base64 = decodeURIComponent(base64Encode);
    // console.log(base64);
    
    if (base64.includes("data:image")) {
      return base64;
    }
    return `data:image/png;base64,${base64}`;
  };

  return (
    <div className=" flex flex-col gap-[32px]">
      <div className="text-center text-xl font-bold">Image Preview</div>
      <Image
        className="h-auto object-contain"
        src={getBase64Image(base64Image ?? "")}
        width={500}
        height={500}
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
