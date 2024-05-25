"use client";

import { useMutation } from "@tanstack/react-query";
import { DatePicker } from "antd";
import en from "antd/es/date-picker/locale/en_US";
import { AxiosError } from "axios";
import dayjs from "dayjs";
import buddhistEra from "dayjs/plugin/buddhistEra";
import { redirect, useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import CurrencyInput from "react-currency-input-field";
import { Controller, SubmitHandler, useForm } from "react-hook-form";
import { v4 as uuidv4 } from "uuid";
import openAPIService from "../https/openAPI/openAPIService";
import {
  GenerateDeeplinkOpenAPIForm,
  GenerateTokenRequest,
} from "../types/openAPI";
import Button from "./Button";

dayjs.extend(buddhistEra);

export default function FormPayment() {
  const router = useRouter();
  const randomRefId = uuidv4();

  const [errorDesc, setErrorDesc] = useState<string>("");

  const openPwP = (
    ppoaTnxRefId: string,
    callbackError: (errorCode: string, errorDescription: string) => void
  ) => {
    try {
      if (window.JSBridge) {
        // android
        window.bridge.openPwPCallbackError = callbackError;
        window.JSBridge.openPwP?.(ppoaTnxRefId);
      } else if (window.webkit) {
        // ios
        window.bridge.openPwPCallbackError = callbackError;
        const message = {
          name: "openPwP",
          ppoaTnxRefId: ppoaTnxRefId,
        };
        window.webkit.messageHandlers.observer.postMessage(message);
      }
    } catch (error) {
      console.log("openPwP kaboom");
      console.log(error);
    }
  };

  const { mutate: genToken, data: genTokenResponse } = useMutation({
    mutationFn: openAPIService.generateToken,
    onError: (error: AxiosError) => {
      console.error("Mutation error:", error);
      redirect(
        `/payment/error?code=${error.code}&description=${error.message}`
      );
    },
    onSuccess: (data) => {
      if (data.status === 200) {
        console.log("token success");
      }
    },
  });

  const { mutate: genOpenAPIDeeplink, data: deeplinkResponse } = useMutation({
    mutationFn: openAPIService.generateOpenAPIDeeplink,
    onError: (error: AxiosError) => {
      console.error("Mutation error111:", error);
      redirect(
        `/payment/error?code=${error.code}&description=${error.message}`
      );
    },
    onSuccess: (data) => {
      if (data.status === 200) {
        console.log("deeplink success");
        console.log("-form deeplink data");
        console.log(data);
      }
    },
  });

  const { handleSubmit, control, getValues } =
    useForm<GenerateDeeplinkOpenAPIForm>({
      defaultValues: {
        partnerTxnCreatedDt: dayjs().format(),
        paymentInfo: {
          paymentMethod: "KTB-PT",
          partnerTxnRef: randomRefId,
          ref1value: randomRefId,
          compCode: "",
        },
        additionalInfo: {
          additionalInfo1: "",
          additionalInfo2: "",
          additionalInfo3: "",
          additionalInfo4: "",
          additionalInfo5: "",
          additionalInfo6: "",
          additionalInfo7: "",
          additionalInfo8: "BACK_TO_MINIAPP",
          subMerchantName: "mock merchant name",
        },
        partnerInfo: {
          deeplink: `${process.env.NEXT_PUBLIC_WEBVIEW_BASE_URL}/payment/result?partnerTxnRef=${randomRefId}`,
        },
      },
    });

  const onSubmit: SubmitHandler<GenerateDeeplinkOpenAPIForm> = async () => {
    const tokenRequestBody: GenerateTokenRequest = {
      client_id: process.env.NEXT_PUBLIC_CLIENT_ID,
      client_secret: process.env.NEXT_PUBLIC_CLIENT_SECRET,
    };

    // get openAPI token
    // then call openAPI generate deeplink
    genToken(tokenRequestBody);
  };

  const dateTimeFormat = "YYYY-MM-DD HH:mm";

  // Component level locale
  const buddhistLocale: typeof en = {
    ...en,
    lang: {
      ...en.lang,
      fieldDateFormat: "BBBB-MM-DD",
      fieldDateTimeFormat: "BBBB-MM-DD HH:mm:ss",
      yearFormat: "BBBB",
      cellYearFormat: "BBBB",
    },
  };

  useEffect(() => {
    setErrorDesc("");
    if (genTokenResponse) {
      if (genTokenResponse.data.code == "0000") {
        console.log("use effect to deeplink");
        console.log(getValues());

        let form = getValues();

        if (form.txnSessionValidUntil) {
          form.txnSessionValidUntil = dayjs(form.txnSessionValidUntil).format();
        }

        if (process.env.NEXT_PUBLIC_OAPI_ENV == "uat") {
          form.partnerInfo.deeplink = `https://euro.promptpostdemo.com/paotang-init?partnerTxnRef=${form.paymentInfo.partnerTxnRef}`;

          // form.partnerInfo.deeplink = "https://euro.promptpostdemo.com/paotang-init?redirectTo=%2Fpaotang%2Ftransaction_result%3FpaymentId%3DT245KIUYGYMB7&destination=miniapp&miniAppUUID=b8fb4cf8-3313-4888-af74-90abe371b25d%22"

          if (form.additionalInfo) {
            form.additionalInfo.subMerchantName = undefined;
          }
        }

        genOpenAPIDeeplink({
          token: genTokenResponse.data.data.access_token,
          deeplinkForm: form,
        });
        return;
      }
      setErrorDesc(genTokenResponse.data.message);
    }
  }, [genOpenAPIDeeplink, genTokenResponse, getValues]);

  useEffect(() => {
    setErrorDesc("");
    if (deeplinkResponse) {
      if (deeplinkResponse.data.status) {
        setErrorDesc(deeplinkResponse.data.status.description ?? "");
      }
      if (deeplinkResponse.data.txnRefId) {
        console.log("trigger jsbridge");
        const ppoaTnxRefId = deeplinkResponse.data.txnRefId;

        openPwP(ppoaTnxRefId, (errorCode: string, errorDescription: string) => {
          redirect(`/error?code=${errorCode}&description=${errorDescription}`);
        });
      }
    }
  }, [deeplinkResponse]);

  return (
    /* "handleSubmit" will validate your inputs before invoking "onSubmit" */
    <form
      onSubmit={handleSubmit(onSubmit)}
      className="flex flex-col w-full h-screen min-h-[550px] py-[16px] gap-[32px]"
    >
      <div className="flex flex-col justify-between h-full">
        <div className="flex flex-col gap-[36px]">
          <h2 className="m-0">Set expiration time</h2>

          <div className="flex-1 w-full">
            <h3 className="m-0">Partner Transaction Ref</h3>
            <p className="m-0">{getValues("paymentInfo.partnerTxnRef")}</p>
          </div>

          <div className="flex-1 w-full">
            <h3 className="m-0">Select Date and Time</h3>
            <Controller
              name="txnSessionValidUntil"
              control={control}
              render={({ field: { onChange, value } }) => (
                <DatePicker
                  showTime
                  locale={buddhistLocale}
                  onChange={(e) => {
                    // console.log(dayjs(e).format());
                    // onChange(dayjs(e).format());
                    onChange(e);
                  }}
                  minDate={dayjs()}
                  format={dateTimeFormat}
                  value={value}
                />
              )}
            />
          </div>

          <div className="flex-1">
            <h3 className="m-0">Biller ID</h3>
            <Controller
              name="paymentInfo.billerId"
              control={control}
              render={({ field: { onChange, value } }) => (
                <input
                  value={value}
                  onChange={onChange}
                  className="border-[1px] rounded-[4px] pl-[8px] h-[30px]"
                  maxLength={15}
                ></input>
              )}
            />
          </div>

          <div className="flex-1">
            <h3 className="m-0">Comp Code</h3>
            <Controller
              name="paymentInfo.compCode"
              control={control}
              render={({ field: { onChange, value } }) => (
                <input
                  value={value}
                  onChange={onChange}
                  className="border-[1px] rounded-[4px] pl-[8px] h-[30px]"
                  maxLength={15}
                ></input>
              )}
            />
          </div>

          <div className="flex-1">
            <h3 className="m-0">Ref 1 value</h3>
            <Controller
              name="paymentInfo.ref1value"
              control={control}
              render={({ field: { onChange } }) => (
                <input
                  onChange={onChange}
                  className="border-[1px] rounded-[4px] pl-[8px] h-[30px]"
                  maxLength={15}
                ></input>
              )}
            />
          </div>

          <div className="flex-1">
            <h3 className="m-0">Total Amount</h3>
            <Controller
              name="paymentInfo.amount"
              control={control}
              render={({ field: { onChange, value } }) => (
                <CurrencyInput
                  value={value}
                  allowNegativeValue={false}
                  placeholder="00.00 บาท"
                  decimalsLimit={2}
                  decimalScale={2}
                  suffix=" บาท"
                  className="border-[1px] rounded-[4px] pl-[8px] h-[30px]"
                  onValueChange={(e) => {
                    onChange(Number(e));
                  }}
                />
              )}
            />
          </div>
        </div>
      </div>
      <div className="w-full flex flex-col gap-[16px]">
        {errorDesc ? <p className="text-red-700">{errorDesc}</p> : null}
        <input
          type="submit"
          className="h-[48px] text-[18px] font-semibold bg-blue-600 text-white border-0 rounded-[4px]"
          value="Checkout"
        />

        <Button
          label="Back"
          onClick={() => {
            router.push("/");
          }}
        />
      </div>
    </form>
  );
}
