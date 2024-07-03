"use client";

import Button from "@/components/Button";
import { openMicrosite } from "@/services/jsBridge/core/webview";
import { Input } from "antd";
import { useRouter } from "next/navigation";
import React from "react";
import { Controller, useForm } from "react-hook-form";

type OpenMicrositeForm = {
  webUrl: string;
  title: string;
};

export default function OpenMicrosite() {
  const router = useRouter();

  const form = useForm<OpenMicrositeForm>({
    defaultValues: {
      webUrl: "https://www.google.com",
      title: "Google",
    },
  });

  const onSubmit = (data: OpenMicrositeForm) => {
    openMicrosite(
      data.webUrl,
      data.title,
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
        <p className="">Web URL</p>
        <Controller
          control={form.control}
          name="webUrl"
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
        <p>Title</p>
        <Controller
          control={form.control}
          name="title"
          render={({ field }) => (
            <Input
              value={field.value}
              onChange={(e) => field.onChange(e.target.value)}
              allowClear
            />
          )}
        />
      </div>
      <Button label="Open Microsite" type="submit" />
    </form>
  );
}
