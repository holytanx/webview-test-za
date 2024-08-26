"use client";

import Button from "@/components/Button";
import appConfigService from "@/https/appConfig/appConfigService";
import openAPIServiceInstance from "@/https/openAPI/openAPIService";
import { initAuthMVP2_2 } from "@/services/jsBridge/core/authentication";
import { GetCustomerProfileResponse } from "@/types/api/internal/get-customer-profile";
import { useMutation, useQuery } from "@tanstack/react-query";
import { Input } from "antd";
import TextArea from "antd/es/input/TextArea";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { Controller, set, useForm } from "react-hook-form";

type InitAuthForm = {
  clientId: string;
  clientSecret: string;
  scope: string;
};

export default function InitAuth() {
  const router = useRouter();

  const [customerProfile, setCustomerProfile] =
    useState<GetCustomerProfileResponse | null>(null);

  const [authorizationCode, setAuthorizationCode] = useState<string | null>(
    null
  );
  const [show, setIsShow] = useState<string | null>(null);

  const [error, setError] = useState<string | null>(null);

  const appConfig = useQuery({
    queryKey: ["appConfig"],
    queryFn: appConfigService.getAppConfig,
  });

  const mutateExchangeToken = useMutation({
    mutationFn: openAPIServiceInstance.exchangeToken,
    onSuccess: (data) => {
      console.log("exchange-token", data);

      sessionStorage.setItem("token", data.data.access_token);
      mutateGetCustomerProfile.mutate({
        access_token: data.data.access_token,
      });
    },
    onError: (error) => {
      setError(error.message);
      console.log("error", error);
    },
  });

  const mutateGetCustomerProfile = useMutation({
    mutationFn: openAPIServiceInstance.getCustomerProfile,
    onSuccess: (data) => {
      console.log("customer-profile", data);
      setCustomerProfile(data);
    },
    onError: (error) => {
      setError(error.message);
      console.log("error", error);
    },
  });

  const form = useForm<InitAuthForm>({
    mode: "onChange",
    defaultValues: {
      clientId: appConfig.data?.data.ptPassClientId ?? "",
      scope: appConfig.data?.data.ptPassScope ?? "openid+offline",
    },
  });

  const onSubmit = (data: InitAuthForm) => {
    setError(null);

    initAuthMVP2_2(
      data.clientId,
      data.scope,
      (authorizationCode: string) => {
        setAuthorizationCode(authorizationCode);
        setIsShow("authorizationCode");
        console.log("authorizationCode", authorizationCode);
        if (data.clientSecret) {
          setIsShow("clientSecret");
          mutateExchangeToken.mutate({
            code: authorizationCode,
            client_id: data.clientId,
            client_secret: data.clientSecret,
            scope: data.scope,
          });
        }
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
      form.setValue("scope", appConfig.data.data.ptPassScope);
    }
  }, [appConfig.data, form]);

  if (appConfig.isLoading) {
    return <div>Loading...</div>;
  }

  if (appConfig.isError) {
    return <div>Error: {(appConfig.error as Error).message}</div>;
  }

  if (authorizationCode && !customerProfile) {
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

  if (
    authorizationCode &&
    customerProfile &&
    mutateGetCustomerProfile.isSuccess
  ) {
    return (
      <div className="flex flex-col gap-[32px]">
        <div className="flex flex-col gap-[16px]">
          <p>
            <b>Cid:</b> {customerProfile.data.cid ?? "no data"}
          </p>
          <p>
            {`<b>Full name:</b> ${customerProfile.data.fullNameTh.thaiFirstName} ${customerProfile.data.fullNameTh.thaiMiddleName} ${customerProfile.data.fullNameTh.thaiLastName}`}
          </p>
          <p>
            {`<b>Full name (en):</b> ${customerProfile.data.fullNameEn.engFirstName} ${customerProfile.data.fullNameEn.engMiddleName} ${customerProfile.data.fullNameEn.engLastName}`}
          </p>
        </div>

        <Button
          label="Reset result"
          onClick={() => {
            setAuthorizationCode(null);
            setCustomerProfile(null);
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
      <p>Client Secret</p>
      <Controller
        control={form.control}
        name="clientSecret"
        render={({ field }) => (
          <Input
            placeholder="Enter the secret (optional)"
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
