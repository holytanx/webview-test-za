"use client";
import Button from "@/components/Button";
import { openUniversalJSBridge } from "@/services/jsBridge/core/webview";
import { Input } from "antd";
import TextArea from "antd/es/input/TextArea";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { Controller, useForm } from "react-hook-form";

type OpenUniversalJSBridgeForm = {
  parameters: string;
  jsBridgeName: string;
  callbackMethod: string;
  callbackErrorMethod: string;
};

function UniversalJSbridge() {
  const router = useRouter();
  const [resultStrings, setResultStrings] = useState<string[]>([]);
  const form = useForm<OpenUniversalJSBridgeForm>({
    defaultValues: {
      parameters: `{
        "name: "openUniversalJSBridge",
      }`,
      jsBridgeName: "openUniversalJSBridge",
      callbackMethod: "openUniversalJSBridgeCallback",
      callbackErrorMethod: "openUniversalJSBridgeCallbackError",
    },
  });

  const onSubmit = (data: OpenUniversalJSBridgeForm) => {
    setResultStrings([]);
    openUniversalJSBridge(
      data.parameters,
      data.jsBridgeName,
      data.callbackMethod,
      data.callbackErrorMethod,
      (...args: any[]) => {
        let jsonString: string[] = [];
        args.forEach((arg, index) => {
          jsonString.push(`arg${index}: ${JSON.stringify(arg)}\n`);
        });
        setResultStrings(jsonString);
      },
      (errorCode: string, errorDescription: string) => {
        router.push(
          `/permission/error?errorCode=${errorCode}&errorDescription=${errorDescription}`
        );
      }
    );
  };

  const mockResult = (...args: any[]) => {
    let jsonString: string[] = [];
    args.forEach((arg, index) => {
      jsonString.push(`arg${index}: ${JSON.stringify(arg)}\n`);
    });
    setResultStrings(jsonString);
  };

  const onMockTest = () => {
    mockResult(
      {
        name: "openUniversalJSBridge",
      },
      "openUniversalJSBridgeCallback",
      "openUniversalJSBridgeCallbackError"
    );
  };

  return (
    <div className="flex flex-col gap-[32px]">
      <div className="text-center text-xl font-bold">Universal JSbridge</div>
      <form
        className="flex flex-col gap-[8px]"
        onSubmit={form.handleSubmit(onSubmit)}
      >
        <div className="">
          <p className="font-bold">Config parameters</p>
        </div>
        <p>Parameters</p>
        <Controller
          control={form.control}
          name="parameters"
          render={({ field }) => (
            <TextArea
              placeholder="Enter the controlStepFlow"
              {...field}
              size="large"
              allowClear
              autoSize
            />
          )}
        />
        <p>JSBridge Name</p>
        <Controller
          control={form.control}
          name="jsBridgeName"
          render={({ field }) => (
            <Input
              value={field.value}
              onChange={(e) => field.onChange(e.target.value)}
              allowClear
            />
          )}
        />
        <p>Callback Method</p>
        <Controller
          control={form.control}
          name="callbackMethod"
          render={({ field }) => (
            <Input
              value={field.value}
              onChange={(e) => field.onChange(e.target.value)}
              allowClear
            />
          )}
        />
        <p>Callback Error Method</p>
        <Controller
          control={form.control}
          name="callbackErrorMethod"
          render={({ field }) => (
            <Input
              value={field.value}
              onChange={(e) => field.onChange(e.target.value)}
              allowClear
            />
          )}
        />
        {resultStrings.length > 0 && (
          <div className="flex flex-col gap-[16px]">
            <p className="font-bold">Result</p>
            {resultStrings.map((item, index) => (
              <div key={index} className="text-sm">
                {item}
              </div>
            ))}
          </div>
        )}
        <Button
          label="Mock Test"
          type="button"
          onClick={onMockTest}
          className="w-full mt-8"
        />
        <Button label="Submit" type="submit" />
        <Button
          label="Clear"
          type="button"
          onClick={() => setResultStrings([])}
        />
      </form>
      <div className="w-full h-[1px] bg-[#000] my-[16px]"></div>
      <Button
        className="w-full"
        label="Back"
        onClick={() => {
          router.push("/");
        }}
      />
    </div>
  );
}

export default UniversalJSbridge;
