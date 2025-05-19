"use client";

import Button from "@/components/Button";
import {
  closeWebview,
  openInternalDeepLink,
} from "@/services/jsBridge/core/webview";
import { Input } from "antd";
import { useRouter } from "next/navigation";
import { Controller, useForm } from "react-hook-form";

type OpenInternalDeepLinkForm = {
  deepLink: string;
};

export default function OpenW1SClose() {
  const router = useRouter();

  const form = useForm<OpenInternalDeepLinkForm>({
    defaultValues: {
      deepLink: "some-internal-deeplink",
    },
  });

  const onSubmit = (data: OpenInternalDeepLinkForm) => {
    openInternalDeepLink(
      data.deepLink,
      (errorCode: string, errorDescription: string) => {
        router.push(
          `/permission/error?errorCode=${errorCode}&errorDescription=${errorDescription}`
        );
      }
    );
    setTimeout(() => {
      closeWebview();
    }, 1000);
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
        <p className="">Internal DeepLink</p>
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
      <Button label="Open Internal DeepLink" type="submit" />
    </form>
  );
}
