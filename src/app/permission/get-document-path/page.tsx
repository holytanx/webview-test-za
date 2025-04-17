"use client";

import Button from "@/components/Button";
import { getDocumentPath } from "@/services/jsBridge/core/file";
import { TDocumentPathCallback } from "@/types/file";
import TextArea from "antd/es/input/TextArea";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { Controller, useForm } from "react-hook-form";
import FilePreview from "reactjs-file-preview";

type GetDocumentPathForm = {
  config: string;
};

export default function GetDocumentPath() {
  const router = useRouter();

  const [documents, setDocuments] = useState<TDocumentPathCallback[]>([]);

  const form = useForm<GetDocumentPathForm>({
    mode: "onChange",
    defaultValues: {
      config: `
    {
        "fileExtensions": ["jpeg", "png", "heic", "pdf"],
        "maxFile": 5,
        "maxFileSize": 5,
        "maxTotalFileSize": 25
    }
    `,
    },
  });

  const onSubmit = (data: GetDocumentPathForm) => {
    console.log("Orginal config result: ", data.config);

    let jStr = "";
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

    getDocumentPath(
      jStr,
      (documentList: TDocumentPathCallback[]) => {
        setDocuments(documentList);
      },
      (errorCode: string, errorDescription: string) => {
        router.push(
          `/permission/error?errorCode=${errorCode}&errorDescription=${errorDescription}`
        );
      }
    );
  };

  const onMockClick = () => {
    const documentList: TDocumentPathCallback[] = [
      {
        fileName: "image-based-pdf-sample.pdf",
        filePath:
          "https://nlsblog.org/wp-content/uploads/2020/06/image-based-pdf-sample.pdf",
        mimeType: "application/pdf",
      },
      {
        fileName: "JPEG_example_flower.png",
        filePath:
          "https://upload.wikimedia.org/wikipedia/commons/3/3f/JPEG_example_flower.jpg",
        mimeType: "image/png",
      },
    ];
    setDocuments(documentList);
  };

  return (
    <form
      className="flex flex-col gap-[32px]"
      onSubmit={form.handleSubmit(onSubmit)}
    >
      {documents.length > 0 && (
        <>
          <p className="font-bold">Document Preview</p>
          <div className="flex flex-col gap-[32px] w-[200px]">
            {documents.map((doc, index) => {
              return (
                <div
                  key={index}
                  className="flex w-[400px] h-[50px] gap-4 items-center"
                >
                  <div className="h-[50px]">
                    <FilePreview preview={doc.filePath} />
                  </div>
                  <p>{doc.fileName}</p>
                </div>
              );
            })}
          </div>
        </>
      )}

      <p className="font-bold">Config parameters</p>
      <Controller
        control={form.control}
        name="config"
        render={({ field }) => (
          <TextArea {...field} placeholder="config" rows={4} autoSize />
        )}
      />
      <p className="text-red-600">{form.formState.errors.config?.message}</p>
      <Button label="Mock" onClick={onMockClick} />
      <Button label="Submit" type="submit" />
      {documents.length > 0 && (
        <Button label="Clear" onClick={() => setDocuments([])} />
      )}
    </form>
  );
}
