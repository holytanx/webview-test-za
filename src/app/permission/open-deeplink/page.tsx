"use client";

import Button from "@/components/Button";
import { openDeepLink } from "@/services/jsBridge/core/webview";
import { Input } from "antd";
import { useRouter } from "next/navigation";
import { Controller, useForm } from "react-hook-form";

type OpenDeeplinkForm = {
  deepLink: string;
};

export default function OpenMicrosite() {
  const router = useRouter();

  const form = useForm<OpenDeeplinkForm>({
    defaultValues: {
      deepLink: "https://www.youtube.com/@arisebyinfinitas",
    },
  });

  const onSubmit = (data: OpenDeeplinkForm) => {
    openDeepLink(
      data.deepLink,
      (errorCode: string, errorDescription: string) => {
        router.push(
          `/permission/error?errorCode=${errorCode}&errorDescription=${errorDescription}`
        );
      }
    );
  };

  return (
    <form
      className="flex flex-col gap-[32px]"
      onSubmit={form.handleSubmit(onSubmit)}
    >
      <div className="">
        <p className="font-bold">Config parameters</p>
      </div>
      <div>
        <p className="">Deeplink</p>
        <Controller
          control={form.control}
          name="deepLink"
          render={({ field }) => (
            <Input
              value={field.value}
              onChange={(e) => field.onChange(e.target.value)}
              allowClear
            />
          )}
        />
      </div>
      <Button label="Open Deeplink" type="submit" />
    </form>
  );
}
