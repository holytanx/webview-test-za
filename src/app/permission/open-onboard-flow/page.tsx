"use client";

import Button from "@/components/Button";
import { openOnboardFlow } from "@/services/jsBridge/core/webview";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { Controller, useForm } from "react-hook-form";

type OpenOnboardFlowSettingForm = {
  productType: string;
};

export default function OpenOnboardFlow() {
  const router = useRouter();
  const [submitRefNo, setSubmitRefNo] = useState<string | undefined>(undefined);

  const form = useForm<OpenOnboardFlowSettingForm>({
    mode: "onChange",
    defaultValues: {
      productType: "",
    },
  });

  const onSubmit = (data: OpenOnboardFlowSettingForm) => {
    setSubmitRefNo(undefined);
    openOnboardFlow(
      data.productType,
      (submitRefNo: string) => {
        setSubmitRefNo(submitRefNo);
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
        <label className="text-[16px] font-bold">Product type</label>
        <Controller
          name="productType"
          control={form.control}
          render={({ field }) => (
            <input type="text" placeholder="Enter Product type" {...field} />
          )}
        />
      </div>
      {submitRefNo && (
        <div className="text-center">
          <p className="text-[16px] font-bold">Submit Ref No</p>
          <p className="text-[16px]">{submitRefNo}</p>
        </div>
      )}
      <Button label="Submit" type="submit" />
    </form>
  );
}
