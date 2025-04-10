"use client";

import Button from "@/components/Button";
import {
  openDeepLink,
  openEmailSetting,
} from "@/services/jsBridge/core/webview";
import { Input } from "antd";
import { useRouter } from "next/navigation";
import { Controller, useForm } from "react-hook-form";

type OpenDeeplinkForm = {
  deepLink: string;
};

export default function OpenMicrosite() {
  const router = useRouter();

  const handleOnClick = () => {
    openEmailSetting(
      (success: boolean) => {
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
      <Button label="Open Email Setting" onClick={handleOnClick} />
    </div>
  );
}
