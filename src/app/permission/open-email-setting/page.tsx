"use client";

import Button from "@/components/Button";
import { openEmailSetting } from "@/services/jsBridge/core/webview";
import { useRouter } from "next/navigation";
import { useState } from "react";

export default function OpenEmailSetting() {
  const router = useRouter();
  const [status, setStatus] = useState<boolean | undefined>(undefined);

  const handleOnClick = () => {
    setStatus(undefined);
    openEmailSetting(
      (success: boolean) => {
        setStatus(success);
        console.log("openEmailSetting success", success);
      },
      (errorCode: string, errorDescription: string) => {
        router.push(
          `/permission/error?errorCode=${errorCode}&errorDescription=${errorDescription}`
        );
      }
    );
  };

  return (
    <div className="flex flex-col gap-[32px]">
      <div className="text-center">
        {status === undefined
          ? "คลิกปุ่มเพื่อเปิดการตั้งค่าอีเมล"
          : status
          ? "เปิดการตั้งค่าอีเมลสำเร็จ"
          : "ไม่สามารถเปิดการตั้งค่าอีเมลได้"}
      </div>
      <Button label="Open Email Setting" onClick={handleOnClick} />
    </div>
  );
}
