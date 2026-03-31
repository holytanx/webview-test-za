"use client";

import Button from "@/components/Button";
import { openVirtualAssistant, openWebview } from "@/services/jsBridge/core/webview";
import { Input } from "antd";
import { useRouter } from "next/navigation";
import { Controller, useForm } from "react-hook-form";

type OpenVirtualAssistantForm = {
  action: string;
  flow: string;
  screenName: string;
  condition?: string;
  delay?: number;
  position?: string;
  paddingTop?: number;
  paddingBottom?: number;
};



export default function OpenWebview() {
  const router = useRouter();

  const form = useForm<OpenVirtualAssistantForm>({
    mode: "onChange",
    defaultValues: {
      action: "open",
      flow: "Yongza",
      screenName: "Yongza",
    },
  });

  const onSubmit = (data: OpenVirtualAssistantForm) => {
    openVirtualAssistant(data.action, 
      data.flow, 
      data.screenName, 
      data.condition, 
      data.delay, 
      data.position, 
      data.paddingTop,
      data.paddingBottom,  
      () => {console.log("Callback called")},
      (errorCode: string, errorDescription: string) => {
      router.push(
        `/permission/error?errorCode=${errorCode}&errorDescription=${errorDescription}`
      );
    });
  };

  return (
    <form
      className="flex flex-col gap-4"
      onSubmit={form.handleSubmit(onSubmit)}
    >
      <div className="">
        <p className="font-bold">Config parameters</p>
      </div>
      <p>action</p>
      <Controller
        control={form.control}
        name="action"
        render={({ field }) => (
          <Input
            placeholder="Enter the action"
            {...field}
            size="large"
            allowClear
          />
        )}
      />
      <p>flow</p>
      <Controller
        control={form.control}
        name="flow"
        render={({ field }) => (
          <Input
            placeholder="Enter the flow"
            {...field}
            size="large"
            allowClear
          />
        )}
      />
      <p>screenName</p>
      <Controller
        control={form.control}
        name="screenName"
        render={({ field }) => (
          <Input
            placeholder="Enter the screenName"
            {...field}
            size="large"
            allowClear
          />
        )}
      />
      <p>condition</p>
      <Controller
        control={form.control}
        name="condition"
        render={({ field }) => (
          <Input
            placeholder="Enter the condition"
            {...field}
            size="large"
            allowClear
          />
        )}
      />
      <p>delay</p>
      <Controller
        control={form.control}
        name="delay"
        render={({ field }) => (
          <Input
            placeholder="Enter the delay"
            {...field}
            size="large"
            allowClear
          />
        )}
      />
      <p>position</p>
      <Controller
        control={form.control}
        name="position"
        render={({ field }) => (
          <Input
            placeholder="Enter the position"
            {...field}
            size="large"
            allowClear
          />
        )}
      />
      <p>paddingTop</p>
      <Controller
        control={form.control}
        name="paddingTop"
        render={({ field }) => (
          <Input
            placeholder="Enter the paddingTop"
            {...field}
            size="large"
            allowClear
          />
        )}
      />
      <p>paddingBottom</p>
      <Controller
        control={form.control}
        name="paddingBottom"
        render={({ field }) => (
          <Input
            placeholder="Enter the paddingBottom"
            {...field}
            size="large"
            allowClear
          />
        )}
      />


      <Button label="Open Virutal Assistant" type="submit" />
    </form>
  );
}
