"use client";

import Button from "@/components/Button";
import { openExternalBrowser } from "@/services/jsBridge/core/webview";
import { Input } from "antd";
import { useRouter } from "next/navigation";
import React from "react";
import { Controller, useForm } from "react-hook-form";

type OpenWebviewForm = {
  webUrl: string;
};

export default function OpenWebview() {
  const router = useRouter();

  const form = useForm<OpenWebviewForm>({
    mode: "onChange",
    defaultValues: {
      webUrl: "https://www.google.com/",
    },
  });

  const onSubmit = (data: OpenWebviewForm) => {
    openExternalBrowser(data.webUrl, (errorCode: string, errorDescription: string) => {
      router.push(
        `/permission/error?errorCode=${errorCode}&errorDescription=${errorDescription}`
      );
    });
  };

  return (
    <form
      className="flex flex-col gap-4"
      onSubmit={form.handleSubmit(onSubmit)}
    >
      <div className="">
        <p className="font-bold">Config parameters</p>
      </div>
      <p>Web URL</p>
      <Controller
        control={form.control}
        name="webUrl"
        render={({ field }) => (
          <Input
            placeholder="Enter the URL"
            {...field}
            size="large"
            allowClear
          />
        )}
      />
      <p className="text-red-500">{form.formState.errors.webUrl?.message}</p>
      <Button label="Open External Browser" type="submit" />
    </form>
  );
}
