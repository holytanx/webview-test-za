"use client";

import Button from "@/components/Button";
import appConfigService from "@/https/appConfig/appConfigService";
import { openMicrosite } from "@/services/jsBridge/core/webview";
import { useQuery } from "@tanstack/react-query";
import { Input } from "antd";
import { useRouter } from "next/navigation";
import React, { useEffect } from "react";
import { Controller, useForm } from "react-hook-form";

type OpenMicrositeForm = {
  webUrl: string;
  title: string;
  providerName: string;
};

export default function OpenMicrosite() {
  const router = useRouter();
  const [result, setResult] = React.useState<string | null>(null);

  const appConfig = useQuery({
    queryKey: ["appConfig"],
    queryFn: appConfigService.getAppConfig,
  });

  const form = useForm<OpenMicrositeForm>({
    defaultValues: {
      webUrl: "/permission",
      title: "Microsite demo",
      providerName: "Mini App Company",
    },
  });

  useEffect(() => {
    if (appConfig.data) {
      form.setValue("webUrl", appConfig.data.data.appUrl + "/permission");
    }
  }, [appConfig.data, form]);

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

  if (appConfig.isLoading) {
    return <div>Loading...</div>;
  }

  if (appConfig.isError) {
    return <div>Error: {appConfig.error.message}</div>;
  }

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
