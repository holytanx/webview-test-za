"use client";

import Button from "@/components/Button";
import { openNative } from "@/services/jsBridge/core/webview";
import { Input } from "antd";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { Controller, useForm } from "react-hook-form";

type Form = {
  featureName: string;
  flowName: string;
  additionalParams: string;
};

export default function OpenNative() {
  const router = useRouter();
  const [result, setResult] = useState<string | null>(null);

  const form = useForm<Form>({
    mode: "onChange",
    defaultValues: {
     featureName: "onboard",
     flowName: "single-onboard",
     additionalParams: "{ \"productType\":\"AC123456789\" }" //params1=value1&params2=value2
    },
  });

  const onSubmit = (data: Form) => {
    openNative(
      data.featureName,
      data.flowName,
      (result?: string) => {
        setResult(result ?? null);
      },
      (errorCode: string, errorDescription: string) => {
        router.push(
          `/permission/error?errorCode=${errorCode}&errorDescription=${errorDescription}`
        );
      },
      data.additionalParams
    )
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
      className="flex flex-col gap-4"
      onSubmit={form.handleSubmit(onSubmit)}
    >
      <div className="">
        <p className="font-bold">Config parameters</p>
      </div>
      <Controller
        control={form.control}
        name="featureName"
        render={({ field }) => (
          <Input
            placeholder="Enter Feature Name"
            {...field}
            size="large"
            allowClear
          />
        )}
      />
      <Controller
        control={form.control}
        name="flowName"
        render={({ field }) => (
          <Input
            placeholder="Enter Flow Name"
            {...field}
            size="large"
            allowClear
          />
        )}
      />
      <Controller
        control={form.control}
        name="additionalParams"
        render={({ field }) => (
          <Input
            placeholder="Enter Additional Params"
            {...field}
            size="large"
            allowClear
          />
        )}
      />
      <Button label="Open Native" type="submit" />
    </form>
  );
}
