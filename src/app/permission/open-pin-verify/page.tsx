"use client";

import Button from "@/components/Button";
import appConfigService from "@/https/appConfig/appConfigService";
import { openPinVerify } from "@/services/jsBridge/core/data-input";
import { useQuery } from "@tanstack/react-query";
import { Input } from "antd";
import TextArea from "antd/es/input/TextArea";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { Controller, set, useForm } from "react-hook-form";

type OpenPinVerifyForm = {
  clientId: string;
  scope: string;
};

export default function OpenPinVerify() {
  const router = useRouter();

  const [authorizationCode, setAuthorizationCode] = useState<string | null>(
    null
  );

  const [error, setError] = useState<string | null>(null);

  const appConfig = useQuery({
    queryKey: ["appConfig"],
    queryFn: appConfigService.getAppConfig,
  });

  const form = useForm<OpenPinVerifyForm>({
    mode: "onChange",
    defaultValues: {
      clientId: appConfig.data?.data.ptPassClientId ?? "b78096ad-5ce4-4be4-9f5e-791434bdd83c",
      scope: "openid+offline",
    },
  });

  const onSubmit = (data: OpenPinVerifyForm) => {
    setError(null);
    openPinVerify(
      data.clientId,
      data.scope,
      (authorizationCode: string) => {
        console.log("Authorization code: ", authorizationCode)
        setAuthorizationCode(authorizationCode);
      },
      (errorCode: string, errorDescription: string) => {
        router.push(
          `/permission/error?errorCode=${errorCode}&errorDescription=${errorDescription}`
        );
      }
    );
  };

  useEffect(() => {
    if (appConfig.data?.code === "0000") {
      form.setValue("clientId", appConfig.data.data.ptPassClientId);
    }
  }, [appConfig.data, form]);

  if (appConfig.isLoading) {
    return <div>Loading...</div>;
  }

  if (appConfig.isError) {
    return <div>Error: {(appConfig.error as Error).message}</div>;
  }

  if (authorizationCode) {
    return (
      <div className="flex flex-col gap-[32px]">
        <p>
          <b>Authorization code:</b> {authorizationCode}
        </p>

        <Button
          label="Reset result"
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
      <p>Client Id</p>
      <Controller
        control={form.control}
        name="clientId"
        render={({ field }) => (
          <Input
            placeholder="Enter the client id"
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
          <TextArea
            placeholder="Enter scope"
            {...field}
            size="large"
            allowClear
          />
        )}
      />

      <Button label="Submit" type="submit" />

      <p className="text-red-500">{error}</p>
    </form>
  );
}
