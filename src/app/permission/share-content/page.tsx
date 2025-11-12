"use client";

import Button from "@/components/Button";
import { shareContent } from "@/services/jsBridge/core/data-input";
import { Dropdown, Input, MenuProps, Select } from "antd";
import TextArea from "antd/es/input/TextArea";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { Controller, set, useForm } from "react-hook-form";

type ShareContentForm = {
  title?: string;
  description?: string,
  content: string,
  icon?: string,
  type: string,
  customType?: string,
};


export default function ShareContent() {
  const router = useRouter();
  const [error, setError] = useState<string | null>(null);

  const [packageName, setPackageName] = useState<string | null>(null);

  const form = useForm<ShareContentForm>({
    mode: "onChange",
    defaultValues: {
      title: "มาสมัครเป๋าตังเปย์กันเถอะ",
      description: "ชวนเพื่อนสูงสุด รับรางวัลไปเลย",
      content: "สมัครเป๋าตังเปย์วันนี้ พร้อมระบุโค้ดชวนเพื่อน รับส่วนลดไปเลยทั โค้ดชวนเพื่อน: TESTTEST",
      icon: "",
      type: "TEXT",
    },
  });

  const typeValue = form.watch("type");

  const onSubmit = (data: ShareContentForm) => {
    setError(null);

    let type = data.type
    if (data.customType && data.customType !== "") {
      type = data.customType
    }

    shareContent(
      data.title,
      data.description, 
      data.content,
      data.icon,
      type,
      (packageName?: string) => {
        setPackageName(packageName ?? null);
      },
      (errorCode: string, errorDescription: string) => {
        router.push(
          `/permission/error?errorCode=${errorCode}&errorDescription=${errorDescription}`
        );
      }
    );
  };

  if (packageName) {
    return (
      <div className="flex flex-col gap-[32px]">
        <p>
          <b>Package Name:</b> {packageName}
        </p>

        <Button
          label="Reset result"
          onClick={() => {
            setPackageName(null);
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
      <p>Title</p>
      <Controller
        control={form.control}
        name="title"
        render={({ field }) => (
          <Input
            placeholder="Enter title"
            {...field}
            size="large"
            allowClear
          />
        )}
      />
      <p>Description</p>
      <Controller
        control={form.control}
        name="description"
        render={({ field }) => (
          <TextArea
            placeholder="Enter description"
            {...field}
            size="large"
            allowClear
          />
        )}
      />
      <p>Content</p>
      <Controller
        control={form.control}
        name="content"
        render={({ field }) => (
          <TextArea
            placeholder="Enter content"
            {...field}
            size="large"
            allowClear
          />
        )}
      />
      <p>Icon</p>
      <Controller
        control={form.control}
        name="icon"
        render={({ field }) => (
          <TextArea
            placeholder="Enter icon"
            {...field}
            size="large"
            allowClear
          />
        )}
      />
      <p>Type</p>
      <Controller
        control={form.control}
        name="type"
        render={({ field }) => (
          <Select
            {...field}
            size="large"
            options={[
              { value: 'TEXT', label: 'TEXT' },
              { value: 'IMAGE', label: 'IMAGE' },
              { value: 'OTHER', label: 'OTHER' },
            ]}>
          </Select>
        )}
      />

      {typeValue === 'OTHER' && (
        <>
          <p>Custom Type</p>
          <Controller
            control={form.control}
            name="customType"
            render={({ field }) => (
              <Input
                placeholder="Enter custom type"
                {...field}
                size="large"
                allowClear
                defaultValue={"OTHER"}
              />
            )}
          />
        </>
      )}

      <Button label="Submit" type="submit" />

      <p className="text-red-500">{error}</p>
    </form>
  );
}
