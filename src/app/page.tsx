"use client";

import { useRouter } from "next/navigation";
import Button from "./components/Button";
import { useEffect } from "react";

export default function Home() {
  const router = useRouter();

  useEffect(() => {
    window.bridge = {
      getLocationCallbackError: null,
      getLocationCallback: null,
      stopLocationUpdatesCallback: null,
      stopLocationUpdatesCallbackError: null,
      getGalleryImageCallbackError: null,
      getGalleryImageCallback: null,
      saveImageToGalleryCallbackError: null,
      saveImageToGalleryCallback: null,
      getCameraImageCallback: null,
      getCameraImageCallbackError: null,
      getQrCodeCallbackError: null,
      getQrCodeCallback: null,
      openPwPCallbackError: null,
      initAuthCallback: null,
      initAuthCallbackError: null,
    };
  }, []);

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
