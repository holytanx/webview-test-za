"use client";

import { closeMicrositeWithResult } from "@/services/jsBridge/core/webview";
import React, { useEffect } from "react";
import { Controller, useForm } from "react-hook-form";
import { Input } from "antd";
import Button from "@/components/Button";

type MicrositeForm = {
  result: string;
};

export default function MicrositePage() {
  const form = useForm<MicrositeForm>({
    mode: "onChange",
    defaultValues: {
      result: "Hello world!!",
    },
  });

  const onSubmit = (data: MicrositeForm) => {
    closeMicrositeWithResult(data.result);
  };

  return (
    <form
      className="flex flex-col gap-4"
      onSubmit={form.handleSubmit(onSubmit)}
    >
      <div className="">
        <p className="font-bold">Config parameters</p>
      </div>
      <p>result</p>
      <Controller
        control={form.control}
        name="result"
        render={({ field }) => (
          <Input
            placeholder="Enter the result"
            {...field}
            size="large"
            allowClear
          />
        )}
      />
      <Button label="Close Microsite" type="submit" />
    </form>
  );
}
