"use client";

import Button from "@/components/Button";
import {
  getGalleryImageMVP3,
  getGalleryImageMVP3Fail,
} from "@/services/jsBridge/core/gallery";
import { TGalleryCallback } from "@/types/gallery";
import Input from "antd/es/input/Input";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { Controller, useForm } from "react-hook-form";
import dynamic from "next/dynamic";

type GetGalleryImageForm = {
  maxFile: number;
};

const FilePreview = dynamic(() => 
 import("reactjs-file-preview"), {
  ssr: false,
});

export default function GetDocument() {
  const router = useRouter();

  const [images, setImages] = useState<TGalleryCallback[]>([]);

  const form = useForm<GetGalleryImageForm>({
    mode: "onChange",
    defaultValues: {
      maxFile: 5,
    },
  });

  const onSubmit = (data: GetGalleryImageForm) => {
    const maxFile = Number(data.maxFile);

    getGalleryImageMVP3(
      maxFile,
      (imageList: TGalleryCallback[]) => {
        console.log('Gallery images count:', imageList.length);
        imageList.forEach((img, index) => {
          console.log(`Image ${index + 1} - ${img.fileName} length:`, img.fileData.length);
        });
        setImages(imageList);
      },
      (errorCode: string, errorDescription: string) => {
        router.push(
          `/permission/error?errorCode=${errorCode}&errorDescription=${errorDescription}`
        );
      }
    );
  };

  const onMockClick = () => {
    const documentList: TGalleryCallback[] = [
      {
        fileName: "test.png",
        fileData:
          "iVBORw0KGgoAAAANSUhEUgAAABgAAAAYCAYAAADgdz34AAAABHNCSVQICAgIfAhkiAAAAAlwSFlzAAAApgAAAKYB3X3/OAAAABl0RVh0U29mdHdhcmUAd3d3Lmlua3NjYXBlLm9yZ5vuPBoAAANCSURBVEiJtZZPbBtFFMZ/M7ubXdtdb1xSFyeilBapySVU8h8OoFaooFSqiihIVIpQBKci6KEg9Q6H9kovIHoCIVQJJCKE1ENFjnAgcaSGC6rEnxBwA04Tx43t2FnvDAfjkNibxgHxnWb2e/u992bee7tCa00YFsffekFY+nUzFtjW0LrvjRXrCDIAaPLlW0nHL0SsZtVoaF98mLrx3pdhOqLtYPHChahZcYYO7KvPFxvRl5XPp1sN3adWiD1ZAqD6XYK1b/dvE5IWryTt2udLFedwc1+9kLp+vbbpoDh+6TklxBeAi9TL0taeWpdmZzQDry0AcO+jQ12RyohqqoYoo8RDwJrU+qXkjWtfi8Xxt58BdQuwQs9qC/afLwCw8tnQbqYAPsgxE1S6F3EAIXux2oQFKm0ihMsOF71dHYx+f3NND68ghCu1YIoePPQN1pGRABkJ6Bus96CutRZMydTl+TvuiRW1m3n0eDl0vRPcEysqdXn+jsQPsrHMquGeXEaY4Yk4wxWcY5V/9scqOMOVUFthatyTy8QyqwZ+kDURKoMWxNKr2EeqVKcTNOajqKoBgOE28U4tdQl5p5bwCw7BWquaZSzAPlwjlithJtp3pTImSqQRrb2Z8PHGigD4RZuNX6JYj6wj7O4TFLbCO/Mn/m8R+h6rYSUb3ekokRY6f/YukArN979jcW+V/S8g0eT/N3VN3kTqWbQ428m9/8k0P/1aIhF36PccEl6EhOcAUCrXKZXXWS3XKd2vc/TRBG9O5ELC17MmWubD2nKhUKZa26Ba2+D3P+4/MNCFwg59oWVeYhkzgN/JDR8deKBoD7Y+ljEjGZ0sosXVTvbc6RHirr2reNy1OXd6pJsQ+gqjk8VWFYmHrwBzW/n+uMPFiRwHB2I7ih8ciHFxIkd/3Omk5tCDV1t+2nNu5sxxpDFNx+huNhVT3/zMDz8usXC3ddaHBj1GHj/As08fwTS7Kt1HBTmyN29vdwAw+/wbwLVOJ3uAD1wi/dUH7Qei66PfyuRj4Ik9is+hglfbkbfR3cnZm7chlUWLdwmprtCohX4HUtlOcQjLYCu+fzGJH2QRKvP3UNz8bWk1qMxjGTOMThZ3kvgLI5AzFfo379UAAAAASUVORK5CYII=",
      },
      {
        fileName: "snoopy.png",
        fileData:
          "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",
      },
    ];
    setImages(documentList);
  };

  const onMockFail = () => {
    getGalleryImageMVP3Fail(
      (imageList: TGalleryCallback[]) => {
        setImages(imageList);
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
      {images.length > 0 && (
        <>
          <p className="font-bold">Document Preview</p>
          <div className="flex flex-col gap-[32px] w-[200px]">
            {images.map((img, index) => {
              return (
                <div
                  key={index}
                  className="flex w-[400px] h-[50px] gap-4 items-center"
                >
                  <div className="h-[50px]">
                    <FilePreview
                      preview={`data:image/png;base64,${img.fileData}`}
                    />
                  </div>
                  <p>{img.fileName}</p>
                </div>
              );
            })}
          </div>
        </>
      )}

      <p className="font-bold">Config parameters</p>
      <Controller
        control={form.control}
        name="maxFile"
        render={({ field }) => <Input {...field} type="number" />}
      />
      <p className="text-red-600">{form.formState.errors.maxFile?.message}</p>
      <Button label="Mock Callback" onClick={onMockClick} type="button" />
      <Button
        label="Mock Fail (Android only)"
        onClick={onMockFail}
        type="button"
      />
      <Button label="Submit" type="submit" />
      {images.length > 0 && (
        <Button label="Clear" onClick={() => setImages([])} />
      )}
    </form>
  );
}
