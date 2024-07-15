"use client";

import Button from "@/components/Button";
import { openAgreementFlow } from "@/services/jsBridge/core/authentication";
import { openExternalBrowser } from "@/services/jsBridge/core/webview";
import { Input } from "antd";
import { useRouter } from "next/navigation";
import React, { useState } from "react";
import { Controller, useForm } from "react-hook-form";

type OpenCDIConsentForm = {
  agreementFlowId: string;
};

export default function OpenWebview() {
  const router = useRouter();

  const [accepted, setAccepted] = useState<boolean | null>(null);

  const form = useForm<OpenCDIConsentForm>({
    mode: "onChange",
    defaultValues: {
      agreementFlowId: process.env.NEXT_PUBLIC_CDI_CONSENT_WORKFLOW_ID || "",
    },
  });

  const onSubmit = (data: OpenCDIConsentForm) => {
    openAgreementFlow(
      data.agreementFlowId,
      () => {
        setAccepted(true);
      },
      (errorCode: string, errorDescription: string) => {
        router.push(
          `/permission/error?errorCode=${errorCode}&errorDescription=${errorDescription}`
        );
      }
    );
  };

  if (accepted !== null) {
    return (
      <div className="flex flex-col gap-4">
        <div>Agreement Flow Completed</div>
        <Button
          label="Reset result"
          onClick={() => {
            setAccepted(null);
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
      <p>Agreement Flow ID</p>
      <Controller
        control={form.control}
        name="agreementFlowId"
        render={({ field }) => (
          <Input
            placeholder="Enter the Agreement Flow ID"
            {...field}
            size="large"
            allowClear
          />
        )}
      />
      <Button label="Submit" type="submit" />
    </form>
  );
}
