"use client";

import Button from "@/components/Button";
import { internalPartnerInitAuth } from "@/services/jsBridge/core/authentication";
import { openWebview } from "@/services/jsBridge/core/webview";
import usePaotangPassStore from "@/stores/paotangPass";
import { Input } from "antd";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { Controller, useForm } from "react-hook-form";

type InternalPartnerInitAuthForm = {
  controlStepFlow: string;
  navigateFlow: string;
};

export default function InternalPartnerInitAuth() {
  const router = useRouter();
  // const setAuthorizationCode = usePaotangPassStore(
  //   (state) => state.setAuthorizationCode
  // );

  const [authorizationCode, setAuthorizationCode] = useState<string | null>(
    null
  );

  const form = useForm<InternalPartnerInitAuthForm>({
    mode: "onChange",
    defaultValues: {
      controlStepFlow: "",
      navigateFlow: "",
    },
  });

  const onSubmit = (data: InternalPartnerInitAuthForm) => {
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
  };

  if (authorizationCode) {
    return (
      <div className="flex flex-col gap-[32px]">
        <div className="text-center text-xl font-bold">Init Auth Callback</div>

        <p>
          <b>Authorization Code:</b> {authorizationCode ?? "no data"}
        </p>

        <Button
          className="w-full"
          label="Back"
          onClick={() => {
            setAuthorizationCode(null);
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
      <Button label="Submit" type="submit" />
    </form>
  );
}
