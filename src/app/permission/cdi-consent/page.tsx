"use client";

import Button from "@/components/Button";
import { openCdiConsent } from "@/services/jsBridge/core/authentication";
import { openExternalBrowser } from "@/services/jsBridge/core/webview";
import { Input } from "antd";
import { useRouter } from "next/navigation";
import React, { useState } from "react";
import { Controller, useForm } from "react-hook-form";

type OpenCDIConsentForm = {
  workflowID: string;
};

export default function OpenWebview() {
  const router = useRouter();

  const [accepted, setAccepted] = useState<boolean | null>(null);

  const form = useForm<OpenCDIConsentForm>({
    mode: "onChange",
    defaultValues: {
      workflowID: process.env.NEXT_PUBLIC_CDI_CONSENT_WORKFLOW_ID || "",
    },
  });

  const onSubmit = (data: OpenCDIConsentForm) => {
    openCdiConsent(
      data.workflowID,
      (accepted: boolean) => {
        setAccepted(accepted);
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
        <div>Accepted: {accepted.toString()}</div>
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
      <p>Workflow ID</p>
      <Controller
        control={form.control}
        name="workflowID"
        render={({ field }) => (
          <Input
            placeholder="Enter the Workflow ID"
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
