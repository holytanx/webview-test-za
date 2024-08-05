"use client";

import Button from "@/components/Button";
import { internalPartnerFaceScan } from "@/services/jsBridge/core/authentication";
import { Input } from "antd";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { Controller, useForm } from "react-hook-form";

type InternalPartnerFaceScanForm = {
  agreementFlowId: string;
  productRefId: string;
  productType: string;
};

export default function InternalPartnerPinVerify() {
  const router = useRouter();

  const [success, setSuccess] = useState<boolean | null>(null);

  const form = useForm<InternalPartnerFaceScanForm>({
    mode: "onChange",
    defaultValues: {
      agreementFlowId: "",
      productRefId: "",
      productType: "",
    },
  });

  const onSubmit = (data: InternalPartnerFaceScanForm) => {
    internalPartnerFaceScan(
      data.agreementFlowId,
      data.productRefId,
      data.productType,
      () => {
        setSuccess(true);
      },
      (errorCode: string, errorDescription: string) => {
        router.push(
          `/permission/error?errorCode=${errorCode}&errorDescription=${errorDescription}`
        );
      }
    );
  };

  if (success) {
    return (
      <div className="flex flex-col gap-[32px]">
        <p>Verify Completed</p>
        <Button label="Reset" onClick={() => setSuccess(null)} />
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
            placeholder="Enter the agreementFlowId"
            {...field}
            size="large"
            allowClear
          />
        )}
      />
      <p>ProductRef ID</p>
      <Controller
        control={form.control}
        name="productRefId"
        render={({ field }) => (
          <Input
            placeholder="Enter the productRefId"
            {...field}
            size="large"
            allowClear
          />
        )}
      />
      <p>Product Type</p>
      <Controller
        control={form.control}
        name="productType"
        render={({ field }) => (
          <Input
            placeholder="Enter the productType"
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
