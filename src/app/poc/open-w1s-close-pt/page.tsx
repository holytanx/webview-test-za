"use client";

import Button from "@/components/Button";
import {
  closeToPaotangHome,
  closeWebview,
  openInternalDeepLink,
} from "@/services/jsBridge/core/webview";
import { Input, Radio, Space } from "antd";
import { useRouter } from "next/navigation";
import { Controller, useForm } from "react-hook-form";

type OpenInternalDeepLinkForm = {
  deepLink: string;
  type: string;
};

type CardType = {
  label: string;
  value: string;
};

const cardTypes: CardType[] = [
  {
    label: "G Wallet",
    value: "GWALLET",
  },
  {
    label: "สลากฯ",
    value: "LOTTO",
  },
  {
    label: "เป้าตังค์เปย์",
    value: "PAOTANG_PAY",
  },
  {
    label: "กระเป๋าสุขภาพ",
    value: "HEALTH",
  },
  {
    label: "ซื้อขายหุ้นกู้",
    value: "BOND",
  },
  {
    label: "Gold Wallet",
    value: "GOLD",
  },
  {
    label: "วอลเล็ต สบม.",
    value: "PTT",
  },
  {
    label: "บัญชีกรุงไทย",
    value: "CASA",
  },
];

export default function CloseOpen() {
  const router = useRouter();

  const form = useForm<OpenInternalDeepLinkForm>({
    defaultValues: {
      deepLink: "some-internal-deeplink",
    },
  });

  const onSubmit = (data: OpenInternalDeepLinkForm) => {
    openInternalDeepLink(
      data.deepLink,
      (errorCode: string, errorDescription: string) => {
        router.push(
          `/permission/error?errorCode=${errorCode}&errorDescription=${errorDescription}`
        );
      }
    );
    setTimeout(() => {
      closeToPaotangHome(data.type);
    }, 1000);
  };

  return (
    <form
      className="flex flex-col gap-[32px]"
      onSubmit={form.handleSubmit(onSubmit)}
    >
      <div className="">
        <p className="font-bold">Config parameters</p>
      </div>
      <div>
        <p className="">Internal DeepLink</p>
        <Controller
          control={form.control}
          name="deepLink"
          render={({ field }) => (
            <Input
              value={field.value}
              onChange={(e) => field.onChange(e.target.value)}
              allowClear
            />
          )}
        />
      </div>
      <Controller
        control={form.control}
        name="type"
        render={({ field }) => (
          <Radio.Group {...field}>
            <Space direction="vertical">
              {cardTypes.map((cardType) => (
                <Radio key={cardType.value} value={cardType.value}>
                  {cardType.label}
                </Radio>
              ))}
            </Space>
          </Radio.Group>
        )}
      />

      <Input
        onChange={(e) => {
          form.setValue("type", e.target.value);
        }}
        placeholder="custom key"
      />

      <Button label="Submit" type="submit" />
      <Button
        label="Reset"
        onClick={() => {
          form.reset();
        }}
      />
    </form>
  );
}
