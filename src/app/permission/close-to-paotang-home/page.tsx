"use client";

import Button from "@/components/Button";
import { closeToPaotangHome } from "@/services/jsBridge/core/webview";
import { Input, Radio, Space } from "antd";
import { Controller, useForm } from "react-hook-form";

type CloseToPaotangHomeForm = {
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

export default function InternalPartnerInitAuth() {
  const form = useForm<CloseToPaotangHomeForm>({
    mode: "onChange",
    defaultValues: {
      type: "",
    },
  });

  const onSubmit = (data: CloseToPaotangHomeForm) => {
    closeToPaotangHome(data.type);
  };

  return (
    <form
      className="flex flex-col gap-4"
      onSubmit={form.handleSubmit(onSubmit)}
    >
      <div className="">
        <p className="font-bold">Config parameters</p>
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
