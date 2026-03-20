"use client";

import Button from "@/components/Button";
import { openFaceScan } from "@/services/jsBridge/core/authentication";
import { Checkbox, Input } from "antd";
import TextArea from "antd/es/input/TextArea";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { Controller, useForm } from "react-hook-form";

type OpenFaceScanForm = {
  clientId: string;
  scope: string;
  purpose: string;
  alwaysRequirePin: boolean;
};

export default function OpenFaceScan() {
  const router = useRouter();

  const [authorizationCode, setAuthorizationCode] = useState<string | null>(
    null
  );

  const form = useForm<OpenFaceScanForm>({
    mode: "onChange",
    defaultValues: {
      clientId: "",
      scope: "",
      purpose: "",
      alwaysRequirePin: false,
    },
  });

  const onSubmit = (data: OpenFaceScanForm) => {
    openFaceScan(
      data.clientId,
      data.scope,
      data.purpose,
      data.alwaysRequirePin,
      (authorizationCode: string) => {
        setAuthorizationCode(authorizationCode);
      },
      (errorCode: string, errorDescription: string) => {
        router.push(
          `/permission/error?errorCode=${errorCode}&errorDescription=${errorDescription}`
        );
      }
    );
  };

  if (authorizationCode) {
    return (
      <div className="flex flex-col gap-[32px]">
        <p>Authorization Code:</p>
        <TextArea value={authorizationCode} readOnly />
        <Button label="Reset" onClick={() => setAuthorizationCode(null)} />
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
      <p>Client ID</p>
      <Controller
        control={form.control}
        name="clientId"
        render={({ field }) => (
          <Input
            placeholder="Enter the clientId"
            {...field}
            size="large"
            allowClear
          />
        )}
      />
      <p>Scope</p>
      <Controller
        control={form.control}
        name="scope"
        render={({ field }) => (
          <Input
            placeholder="Enter the scope"
            {...field}
            size="large"
            allowClear
          />
        )}
      />
      <p>Purpose</p>
      <Controller
        control={form.control}
        name="purpose"
        render={({ field }) => (
          <Input
            placeholder="Enter the purpose"
            {...field}
            size="large"
            allowClear
          />
        )}
      />
      <p>Always Require Pin</p>
      <Controller
        control={form.control}
        name="alwaysRequirePin"
        render={({ field }) => <Checkbox {...field} checked={field.value} />}
      />
      <div className="w-full h-[1px] bg-[#000] my-[16px]"></div>

      <Button label="Submit" type="submit" />
    </form>
  );
}
