"use client";
import Button from "@/components/Button";

import React, { useEffect, useState } from "react";
import { useRouter } from "next/navigation";

export default function DelayPage() {
  const router = useRouter();
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Introduce a 3-second delay
    const timer = setTimeout(() => {
      setLoading(false);
    }, 3000);

    return () => clearTimeout(timer);
  }, []);


  if (loading) {
    return <div className="flex flex-col gap-[24px] py-[16px] h-screen justify-center">Loading ...</div>
  }
  
  return (
    <div className="flex flex-col gap-[24px] py-[16px] h-screen justify-center">
      Hello world
      <div className="w-full h-[1px] bg-[#000] my-[16px]"></div>
      <Button
        label="Back"
        onClick={() => {
          router.push("/");
        }}
      />
    </div>
  );
}
