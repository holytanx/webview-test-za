"use client";

import Button from "@/components/Button";
import {
  openEmailSetting,
  openEmailSettingFail,
} from "@/services/jsBridge/core/webview";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { Controller, useForm } from "react-hook-form";

type OpenEmailSettingForm = {
  emailType: "EMPTY" | "EDIT" | "CONFIRM" | "OTHER";
};

export default function OpenEmailSetting() {
  const router = useRouter();
  const [status, setStatus] = useState<boolean | undefined>(undefined);

  const form = useForm<OpenEmailSettingForm>({
    mode: "onChange",
    defaultValues: {
      emailType: "EMPTY",
    },
  });

  const onMockFail = () => {
    setStatus(undefined);
    openEmailSettingFail(
      (success: boolean) => {
        setStatus(success);
      },
      (errorCode: string, errorDescription: string) => {
        router.push(
          `/permission/error?errorCode=${errorCode}&errorDescription=${errorDescription}`
        );
      }
    );
  };

  const onSubmit = (data: OpenEmailSettingForm) => {
    setStatus(undefined);
    openEmailSetting(
      data.emailType,
      (success: boolean) => {
        setStatus(success);
      },
      (errorCode: string, errorDescription: string) => {
        router.push(
          `/permission/error?errorCode=${errorCode}&errorDescription=${errorDescription}`
        );
      }
    );
  };

  return (
    <form
      className="flex flex-col gap-[32px]"
      onSubmit={form.handleSubmit(onSubmit)}
    >
      <div className="flex flex-col gap-[16px]">
        <label className="text-[16px] font-bold">Email Type</label>
        <Controller
          name="emailType"
          control={form.control}
          render={({ field }) => (
            <select
              {...field}
              className="border border-[#D9D9D9] rounded-[8px] p-[8px]"
            >
              <option value="EMPTY">EMPTY</option>
              <option value="EDIT">EDIT</option>
              <option value="CONFIRM">CONFIRM</option>
              <option value="OTHER">OTHER</option>
            </select>
          )}
        />
      </div>
      <div className="text-center">
        {status === undefined
          ? "คลิกปุ่มเพื่อเปิดการตั้งค่าอีเมล"
          : status
          ? "เปิดการตั้งค่าอีเมลสำเร็จ"
          : "ไม่สามารถเปิดการตั้งค่าอีเมลได้"}
      </div>
      <Button
        label="Mock Fail (Android only)"
        type="button"
        onClick={onMockFail}
      />
      <Button label="Submit" type="submit" />
    </form>
  );
}
