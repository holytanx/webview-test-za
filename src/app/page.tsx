"use client";

import { useRouter } from "next/navigation";
import Button from "../components/Button";
import { useEffect } from "react";

export default function Home() {
  const router = useRouter();

  return (
    <div className="flex flex-col gap-[24px] py-[16px] h-screen justify-center">
      <Button
        label="Payment"
        onClick={() => {
          router.push("/payment");
        }}
      />
      <Button
        label="Permission"
        onClick={() => {
          router.push("/permission");
        }}
      />
    </div>
  );
}
