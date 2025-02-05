"use client";

import Button from "@/components/Button";
import {
  internalPartnerInitAuth,
  internalPartnerInitAuthWithPinScope,
} from "@/services/jsBridge/core/authentication";
import { Input, Radio, Space } from "antd";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { Controller, useForm } from "react-hook-form";

type InternalPartnerInitAuthForm = {
  controlStepFlow: string;
  navigateFlow: string;
  requirePinScope: boolean | "";
};

type RadioOption = {
  id: string;
  label: string;
  value: boolean | "";
};

export default function InternalPartnerInitAuth() {
  const router = useRouter();

  const [authorizationCode, setAuthorizationCode] = useState<string | null>(
    null
  );

  const radioOptions: RadioOption[] = [
    {
      id: "requirePinScope",
      label: "Require Pin Scope",
      value: true,
    },
    {
      id: "notRequirePinScope",
      label: "Not Require Pin Scope",
      value: false,
    },
    {
      id: "undefined",
      label: "Undefined",
      value: "",
    },
  ];

  const form = useForm<InternalPartnerInitAuthForm>({
    mode: "onChange",
    defaultValues: {
      controlStepFlow: "",
      navigateFlow: "",
      requirePinScope: false,
    },
  });

  const onSubmit = (data: InternalPartnerInitAuthForm) => {
    if (data.requirePinScope !== "") {
      internalPartnerInitAuthWithPinScope(
        data.controlStepFlow,
        data.navigateFlow,
        data.requirePinScope,
        (authorizationCode: string) => {
          setAuthorizationCode(authorizationCode);
        },
        (errorCode: string, errorDescription: string) => {
          router.push(
            `/permission/error?errorCode=${errorCode}&errorDescription=${errorDescription}`
          );
        }
      );
    } else {
      internalPartnerInitAuth(
        data.controlStepFlow,
        data.navigateFlow,
        (authorizationCode: string) => {
          setAuthorizationCode(authorizationCode);
        },
        (errorCode: string, errorDescription: string) => {
          router.push(
            `/permission/error?errorCode=${errorCode}&errorDescription=${errorDescription}`
          );
        }
      );
    }
  };

  if (authorizationCode) {
    return (
      <div className="flex flex-col gap-[32px]">
        <div className="text-center text-xl font-bold">Init Auth Callback</div>

        <p>
          <b>Authorization Code:</b> {authorizationCode ?? "no data"}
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
      <p>Control step flow</p>
      <Controller
        control={form.control}
        name="controlStepFlow"
        render={({ field }) => (
          <Input
            placeholder="Enter the controlStepFlow"
            {...field}
            size="large"
            allowClear
          />
        )}
      />
      <p>Navigate flow</p>
      <Controller
        control={form.control}
        name="navigateFlow"
        render={({ field }) => (
          <Input
            placeholder="Enter the navigateFlow"
            {...field}
            size="large"
            allowClear
          />
        )}
      />

      <div>
        <p>Pin Scope</p>
        <Controller
          control={form.control}
          name="requirePinScope"
          render={({ field }) => (
            <Radio.Group {...field}>
              <Space direction="vertical">
                {radioOptions.map((option) => (
                  <Radio key={option.id} value={option.value}>
                    {option.label}
                  </Radio>
                ))}
              </Space>
            </Radio.Group>
          )}
        />
      </div>
      <Button label="Submit" type="submit" />
    </form>
  );
}
