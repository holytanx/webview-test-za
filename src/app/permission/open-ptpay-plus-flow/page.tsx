"use client";

import Button from "@/components/Button";
import {
  openPTPayPlusFlow,
  openPTPayPlusFlowFail,
} from "@/services/jsBridge/core/webview";
import { useRouter } from "next/navigation";
import { Controller, useForm } from "react-hook-form";

type OpenPTPayPlusFlowForm = {
  finishButtonTitle: string;
};

export default function OpenPTPayPlusFlow() {
  const router = useRouter();

  const form = useForm<OpenPTPayPlusFlowForm>({
    mode: "onChange",
    defaultValues: {
      finishButtonTitle: "",
    },
  });

  const onMockFail = () => {
    openPTPayPlusFlowFail(
      () => {
        alert("Success");
      },
      (errorCode: string, errorDescription: string) => {
        router.push(
          `/permission/error?errorCode=${errorCode}&errorDescription=${errorDescription}`
        );
      }
    );
  };

  const onSubmit = (data: OpenPTPayPlusFlowForm) => {
    openPTPayPlusFlow(
      data.finishButtonTitle,
      () => {
        alert("Success");
      },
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
      <div className="flex flex-col gap-[16px]">
        <label className="text-[16px] font-bold">Finish Button Title</label>
        <Controller
          name="finishButtonTitle"
          control={form.control}
          render={({ field }) => (
            <input
              type="text"
              placeholder="Enter Finish button title"
              {...field}
            />
          )}
        />
      </div>
      <Button
        label="Mock Fail (Android only)"
        type="button"
        onClick={onMockFail}
      />
      <Button label="Submit" type="submit" />
    </form>
  );
}
