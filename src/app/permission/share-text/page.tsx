"use client";

import Button from "@/components/Button";
import { shareText } from "@/services/jsBridge/core/webview";
import TextArea from "antd/es/input/TextArea";
import { useRouter } from "next/navigation";
import { Controller, useForm } from "react-hook-form";

type OpenWebviewForm = {
  text: string;
};

export default function OpenWebview() {
  const router = useRouter();

  const form = useForm<OpenWebviewForm>({
    mode: "onChange",
    defaultValues: {
      text: "https://www.google.com/",
    },
  });

  const onSubmit = (data: OpenWebviewForm) => {
    shareText(data.text);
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
      <Button label="Share" type="submit" />
    </form>
  );
}
