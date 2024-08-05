"use client";

import Button from "@/components/Button";
import { internalPartnerGATagging } from "@/services/jsBridge/core/ga";
import { Radio } from "antd";
import TextArea from "antd/es/input/TextArea";
import { useRouter } from "next/navigation";
import { Controller, useForm } from "react-hook-form";

type GAForm = {
  ga: string;
};

export default function InternalPartnerInitAuth() {
  const router = useRouter();

  const form = useForm<GAForm>({
    mode: "onChange",
    defaultValues: {
      ga: `{
  "event": { "category": "PTIDKYCWorkInfo"},
  "customDimemsions": [{ "key": "18", "value": "<app_name>" }],
  "firebaseParam": [{ "key": "ptid_app_name", "value": "<app_name>" }]
}`,
    },
  });

  const onSubmit = (data: GAForm) => {
    internalPartnerGATagging(
      data.ga,
      (errorCode: string, errorDescription: string) => {
        router.push(
          `/permission/error?errorCode=${errorCode}&errorDescription=${errorDescription}`
        );
      }
    );
  };

  return (
    <form
      className="flex flex-col gap-4"
      onSubmit={form.handleSubmit(onSubmit)}
    >
      <div className="">
        <p className="font-bold">Config parameters</p>
      </div>
      <p>ga</p>
      <Controller
        control={form.control}
        name="ga"
        render={({ field }) => (
          <TextArea {...field} placeholder="ga" rows={4} autoSize />
        )}
      />

      <Button label="Submit" type="submit" />
    </form>
  );
}
