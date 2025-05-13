"use client";

import Button from "@/components/Button";
import { getDocument, getDocumentFail } from "@/services/jsBridge/core/file";
import { TDocumentCallback } from "@/types/file";
import TextArea from "antd/es/input/TextArea";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { Controller, useForm } from "react-hook-form";
import FilePreview from "reactjs-file-preview";
import * as pdfjsLib from "pdfjs-dist";
import CustomizeProtectedViewExample from "./components/CustomizeProtectedViewExample";
pdfjsLib.GlobalWorkerOptions.workerSrc = `https://cdnjs.cloudflare.com/ajax/libs/pdf.js/${pdfjsLib.version}/pdf.worker.min.js`;

type GetDocumentForm = {
  config: string;
};

export default function GetDocument() {
  const router = useRouter();

  const [documents, setDocuments] = useState<TDocumentCallback[]>([]);
  const [currentPreview, setCurrentPreview] =
    useState<TDocumentCallback | null>(null);

  const form = useForm<GetDocumentForm>({
    mode: "onChange",
    defaultValues: {
      config: `
    {
        "fileExtensions": ["jpeg", "png", "heic", "pdf"],
        "maxFile": 5,
        "maxFileSize": 5
    }
    `,
    },
  });

  const onSubmit = (data: GetDocumentForm) => {
    form.clearErrors();

    getDocument(
      data.config,
      (documentList: TDocumentCallback[]) => {
        setDocuments(documentList);
      },
      (errorCode: string, errorDescription: string) => {
        router.push(
          `/permission/error?errorCode=${errorCode}&errorDescription=${errorDescription}`
        );
      }
    );
  };

  const onMockFail = () => {
    getDocumentFail(
      (documentList: TDocumentCallback[]) => {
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
    const documentList: TDocumentCallback[] = [
      {
        fileName: "test.pdf",
        fileData:
          "JVBERi0xLjMNCiXi48/TDQoNCjEgMCBvYmoNCjw8DQovVHlwZSAvQ2F0YWxvZw0KL091dGxpbmVzIDIgMCBSDQovUGFnZXMgMyAwIFINCj4+DQplbmRvYmoNCg0KMiAwIG9iag0KPDwNCi9UeXBlIC9PdXRsaW5lcw0KL0NvdW50IDANCj4+DQplbmRvYmoNCg0KMyAwIG9iag0KPDwNCi9UeXBlIC9QYWdlcw0KL0NvdW50IDINCi9LaWRzIFsgNCAwIFIgNiAwIFIgXSANCj4+DQplbmRvYmoNCg0KNCAwIG9iag0KPDwNCi9UeXBlIC9QYWdlDQovUGFyZW50IDMgMCBSDQovUmVzb3VyY2VzIDw8DQovRm9udCA8PA0KL0YxIDkgMCBSIA0KPj4NCi9Qcm9jU2V0IDggMCBSDQo+Pg0KL01lZGlhQm94IFswIDAgNjEyLjAwMDAgNzkyLjAwMDBdDQovQ29udGVudHMgNSAwIFINCj4+DQplbmRvYmoNCg0KNSAwIG9iag0KPDwgL0xlbmd0aCAxMDc0ID4+DQpzdHJlYW0NCjIgSg0KQlQNCjAgMCAwIHJnDQovRjEgMDAyNyBUZg0KNTcuMzc1MCA3MjIuMjgwMCBUZA0KKCBBIFNpbXBsZSBQREYgRmlsZSApIFRqDQpFVA0KQlQNCi9GMSAwMDEwIFRmDQo2OS4yNTAwIDY4OC42MDgwIFRkDQooIFRoaXMgaXMgYSBzbWFsbCBkZW1vbnN0cmF0aW9uIC5wZGYgZmlsZSAtICkgVGoNCkVUDQpCVA0KL0YxIDAwMTAgVGYNCjY5LjI1MDAgNjY0LjcwNDAgVGQNCigganVzdCBmb3IgdXNlIGluIHRoZSBWaXJ0dWFsIE1lY2hhbmljcyB0dXRvcmlhbHMuIE1vcmUgdGV4dC4gQW5kIG1vcmUgKSBUag0KRVQNCkJUDQovRjEgMDAxMCBUZg0KNjkuMjUwMCA2NTIuNzUyMCBUZA0KKCB0ZXh0LiBBbmQgbW9yZSB0ZXh0LiBBbmQgbW9yZSB0ZXh0LiBBbmQgbW9yZSB0ZXh0LiApIFRqDQpFVA0KQlQNCi9GMSAwMDEwIFRmDQo2OS4yNTAwIDYyOC44NDgwIFRkDQooIEFuZCBtb3JlIHRleHQuIEFuZCBtb3JlIHRleHQuIEFuZCBtb3JlIHRleHQuIEFuZCBtb3JlIHRleHQuIEFuZCBtb3JlICkgVGoNCkVUDQpCVA0KL0YxIDAwMTAgVGYNCjY5LjI1MDAgNjE2Ljg5NjAgVGQNCiggdGV4dC4gQW5kIG1vcmUgdGV4dC4gQm9yaW5nLCB6enp6ei4gQW5kIG1vcmUgdGV4dC4gQW5kIG1vcmUgdGV4dC4gQW5kICkgVGoNCkVUDQpCVA0KL0YxIDAwMTAgVGYNCjY5LjI1MDAgNjA0Ljk0NDAgVGQNCiggbW9yZSB0ZXh0LiBBbmQgbW9yZSB0ZXh0LiBBbmQgbW9yZSB0ZXh0LiBBbmQgbW9yZSB0ZXh0LiBBbmQgbW9yZSB0ZXh0LiApIFRqDQpFVA0KQlQNCi9GMSAwMDEwIFRmDQo2OS4yNTAwIDU5Mi45OTIwIFRkDQooIEFuZCBtb3JlIHRleHQuIEFuZCBtb3JlIHRleHQuICkgVGoNCkVUDQpCVA0KL0YxIDAwMTAgVGYNCjY5LjI1MDAgNTY5LjA4ODAgVGQNCiggQW5kIG1vcmUgdGV4dC4gQW5kIG1vcmUgdGV4dC4gQW5kIG1vcmUgdGV4dC4gQW5kIG1vcmUgdGV4dC4gQW5kIG1vcmUgKSBUag0KRVQNCkJUDQovRjEgMDAxMCBUZg0KNjkuMjUwMCA1NTcuMTM2MCBUZA0KKCB0ZXh0LiBBbmQgbW9yZSB0ZXh0LiBBbmQgbW9yZSB0ZXh0LiBFdmVuIG1vcmUuIENvbnRpbnVlZCBvbiBwYWdlIDIgLi4uKSBUag0KRVQNCmVuZHN0cmVhbQ0KZW5kb2JqDQoNCjYgMCBvYmoNCjw8DQovVHlwZSAvUGFnZQ0KL1BhcmVudCAzIDAgUg0KL1Jlc291cmNlcyA8PA0KL0ZvbnQgPDwNCi9GMSA5IDAgUiANCj4+DQovUHJvY1NldCA4IDAgUg0KPj4NCi9NZWRpYUJveCBbMCAwIDYxMi4wMDAwIDc5Mi4wMDAwXQ0KL0NvbnRlbnRzIDcgMCBSDQo+Pg0KZW5kb2JqDQoNCjcgMCBvYmoNCjw8IC9MZW5ndGggNjc2ID4+DQpzdHJlYW0NCjIgSg0KQlQNCjAgMCAwIHJnDQovRjEgMDAyNyBUZg0KNTcuMzc1MCA3MjIuMjgwMCBUZA0KKCBTaW1wbGUgUERGIEZpbGUgMiApIFRqDQpFVA0KQlQNCi9GMSAwMDEwIFRmDQo2OS4yNTAwIDY4OC42MDgwIFRkDQooIC4uLmNvbnRpbnVlZCBmcm9tIHBhZ2UgMS4gWWV0IG1vcmUgdGV4dC4gQW5kIG1vcmUgdGV4dC4gQW5kIG1vcmUgdGV4dC4gKSBUag0KRVQNCkJUDQovRjEgMDAxMCBUZg0KNjkuMjUwMCA2NzYuNjU2MCBUZA0KKCBBbmQgbW9yZSB0ZXh0LiBBbmQgbW9yZSB0ZXh0LiBBbmQgbW9yZSB0ZXh0LiBBbmQgbW9yZSB0ZXh0LiBBbmQgbW9yZSApIFRqDQpFVA0KQlQNCi9GMSAwMDEwIFRmDQo2OS4yNTAwIDY2NC43MDQwIFRkDQooIHRleHQuIE9oLCBob3cgYm9yaW5nIHR5cGluZyB0aGlzIHN0dWZmLiBCdXQgbm90IGFzIGJvcmluZyBhcyB3YXRjaGluZyApIFRqDQpFVA0KQlQNCi9GMSAwMDEwIFRmDQo2OS4yNTAwIDY1Mi43NTIwIFRkDQooIHBhaW50IGRyeS4gQW5kIG1vcmUgdGV4dC4gQW5kIG1vcmUgdGV4dC4gQW5kIG1vcmUgdGV4dC4gQW5kIG1vcmUgdGV4dC4gKSBUag0KRVQNCkJUDQovRjEgMDAxMCBUZg0KNjkuMjUwMCA2NDAuODAwMCBUZA0KKCBCb3JpbmcuICBNb3JlLCBhIGxpdHRsZSBtb3JlIHRleHQuIFRoZSBlbmQsIGFuZCBqdXN0IGFzIHdlbGwuICkgVGoNCkVUDQplbmRzdHJlYW0NCmVuZG9iag0KDQo4IDAgb2JqDQpbL1BERiAvVGV4dF0NCmVuZG9iag0KDQo5IDAgb2JqDQo8PA0KL1R5cGUgL0ZvbnQNCi9TdWJ0eXBlIC9UeXBlMQ0KL05hbWUgL0YxDQovQmFzZUZvbnQgL0hlbHZldGljYQ0KL0VuY29kaW5nIC9XaW5BbnNpRW5jb2RpbmcNCj4+DQplbmRvYmoNCg0KMTAgMCBvYmoNCjw8DQovQ3JlYXRvciAoUmF2ZSBcKGh0dHA6Ly93d3cubmV2cm9uYS5jb20vcmF2ZVwpKQ0KL1Byb2R1Y2VyIChOZXZyb25hIERlc2lnbnMpDQovQ3JlYXRpb25EYXRlIChEOjIwMDYwMzAxMDcyODI2KQ0KPj4NCmVuZG9iag0KDQp4cmVmDQowIDExDQowMDAwMDAwMDAwIDY1NTM1IGYNCjAwMDAwMDAwMTkgMDAwMDAgbg0KMDAwMDAwMDA5MyAwMDAwMCBuDQowMDAwMDAwMTQ3IDAwMDAwIG4NCjAwMDAwMDAyMjIgMDAwMDAgbg0KMDAwMDAwMDM5MCAwMDAwMCBuDQowMDAwMDAxNTIyIDAwMDAwIG4NCjAwMDAwMDE2OTAgMDAwMDAgbg0KMDAwMDAwMjQyMyAwMDAwMCBuDQowMDAwMDAyNDU2IDAwMDAwIG4NCjAwMDAwMDI1NzQgMDAwMDAgbg0KDQp0cmFpbGVyDQo8PA0KL1NpemUgMTENCi9Sb290IDEgMCBSDQovSW5mbyAxMCAwIFINCj4+DQoNCnN0YXJ0eHJlZg0KMjcxNA0KJSVFT0YNCg==",
        mimeType: "application/pdf",
      },
      {
        fileName: "test.png",
        fileData:
          "iVBORw0KGgoAAAANSUhEUgAAABgAAAAYCAYAAADgdz34AAAABHNCSVQICAgIfAhkiAAAAAlwSFlzAAAApgAAAKYB3X3/OAAAABl0RVh0U29mdHdhcmUAd3d3Lmlua3NjYXBlLm9yZ5vuPBoAAANCSURBVEiJtZZPbBtFFMZ/M7ubXdtdb1xSFyeilBapySVU8h8OoFaooFSqiihIVIpQBKci6KEg9Q6H9kovIHoCIVQJJCKE1ENFjnAgcaSGC6rEnxBwA04Tx43t2FnvDAfjkNibxgHxnWb2e/u992bee7tCa00YFsffekFY+nUzFtjW0LrvjRXrCDIAaPLlW0nHL0SsZtVoaF98mLrx3pdhOqLtYPHChahZcYYO7KvPFxvRl5XPp1sN3adWiD1ZAqD6XYK1b/dvE5IWryTt2udLFedwc1+9kLp+vbbpoDh+6TklxBeAi9TL0taeWpdmZzQDry0AcO+jQ12RyohqqoYoo8RDwJrU+qXkjWtfi8Xxt58BdQuwQs9qC/afLwCw8tnQbqYAPsgxE1S6F3EAIXux2oQFKm0ihMsOF71dHYx+f3NND68ghCu1YIoePPQN1pGRABkJ6Bus96CutRZMydTl+TvuiRW1m3n0eDl0vRPcEysqdXn+jsQPsrHMquGeXEaY4Yk4wxWcY5V/9scqOMOVUFthatyTy8QyqwZ+kDURKoMWxNKr2EeqVKcTNOajqKoBgOE28U4tdQl5p5bwCw7BWquaZSzAPlwjlithJtp3pTImSqQRrb2Z8PHGigD4RZuNX6JYj6wj7O4TFLbCO/Mn/m8R+h6rYSUb3ekokRY6f/YukArN979jcW+V/S8g0eT/N3VN3kTqWbQ428m9/8k0P/1aIhF36PccEl6EhOcAUCrXKZXXWS3XKd2vc/TRBG9O5ELC17MmWubD2nKhUKZa26Ba2+D3P+4/MNCFwg59oWVeYhkzgN/JDR8deKBoD7Y+ljEjGZ0sosXVTvbc6RHirr2reNy1OXd6pJsQ+gqjk8VWFYmHrwBzW/n+uMPFiRwHB2I7ih8ciHFxIkd/3Omk5tCDV1t+2nNu5sxxpDFNx+huNhVT3/zMDz8usXC3ddaHBj1GHj/As08fwTS7Kt1HBTmyN29vdwAw+/wbwLVOJ3uAD1wi/dUH7Qei66PfyuRj4Ik9is+hglfbkbfR3cnZm7chlUWLdwmprtCohX4HUtlOcQjLYCu+fzGJH2QRKvP3UNz8bWk1qMxjGTOMThZ3kvgLI5AzFfo379UAAAAASUVORK5CYII=",
        mimeType: "image/png",
      },
      {
        fileName: "pdflocked (pass = 'test').pdf",
        fileData:
          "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CjcgMCBvYmoKPDwKL1R5cGUgL0ZvbnQKL1N1YnR5cGUgL1RydWVUeXBlCi9CYXNlRm9udCAvQkFBQUFBK0FyaWFsLUJvbGRNVAovRmlyc3RDaGFyIDAKL0xhc3RDaGFyIDExCi9XaWR0aHMgWzc1MCA3MjIgNjEwIDg4OSA1NTYgMjc3IDY2NiA2MTAgMzMzIDI3NyAyNzcgNTU2XQovRm9udERlc2NyaXB0b3IgOCAwIFIKL1RvVW5pY29kZSAxMSAwIFIKPj4KZW5kb2JqCjYgMCBvYmoKPDwKL0YxIDcgMCBSCj4+CmVuZG9iagoxMyAwIG9iagoxMzQKZW5kb2JqCjEyIDAgb2JqCjw8Ci9MZW5ndGggMTM0Ci9GaWx0ZXIgL0ZsYXRlRGVjb2RlCj4+CnN0cmVhbQroQBvujWrfu+u0Sk9TwkcaoAK1KuAKqiiwOwZ23NWqpoV2i6HkZ1YIeW6DtTvtMPGiYsKxySByCD9awbRoHw2iOYqNHVNQKImM7/gyHJixRC7pIOHj+9+Cz1NVzAo+YFs0YPTyDoBczmYyd0qksM/R61WLaSpCIDfBcJvqTljaGLeRHI9FLAplbmRzdHJlYW0KZW5kb2JqCjUgMCBvYmoKPDwKL1R5cGUgL1BhZ2UKL01lZGlhQm94IFswIDAgNTk1IDg0Ml0KL1Jlc291cmNlcyA8PAovRm9udCA2IDAgUgovUHJvY1NldCBbL1BERiAvVGV4dF0KPj4KL0NvbnRlbnRzIDEyIDAgUgovR3JvdXAgPDwKL1MgL1RyYW5zcGFyZW5jeQovQ1MgL0RldmljZVJHQgovSSB0cnVlCj4+Ci9QYXJlbnQgMyAwIFIKPj4KZW5kb2JqCjE1IDAgb2JqCjw8Ci9UaXRsZSA8NjgwMjkzMjQ1NkY4QTUzRUQyNUVFQkUxRDE0QTJFMDNCQTc4N0QyMzFCODM0QTczRDc0QTk4QTNFRDQ4PgovRGVzdCBbNSAwIFIgL1hZWiA1Ni43IDc3My4zIDBdCi9QYXJlbnQgMTQgMCBSCj4+CmVuZG9iagoxNCAwIG9iago8PAovQ291bnQgMQovRmlyc3QgMTUgMCBSCi9MYXN0IDE1IDAgUgo+PgplbmRvYmoKMyAwIG9iago8PAovVHlwZSAvUGFnZXMKL0tpZHMgWzUgMCBSXQovQ291bnQgMQo+PgplbmRvYmoKMiAwIG9iago8PAovVHlwZSAvQ2F0YWxvZwovUGFnZXMgMyAwIFIKL091dGxpbmVzIDE0IDAgUgo+PgplbmRvYmoKNCAwIG9iago8PAovQXV0aG9yIDxDRUREQ0I0RkVFNDk1RDgwMEUxMkFGNzk0NEE4RTM5NDIxMzY0N0NEOTlGMTMxQzIwNTIxRkMwNDVFOUQ2NjBGREI1NkI1Qjk1MUM3NDcwMzYwNkU4NDY3NjBEMzQ2QUU+Ci9DcmVhdG9yIDxDRUREQ0I1REVFNEQ1RDg4MEUwOEFGN0I0NEJGPgovQ3JlYXRpb25EYXRlIDw3NDE4RjkzQURFMDg2REQzM0M0RjlFMjk3MUZCRDBDRjBBNjk3NTk5QTlFMTE2PgovUHJvZHVjZXIgPDU5NkVBNDdDOEI2RjE5QTc+Ci9Nb2REYXRlIDw3NDE4RjkzQURDMEE2REQ1M0M0RjlFMjY3NEZGRDNDRTdCPgo+PgplbmRvYmoKeHJlZgowIDE2CjAwMDAwMDAwMDAgNjU1MzUgZg0KMDAwMDAwMDAxNSAwMDAwMCBuDQowMDAwMDEyNjEyIDAwMDAwIG4NCjAwMDAwMTI1NTUgMDAwMDAgbg0KMDAwMDAxMjY3OCAwMDAwMCBuDQowMDAwMDEyMTY2IDAwMDAwIG4NCjAwMDAwMTE5MDggMDAwMDAgbg0KMDAwMDAxMTcwMSAwMDAwMCBuDQowMDAwMDExMTU4IDAwMDAwIG4NCjAwMDAwMDAyNDQgMDAwMDAgbg0KMDAwMDAwMDIyMiAwMDAwMCBuDQowMDAwMDExMzU2IDAwMDAwIG4NCjAwMDAwMTE5NTkgMDAwMDAgbg0KMDAwMDAxMTkzOSAwMDAwMCBuDQowMDAwMDEyNDk3IDAwMDAwIG4NCjAwMDAwMTIzNTggMDAwMDAgbg0KdHJhaWxlcgo8PAovU2l6ZSAxNgovUm9vdCAyIDAgUgovRW5jcnlwdCAxIDAgUgovSW5mbyA0IDAgUgovSUQgWzxGN0Q3N0IzRDIyQjlGOTI4MjlENDlGRjVENzhCOEYyOD4gPEY1RUQ2NjhFM0Y1MkZDODJBQ0Q3NzY2NDFDMjJBMjQ1Pl0KPj4Kc3RhcnR4cmVmCjEyOTg0CiUlRU9GCg==",
        mimeType: "application/pdf",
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
        <div>
          <p className="font-bold">Document List</p>
          <div className="flex flex-col gap-[2px] w-full">
            {documents.map(async (doc, index) => {
              return (
                <div key={index} className="flex h-[50px] gap-4 items-center">
                  <p>{doc.fileName}</p>
                  <p
                    className="underline text-blue-900 cursor-pointer"
                    onClick={() => {
                      setCurrentPreview(doc);
                    }}
                  >
                    preview
                  </p>
                </div>
              );
            })}
            {currentPreview && (
              <div className="flex flex-col self-center items-center">
                <p className="font-bold">Document Preview</p>
                <div className="flex gap-4">
                  <p>{currentPreview.fileName}</p>
                  <p
                    className="underline text-blue-900 cursor-pointer"
                    onClick={() => {
                      setCurrentPreview(null);
                    }}
                  >
                    close
                  </p>
                </div>

                {currentPreview.mimeType === "application/pdf" ? (
                  <div className="w-[300px] max-h-[300px] overflow-y-auto">
                    <CustomizeProtectedViewExample
                      fileUrl={`data:${currentPreview.mimeType};base64,${currentPreview.fileData}`}
                    />
                  </div>
                ) : (
                  <img
                    src={`data:${currentPreview.mimeType};base64,${currentPreview.fileData}`}
                    alt="preview"
                    className="w-[300px] h-[300px]"
                  />
                )}
              </div>
            )}
          </div>
        </div>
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
      <Button label="Mock Callback" onClick={onMockClick} type="button" />
      <Button
        label="Mock Fail (Android only)"
        type="button"
        onClick={onMockFail}
      />
      <Button label="Submit" type="submit" />
      {documents.length > 0 && (
        <Button
          label="Clear"
          onClick={() => {
            setDocuments([]);
            setCurrentPreview(null);
          }}
        />
      )}
    </form>
  );
}
