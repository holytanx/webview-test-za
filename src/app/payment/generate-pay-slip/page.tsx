"use client";

import Button from "@/components/Button";
import { generatePaySlip } from "@/services/jsBridge/core/payment";
import { Input } from "antd";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { Controller, useForm } from "react-hook-form";

type GeneratePaySlip = {
  transactionRefId: string;
  productId: string;
};


export default function GenerateSlip() {
  const router = useRouter();
  const [error, setError] = useState<string | null>(null);

  const form = useForm<GeneratePaySlip>({
    mode: "onChange",
    defaultValues: {
      transactionRefId: "",
      productId: "",
    },
  });


  const onSubmit = (data: GeneratePaySlip) => {
    setError(null);

    generatePaySlip(
      data.transactionRefId,
      data.productId, 
      () => {
        console.log("Callback za")
      },
      (errorCode: string, errorDescription: string) => {
        router.push(
          `/payment/error?errorCode=${errorCode}&errorDescription=${errorDescription}`
        );
      }
    );
  };


  return (
    <form
      className="flex flex-col gap-4"
      onSubmit={form.handleSubmit(onSubmit)}
    >
      <div className="">
        <p className="font-bold">Config parameters</p>
      </div>
      <p>Transaction Ref ID</p>
      <Controller
        control={form.control}
        name="transactionRefId"
        render={({ field }) => (
          <Input
            placeholder="Enter Transaction Ref ID"
            {...field}
            size="large"
            allowClear
          />
        )}
      />
      <p>Product ID</p>
      <Controller
        control={form.control}
        name="productId"
        render={({ field }) => (
          <Input
            placeholder="Enter Product ID"
            {...field}
            size="large"
            allowClear
          />
        )}
      />
      <Button className="mt-6" label="Submit" type="submit" />

      <p className="text-red-500">{error}</p>
    </form>
  );
}
