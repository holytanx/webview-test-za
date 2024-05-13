"use client";
import Button from "@/app/components/Button";
import useImageStore from "@/stores/image";
import Image from "next/image";
import { useRouter } from "next/navigation";

export default function ImagePreview() {
  const router = useRouter();
  const base64Image = useImageStore((state) => state.base64Image);
  const imageIsReady = useImageStore((state) => state.isReady);

  if (!imageIsReady) {
    return;
  }

  return (
    <div className=" flex flex-col gap-[32px] justify-center items-center">
      <div className="text-center text-xl font-bold">Image Preview</div>
      <Image
        className="h-auto object-contain"
        src={base64Image ?? ""}
        width={500}
        height={500}
        alt="preview-image"
      />

      <Button
        className="w-full"
        label="Back"
        onClick={() => {
          // resetImage();
          router.push("/permission");
        }}
      />
    </div>
  );
}
