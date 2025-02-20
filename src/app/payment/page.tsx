"use client";
import Button from "@/components/Button";
import { useRouter } from "next/navigation";

import { useEffect } from "react";

interface ButtonProps {
  label: string;
  onClick: () => void;
}

export default function PaymantPage() {
  const router = useRouter();
  useEffect(() => {
    window.bridge = {
      openPwPCallbackError: null,
      openPaymentCallbackError: null,
    };
  }, []);

  const onClickOpenPwP = () => {
    router.push("/payment/open-pwp");
  };

  const onClickOpenPayment = () => {
    router.push("/payment/open-payment");
  };

  const buttons: ButtonProps[] = [
    {
      label: "[MVP1] openPwP",
      onClick: onClickOpenPwP,
    },
    {
      label: "[MVP3] openPayment",
      onClick: onClickOpenPayment,
    },
  ];

  return (
    <div className="flex flex-col gap-[24px] py-[16px]">
      <h1 className="font-bold">เลือกหัวข้อที่ต้องการทดสอบ</h1>
      <div className="flex flex-col gap-2">
        {buttons.length > 0 ? (
          buttons.map((btn, index) => (
            <Button key={index} label={btn.label} onClick={btn.onClick} />
          ))
        ) : (
          <p className="text-gray-500">ไม่พบผลลัพธ์</p>
        )}
      </div>
      <div className="w-full h-[1px] bg-[#000] my-[16px]"></div>
      <Button
        className="w-full"
        label="Back"
        onClick={() => {
          router.push("/");
        }}
      />
    </div>
  );
}
