"use client";
import Button from "@/components/Button";
import { getGalleryImageMVP2_2 } from "@/services/jsBridge/core/gallery";
import TextArea from "antd/es/input/TextArea";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { Controller, useForm } from "react-hook-form";

type GetGalleryImageForm = {
  config: string;
};

export default function GetGalleryImage() {
  const router = useRouter();

  const [base64Image, setBase64Image] = useState<string | null>(null);

  const form = useForm<GetGalleryImageForm>({
    mode: "onChange",
    defaultValues: {
      config: `{
        "title": "Get Gallery Image",
        "description": "Get Gallery Image Description",
        "crop": true,
        "cropConfig": {
          "showOverlay": "face",
          "cropShape": "rect",
          "cropRatio": {
            "width": 3,
            "height": 4
          }
        },
        "removeBackground": true,
        "backgroudColor": "#FFFFFF",
        "validateConfig": {
          "maxFileSize": 0,
          "faceDetect": false,
          "noOfFaceDetect": 1,
          "noOfAttemptRemoveBackground": 1,
          "fileType": ["jpg", "jpeg", "png", "heic", "heif"]
        },
        "outputFileConfig": {
          "width": 600,
          "height": 800,
          "type": "jpg",
          "dpi": 10,
          "resize": 0
        }
      }`,
    },
  });

  const onSubmit = (data: GetGalleryImageForm) => {
    console.log("Orginal config result: ", data.config);

    let jStr = ""
    form.clearErrors();
    try {
      const jObj = JSON.parse(data.config);
      jStr = JSON.stringify(jObj);
      console.log("JSON.stringify config result: ", jStr);
    } catch (e) {
      console.log(e);
      form.setError("config", {
        type: "manual",
        message: "Invalid JSON format",
      });
    }

    getGalleryImageMVP2_2(
      jStr,
      (base64Image: string) => {
        console.log('Base64 image length:', base64Image.length);
        console.log(base64Image);

        setBase64Image(base64Image);
      },
      (errorCode: string, errorDescription: string) => {
        router.push(
          `/permission/error?errorCode=${errorCode}&errorDescription=${errorDescription}`
        );
      }
    );
  };

  if (base64Image) {
    return (
      <div className="flex flex-col gap-[32px]">
        <p>
          <b>Base 64 Image:</b> {base64Image ?? "no data"}
        </p>

        <div className="relative w-full h-[500px] mx-auto">
          <Image
            className="h-auto object-contain"
            src={base64Image ? `data:image/png;base64,${base64Image}` : ""}
            fill
            style={{ objectFit: "contain", objectPosition: "center" }}
            alt="preview-image"
          />
        </div>

        <Button
          label="Reset result"
          onClick={() => {
            setBase64Image(null);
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
      <p>Config</p>
      <Controller
        control={form.control}
        name="config"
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
      <p className="text-red-600">{form.formState.errors.config?.message}</p>
      <Button label="Submit" type="submit" />
    </form>
  );
}
