"use client";

import Button from "@/components/Button";
import { copyToClipboard } from "@/services/jsBridge/core/webview";
import TextArea from "antd/es/input/TextArea";
import { Controller, useForm } from "react-hook-form";

type Form = {
  text: string;
};

export default function CopyToClipBoardPage() {

  const form = useForm<Form>({
    mode: "onChange",
    defaultValues: {
      text: "https://www.google.com/",
    },
  });

  const onSubmit = (data: Form) => {
    copyToClipboard(data.text, () => {
      alert("Success copied to clipboard")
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
      <p>Text</p>
      <Controller
        control={form.control}
        name="text"
        render={({ field }) => (
          <TextArea
            placeholder="Enter the text to share"
            {...field}
            size="large"
            allowClear
          />
        )}
      />
      <p className="text-red-500">{form.formState.errors.text?.message}</p>
      <Button label="Copy to clipboard" type="submit" />
    </form>
  );
}
