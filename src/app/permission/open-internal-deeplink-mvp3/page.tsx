"use client";

import Button from "@/components/Button";
import {
  openInternalDeepLinkMVP3Fail,
  openInternalDeepLinkMVP3,
} from "@/services/jsBridge/core/webview";
import { Input } from "antd";
import { useRouter } from "next/navigation";
import { Controller, useForm } from "react-hook-form";

type OpenInternalDeepLinkForm = {
  deepLink: string;
  closeCurrentWebview: boolean;
};

export default function OpenInternalDeepLinkMVP3() {
  const router = useRouter();

  const form = useForm<OpenInternalDeepLinkForm>({
    defaultValues: {
      deepLink: "some-internal-deeplink",
      closeCurrentWebview: false,
    },
  });

  const onSubmit = (data: OpenInternalDeepLinkForm) => {
    openInternalDeepLinkMVP3(
      data.deepLink,
      data.closeCurrentWebview,
      (errorCode: string, errorDescription: string) => {
        router.push(
          `/permission/error?errorCode=${errorCode}&errorDescription=${errorDescription}`
        );
      }
    );
  };

  const onMockFail = () => {
    openInternalDeepLinkMVP3Fail(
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
      <div>
        <p className="">Close current webview</p>
        <Controller
          control={form.control}
          name="closeCurrentWebview"
          render={({ field }) => (
            <Input
              type="checkbox"
              className="w-fit"
              checked={field.value}
              onChange={(e) => field.onChange(e.target.checked)}
            />
          )}
        />
      </div>
      <Button label="Mock Fail (Android)" type="button" onClick={onMockFail} />
      <Button label="Open Internal DeepLink" type="submit" />
    </form>
  );
}
