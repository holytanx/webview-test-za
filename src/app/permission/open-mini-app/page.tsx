"use client";

import Button from "@/components/Button";
import { openMiniApp } from "@/services/jsBridge/core/webview";
import { Input } from "antd";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { Controller, useForm } from "react-hook-form";

type Form = {
  miniAppUUID: string;
  miniAppDestination: string;
  miniAppParams: string;
};

export default function OpenMiniApp() {
  const router = useRouter();
  const [result, setResult] = useState<string | null>(null);

  const form = useForm<Form>({
    mode: "onChange",
    defaultValues: {
     miniAppUUID: "<Mini App UUID>",
     miniAppDestination: "default",
     miniAppParams: "cGFyYW1zMT12YWx1ZTEmcGFyYW1zMj12YWx1ZTI" //params1=value1&params2=value2
    },
  });

  const onSubmit = (data: Form) => {
    openMiniApp(data.miniAppUUID, data.miniAppDestination, data.miniAppParams, 
      (result: string) => {
        setResult(result)
      }, 
      (errorCode: string, errorDescription: string) => {
      router.push(
        `/permission/error?errorCode=${errorCode}&errorDescription=${errorDescription}`
        );
      }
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
        name="miniAppUUID"
        render={({ field }) => (
          <Input
            placeholder="Enter Mini App UUID"
            {...field}
            size="large"
            allowClear
          />
        )}
      />
      <Controller
        control={form.control}
        name="miniAppDestination"
        render={({ field }) => (
          <Input
            placeholder="Enter Mini App Destination"
            {...field}
            size="large"
            allowClear
          />
        )}
      />
      <Controller
        control={form.control}
        name="miniAppParams"
        render={({ field }) => (
          <Input
            placeholder="Enter Mini App Params"
            {...field}
            size="large"
            allowClear
          />
        )}
      />
      <Button label="Open Second Mini App" type="submit" />
    </form>
  );
}
