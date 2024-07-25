"use client";

import Button from "../../components/Button";
import { useRouter, useSearchParams } from "next/navigation";

export default function Error() {
  const router = useRouter();
  const searchParams = useSearchParams();

  const errorCode = searchParams.get("errorCode");

  return (
    <div className="h-screen flex flex-col justify-center items-center">
      <div className="text-center flex flex-col gap-[16px]">
        <p className="font-bold text-[18px]">ไม่สามารถทำรายการได้ในขณะนี้</p>
        <p>กรุณาลองใหม่อีกครั้งในภายหลัง [Error: {errorCode}]</p>
        <Button
          className="w-full"
          label="Back"
          onClick={() => {
            router.push("/permission");
          }}
        />
      </div>
    </div>
  );
}
