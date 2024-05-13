"use client";
import { useEffect, useState } from "react";
import Button from "../../components/Button";
import { redirect, useRouter, useSearchParams } from "next/navigation";

export default function ErrorPage() {
  const [isMounted, setIsMounted] = useState(false);
  useEffect(() => {
    setIsMounted(true);
  }, []);

  if (!isMounted) {
    return null;
  }
  // const location = useLocation();
  // const navigate = useNavigate();
  const router = useRouter();
  const searchParams = useSearchParams();

  return (
    <div className="h-screen flex flex-col justify-center items-center">
      <div className="text-center flex flex-col gap-[16px]">
        <p className="font-bold text-[18px]">ไม่สามารถทำรายการได้ในขณะนี้</p>
        <p>กรุณาลองใหม่อีกครั้งในภายหลัง [Error: {searchParams.get("code")}]</p>
        <p>{searchParams.get("description")}</p>
        <Button
          className="w-full"
          label="Back"
          // isHover={true}
          onClick={() => {
            // navigate("/home");
            router.push(`/home`);
          }}
        />
      </div>
    </div>
  );
}
