"use client";

import appConfigService from "@/https/appConfig/appConfigService";
import { openPayment, openPwP } from "@/services/jsBridge/core/payment";
import { useMutation, useQuery } from "@tanstack/react-query";
import {
  Button,
  Checkbox,
  DatePicker,
  Divider,
  Input,
  InputNumber,
  Switch,
} from "antd";
import en from "antd/es/date-picker/locale/en_US";
import { AxiosError } from "axios";
import dayjs from "dayjs";
import buddhistEra from "dayjs/plugin/buddhistEra";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { Controller, SubmitHandler, useForm } from "react-hook-form";
import { v4 as uuidv4 } from "uuid";
import openAPIService from "../https/openAPI/openAPIService";
import { GenerateDeeplinkOpenAPIForm } from "../types/openAPI";

dayjs.extend(buddhistEra);

type PaymentProps = {
  paymentMethod: "openPwP" | "openPayment";
};

export default function FormPayment({ paymentMethod }: PaymentProps) {
  const router = useRouter();
  const randomRefId = uuidv4();

  const [isClient, setIsClient] = useState(false);
  const [errorCode, setErrorCode] = useState<string>("");
  const [errorDesc, setErrorDesc] = useState<string>("");
  const [useGWallet, setUseGWallet] = useState<boolean>(false);
  const [miniappUUID, setMiniappUUID] = useState<string>("");

  const [clientId, setClientId] = useState<string>("");
  const [clientSecret, setClientSecret] = useState<string>("");

  const [openWithTxnRefId, setOpenWithTxnRefId] = useState<boolean>(false);
  const [txnRefId, setTxnRefId] = useState<string>("");
  const [skipFacade, setSkipFacade] = useState<boolean>(false);

  const {
    mutate: genToken,
    data: genTokenResponse,
    isPending: isLoadinggenGenToken,
  } = useMutation({
    mutationFn: openAPIService.generateToken,
    onError: (error: AxiosError) => {
      console.error("Mutation error:", error);
      router.push(
        `/payment/error?code=${error.code}&description=${error.message}`
      );
    },
    onSuccess: (data) => {
      if (data.status === 200) {
        console.log("token success");
      }
    },
  });

  const appConfig = useQuery({
    queryKey: ["appConfig"],
    queryFn: appConfigService.getAppConfig,
  });

  const {
    mutate: genOpenAPIDeeplink,
    data: deeplinkResponse,
    isPending: isLoadingGenDeeplink,
  } = useMutation({
    mutationFn: openAPIService.generateOpenAPIDeeplink,
    onError: (error: AxiosError) => {
      console.error("Mutation error111:", error);
      router.push(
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

  const genRefValue = (length: number) => {
    let ref = Date.now().toString();

    if (ref.length > length) {
      return ref.slice(0, length);
    }

    if (ref.length < length) {
      return ref + "0".repeat(length - ref.length);
    }

    return ref;
  };

  const { handleSubmit, control, getValues, setValue } =
    useForm<GenerateDeeplinkOpenAPIForm>({
      defaultValues: {
        partnerTxnCreatedDt: dayjs().format(),
        paymentInfo: {
          paymentMethod: "KTB-PT",
          partnerTxnRef: randomRefId,
          ref1value: genRefValue(13),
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
          deeplink: `/payment/result?partnerTxnRef=${randomRefId}`,
          deeplinkUnsuccess: `/payment/deeplink-unsuccess?partnerTxnRef=${randomRefId}`,
        },
      },
    });

  const onSubmit: SubmitHandler<GenerateDeeplinkOpenAPIForm> = async () => {
    // get openAPI token
    // then call openAPI generate deeplink

    sessionStorage.setItem(
      "2leggedCredentials",
      JSON.stringify({ clientId, clientSecret })
    );
    genToken({
      clientId: clientId,
      clientSecret: clientSecret,
    });
  };

  const onJSBridgePayment = (refId: string) => {
    switch (paymentMethod) {
      case "openPwP":
        openPwP(refId, (errorCode: string, errorDescription: string) => {
          router.push(
            `/payment/error?code=${errorCode}&description=${errorDescription}`
          );
        });
        break;
      case "openPayment":
        openPayment(refId, (errorCode: string, errorDescription: string) => {
          router.push(
            `/payment/error?code=${errorCode}&description=${errorDescription}`
          );
        });
      default:
        break;
    }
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
    setErrorCode("");
    setErrorDesc("");
    if (genTokenResponse) {
      if (genTokenResponse.data.code == "0000") {
        console.log("use effect to deeplink");
        console.log(getValues());

        let form = getValues();

        if (form.txnSessionValidUntil) {
          form.txnSessionValidUntil = dayjs(form.txnSessionValidUntil).format();
        }

        genOpenAPIDeeplink({
          token: genTokenResponse.data.data.access_token,
          skipFacade: skipFacade,
          deeplinkForm: {
            ...form,
            paymentInfo: {
              ...form.paymentInfo,
              amount: Number(form.paymentInfo.amount),
            },
            partnerInfo: {
              ...form.partnerInfo,
              deeplink: `${appConfig.data?.data.appUrl}${form.partnerInfo.deeplink}&miniAppUUID=${miniappUUID}&destination=miniapp&clientId=${clientId}&clientSecret=${clientSecret}`,
              deeplinkUnsuccess: `${appConfig.data?.data.appUrl}${form.partnerInfo.deeplinkUnsuccess}&miniAppUUID=${miniappUUID}&destination=miniapp&clientId=${clientId}&clientSecret=${clientSecret}`,
            },
          },
        });

        return;
      }
      setErrorCode(genTokenResponse.data.code);
      setErrorDesc(genTokenResponse.data.message);
    }
  }, [genOpenAPIDeeplink, genTokenResponse]);

  useEffect(() => {
    setErrorCode("");
    setErrorDesc("");
    if (deeplinkResponse) {
      if (deeplinkResponse.data.status) {
        setErrorCode(deeplinkResponse.data.status.code ?? "");
        setErrorDesc(deeplinkResponse.data.status.description ?? "");
      }
      if (deeplinkResponse.data.txnRefId) {
        console.log("trigger jsbridge");
        const ppoaTxnRefId = deeplinkResponse.data.txnRefId;

        console.log("ppoaTxnRefId", ppoaTxnRefId);

        onJSBridgePayment(ppoaTxnRefId);
      }
    }
  }, [deeplinkResponse, router]);

  useEffect(() => {
    setValue("additionalInfo.additionalInfo7", useGWallet ? "GWallet" : "");
  }, [setValue, useGWallet]);

  useEffect(() => {
    setIsClient(true);
  }, []);

  useEffect(() => {
    if (appConfig.data) {
      setClientId(appConfig.data.data.paymentClientId);
    }
  }, [appConfig.data]);

  if (!isClient) {
    return null;
  }

  if (appConfig.isLoading) {
    return <div>Loading...</div>;
  }

  if (appConfig.isError) {
    return <div>Error: {(appConfig.error as Error).message}</div>;
  }

  const generateDeeplinkForm = () => {
    return (
      <>
        <div className="flex flex-col justify-between">
          <div className="flex flex-col gap-[36px]">
            <p className="font-bold">Deeplink info</p>
            <div className="flex-1">
              <h3 className="m-0">Partner Transaction Ref</h3>
              <Controller
                name="paymentInfo.partnerTxnRef"
                control={control}
                render={({ field }) => <Input {...field} allowClear />}
              />
            </div>

            <div className="flex-1">
              <h2 className="m-0">Set expiration time</h2>
              <Controller
                name="txnSessionValidUntil"
                control={control}
                render={({ field }) => (
                  <DatePicker
                    placeholder="if not set, will use default 15 minutes"
                    style={{ width: "100%" }}
                    showTime
                    locale={buddhistLocale}
                    minDate={dayjs()}
                    format={dateTimeFormat}
                    {...field}
                    placement="bottomRight"
                  />
                )}
              />
            </div>

            <div className="flex-1">
              <h3 className="m-0">Biller ID</h3>
              <Controller
                name="paymentInfo.billerId"
                control={control}
                render={({ field }) => <Input {...field} allowClear />}
              />
            </div>

            <div className="flex-1">
              <h3 className="m-0">Comp Code</h3>
              <Controller
                name="paymentInfo.compCode"
                control={control}
                render={({ field }) => <Input {...field} allowClear />}
              />
            </div>

            <div className="flex-1">
              <h3 className="m-0">Ref 1 value</h3>
              <Controller
                name="paymentInfo.ref1value"
                control={control}
                render={({ field }) => <Input {...field} allowClear />}
              />
            </div>

            <div className="flex-1">
              <h3 className="m-0">Ref 2 value</h3>
              <Controller
                name="paymentInfo.ref2value"
                control={control}
                render={({ field }) => <Input {...field} allowClear />}
              />
            </div>

            <div className="flex-1">
              <h3 className="m-0">Ref 3 value</h3>
              <Controller
                name="paymentInfo.ref3value"
                control={control}
                render={({ field }) => <Input {...field} allowClear />}
              />
            </div>

            <div className="flex-1">
              <h3 className="m-0">Ref 4 value</h3>
              <Controller
                name="paymentInfo.ref4value"
                control={control}
                render={({ field }) => <Input {...field} allowClear />}
              />
            </div>

            <div className="flex-1 w-full">
              <h3 className="m-0">Total Amount</h3>
              <Controller
                name="paymentInfo.amount"
                control={control}
                render={({ field }) => (
                  <InputNumber
                    style={{ width: "100%" }}
                    className="border-[1px] rounded-[4px] pl-[8px] h-[30px]"
                    type="number"
                    {...field}
                  />
                )}
              />
            </div>

            <div className="flex-1 flex gap-[16px]">
              <Switch
                value={useGWallet}
                onChange={(e) => {
                  setUseGWallet(e);
                }}
              />
              <h3 className="m-0">G wallet</h3>
            </div>
            <Divider />

            <p className="font-bold">Config</p>

            {appConfig.data?.data.enableClientIdConfig ? (
              <>
                <div className="flex-1 w-full">
                  <h3 className="m-0">Client Id</h3>
                  <Input
                    placeholder="2 legged client id"
                    value={clientId}
                    onChange={(e) => {
                      setClientId(e.target.value);
                    }}
                    allowClear
                  />
                </div>

                <div className="flex-1 w-full">
                  <h3 className="m-0">Client Secret</h3>
                  <Input
                    placeholder="2 legged client secret. Required if not using default client id"
                    value={clientSecret}
                    onChange={(e) => {
                      setClientSecret(e.target.value);
                    }}
                    allowClear
                  />
                </div>
              </>
            ) : null}

            <div className="flex-1 w-full">
              <h3 className="m-0">Mini App UUID</h3>
              <Input
                placeholder="Mini App UUID used for redirect to mini app after payment success"
                value={miniappUUID}
                onChange={(e) => {
                  setMiniappUUID(e.target.value);
                }}
              />
            </div>
            <div className="flex-1 w-full">
              <Checkbox
                checked={skipFacade}
                onChange={(e) => setSkipFacade(!skipFacade)}
              >
                Skip Facade (For SIT)
              </Checkbox>
            </div>
          </div>
        </div>
      </>
    );
  };

  const openWithTxnRefIdForm = () => {
    return (
      <>
        <div className="flex flex-col justify-between">
          <div className="flex flex-col gap-[36px]">
            <h2 className="m-0">Open with txnRefId</h2>

            <div className="flex-1">
              <h3 className="m-0">Transaction Reference ID</h3>
              <Input
                value={txnRefId}
                onChange={(e) => {
                  setTxnRefId(e.target.value);
                }}
                allowClear
                placeholder="txnRefId"
              />
            </div>
          </div>
        </div>
      </>
    );
  };

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className="flex flex-col w-full min-h-[550px] py-[16px] gap-[32px]"
    >
      {openWithTxnRefId ? openWithTxnRefIdForm() : generateDeeplinkForm()}

      <div className="w-full flex flex-col gap-[16px]">
        <div>
          {errorCode ? (
            <p>
              errorCode:
              <span className="text-red-700"> {errorCode}</span>
            </p>
          ) : null}
          {errorDesc ? (
            <p>
              errorDescription:
              <span className="text-red-700">{errorDesc}</span>
            </p>
          ) : null}
        </div>
        {openWithTxnRefId ? (
          <Button
            type="primary"
            onClick={() => {
              onJSBridgePayment(txnRefId);
            }}
          >
            Open payment flow
          </Button>
        ) : (
          <Button
            type="primary"
            htmlType="submit"
            loading={isLoadinggenGenToken || isLoadingGenDeeplink}
          >
            Checkout
          </Button>
        )}
        <Button
          loading={isLoadinggenGenToken || isLoadingGenDeeplink}
          onClick={() => {
            setOpenWithTxnRefId(!openWithTxnRefId);
          }}
        >
          {openWithTxnRefId
            ? "Back to generate deeplink"
            : "Open payment flow with txnRefId"}
        </Button>
        <Divider />
        <Button
          onClick={() => {
            router.push("/");
          }}
        >
          Back
        </Button>
      </div>
    </form>
  );
}
