"use client";

import { useRouter } from "next/navigation";
import Button from "../components/Button";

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

      <div className="w-full">
        <p className=" text-right">env: {process.env.NEXT_PUBLIC_OAPI_ENV}</p>
      </div>
    </div>
  );
}
