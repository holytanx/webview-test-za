"use client";

import Button from "@/components/Button";
import { internalPartnerAppsFlyerTagging } from "@/services/jsBridge/core/ga";
import TextArea from "antd/es/input/TextArea";
import { useRouter } from "next/navigation";
import { Controller, useForm } from "react-hook-form";


type Form = {
    appsFlyer: string;
};

export default function InternalPartnerAppsFlyerTagging() {
    const router = useRouter();
    const form = useForm<Form>({
        mode: "onChange",
        defaultValues: {
          appsFlyer: `
          {
            "event": { "action": "click", "category": "ProfileCreated", "label": null },
            "customDimensions": [{ "key": "xxx", "value": "yyy" }],
            "firebaseParam": [{ "key": "aaa", "value": "bbb" }]
            }
        `,
        },
      });
    
      const onSubmit = (data: Form) => {
        internalPartnerAppsFlyerTagging(
          data.appsFlyer,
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
            <p>appsFlyer</p>
            <Controller
                control={form.control}
                name="appsFlyer"
                render={({ field }) => (
                    <TextArea {...field} placeholder="appsFlyer" rows={4} autoSize />
                )}
            />

            <Button label="Submit" type="submit" />
        </form>
    )
}