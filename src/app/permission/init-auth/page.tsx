"use client";
import Button from "@/components/Button";
import { initAuthMVP2_2 } from "@/services/jsBridge/core/authentication";
import { Input } from "antd";
import TextArea from "antd/es/input/TextArea";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { Controller, useForm } from "react-hook-form";

type InitAuthForm = {
  clientId: string;
  scope: string;
};

// type scope = {
//   label: string;
//   value: string;
// };

// const scopes: scope[] = [
//   {
//     label: "openid",
//     value: "openid",
//   },
//   {
//     label: "offline",
//     value: "offline",
//   },
//   {
//     label: "citizen",
//     value: "paotangid.citizen",
//   },
//   {
//     label: "mobile",
//     value: "paotangid.mobile",
//   },
//   {
//     label: "email",
//     value: "paotangid.email",
//   },
//   {
//     label: "work_profile",
//     value: "paotangid.work_profile",
//   },
//   {
//     label: "legal_address",
//     value: "paotangid.legal_address",
//   },
//   {
//     label: "mailing_address",
//     value: "paotangid.mailing_address",
//   },
//   {
//     label: "office_address",
//     value: "paotangid.office_address",
//   },
//   {
//     label: "title",
//     value: "paotangid.title",
//   },
//   {
//     label: "fullname_th",
//     value: "paotangid.fullname_th",
//   },
//   {
//     label: "fullname_en",
//     value: "paotangid.fullname_en",
//   },
//   {
//     label: "gender",
//     value: "paotangid.gender",
//   },
//   {
//     label: "birthdate",
//     value: "paotangid.birthdate",
//   },
// ];

export default function InitAuth() {
  const router = useRouter();

  const [authorizationCode, setAuthorizationCode] = useState<string | null>(
    null
  );

  const form = useForm<InitAuthForm>({
    mode: "onChange",
    defaultValues: {
      clientId: process.env.NEXT_PUBLIC_INIT_AUTH_CLIENT_ID ?? "",
      scope: process.env.NEXT_PUBLIC_INIT_AUTH_SCOPE ?? "openid+offline",
    },
  });

  const onSubmit = (data: InitAuthForm) => {
    initAuthMVP2_2(
      data.clientId,
      data.scope,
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
        <p>
          <b>Authorization Code:</b> {authorizationCode ?? "no data"}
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
            placeholder="Enter the controlStepFlow"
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
    </form>
  );
}
