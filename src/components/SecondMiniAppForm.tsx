"use client";

import { closeMiniAppWithResult } from "@/services/jsBridge/core/webview";
import React from "react";
import { Controller, useForm } from "react-hook-form";
import { Input } from "antd";
import Button from "@/components/Button";

type Form = {
  result: string;
};

export default function SecondMiniAppForm() {
  const form = useForm<Form>({
    mode: "onChange",
    defaultValues: {
      result: "Hello world!!",
    },
  });

  const onSubmit = (data: Form) => {
    closeMiniAppWithResult(data.result);
  };

  return (
    <form
      className="flex flex-col gap-4"
      onSubmit={form.handleSubmit(onSubmit)}
    >
      <div className="text-center text-xl font-bold">[MVP2.3] closeMiniAppWithResult</div>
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
      <Button label="Close Second Mini App" type="submit" />
    </form>
  );
}
