"use client";

import Button from "@/components/Button";
import {
  internalPartnerInitAuth,
  internalPartnerPinVerify,
} from "@/services/jsBridge/core/authentication";
import usePinStore from "@/stores/pin";
import { Input } from "antd";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { Controller, useForm } from "react-hook-form";

type InternalPartnerPinVerifyForm = {
  partnerReqId: string;
};

export default function InternalPartnerPinVerify() {
  const router = useRouter();

  const [pinVerRefId, setPinVerRefId] = useState<string | null>("null");

  const form = useForm<InternalPartnerPinVerifyForm>({
    mode: "onChange",
    defaultValues: {
      partnerReqId: "",
    },
  });

  const onSubmit = (data: InternalPartnerPinVerifyForm) => {
    internalPartnerPinVerify(
      data.partnerReqId,
      (pinVerRefId: string) => {
        setPinVerRefId(pinVerRefId);
      },
      (errorCode: string, errorDescription: string) => {
        router.push(
          `/permission/error?errorCode=${errorCode}&errorDescription=${errorDescription}`
        );
      }
    );
  };

  if (pinVerRefId) {
    return (
      <div className="flex flex-col gap-[32px]">
        <p>
          <b>PinVerRefId:</b> {pinVerRefId ?? "no data"}
        </p>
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
      <p>Partner Req ID</p>
      <Controller
        control={form.control}
        name="partnerReqId"
        render={({ field }) => (
          <Input
            placeholder="Enter the partnerReqId"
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
