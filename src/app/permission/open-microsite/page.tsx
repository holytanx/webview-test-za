"use client";

import Button from "@/components/Button";
import { openMicrosite } from "@/services/jsBridge/core/webview";
import { Input } from "antd";
import { usePathname, useRouter } from "next/navigation";
import React, { useEffect } from "react";
import { Controller, set, useForm } from "react-hook-form";

type OpenMicrositeForm = {
  webUrl: string;
  title: string;
  providerName: string;
};

export default function OpenMicrosite() {
  const router = useRouter();
  const [result, setResult] = React.useState<string | null>(null);

  const form = useForm<OpenMicrositeForm>({
    defaultValues: {
      webUrl: process.env.NEXT_PUBLIC_WEBVIEW_BASE_URL + "/microsite",
      title: "Microsite demo",
      providerName: "Mini App Company",
    },
  });

  const onSubmit = (data: OpenMicrositeForm) => {
    openMicrosite(
      data.webUrl,
      data.title,
      data.providerName,
      (result: string) => {
        setResult(result);
      },
      (errorCode: string, errorDescription: string) => {
        router.push(
          `/permission/error?errorCode=${errorCode}&errorDescription=${errorDescription}`
        );
      }
    );
  };

  if (result) {
    return (
      <div className="flex flex-col gap-4">
        <div>Result: {result}</div>
        <Button
          label="Reset result"
          onClick={() => {
            setResult(null);
          }}
        />
      </div>
    );
  }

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
      <div>
        <p>Provider Name</p>
        <Controller
          control={form.control}
          name="providerName"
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
