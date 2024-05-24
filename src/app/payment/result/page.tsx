/* eslint-disable react/no-unescaped-entities */
"use client";
import Button from "@/components/Button";
import openAPIService from "@/https/openAPI/openAPIService";
import {
  GenerateTokenRequest,
  InquiryTransactionOpenAPIRequest,
} from "@/types/openAPI";
import { useMutation } from "@tanstack/react-query";
import { useRouter, useSearchParams } from "next/navigation";
import { useEffect, useState } from "react";

export default function PaymentResult() {
  const [isMounted, setIsMounted] = useState(false);
  useEffect(() => {
    setIsMounted(true);
  }, []);

  useEffect(() => {
    window.bridge = {
      openPwPCallbackError: null,
    };
  }, []);

  const searchParams = useSearchParams();
  const router = useRouter();

  const { mutate: genToken, data: genTokenResponse } = useMutation({
    mutationFn: openAPIService.generateToken,
    onError: (error) => {
      console.error("Mutation error:", error);
    },
    onSuccess: (data) => {
      if (data.status === 200) {
        console.log("token success");
      }
    },
  });

  const {
    mutate: inquiryTransaction,
    data: inquiryData,
    status: apiStatus,
  } = useMutation({
    mutationFn: openAPIService.inquiryOpenAPITransaction,
    onError: (error) => {
      console.error("Mutation error:", error);
    },
    onSuccess: (data) => {
      if (data.status === 200) {
        console.log("inquiry success");
        console.log(data.data.txnStatus);
      }
    },
  });

  useEffect(() => {
    const tokenRequestBody: GenerateTokenRequest = {
      client_id: process.env.NEXT_PUBLIC_CLIENT_ID,
      client_secret: process.env.NEXT_PUBLIC_CLIENT_SECRET,
    };
    genToken(tokenRequestBody);
  }, [genToken]);

  useEffect(() => {
    if (genTokenResponse) {
      if (genTokenResponse.data.code == "0000") {
        console.log("trigger after get token");

        const inquiryRequest: InquiryTransactionOpenAPIRequest = {
          token: genTokenResponse.data.data.access_token,
          partnerTransactionParam: searchParams.get("partnerTxnRef"),
        };

        inquiryTransaction(inquiryRequest);
      }
    }
  }, [genTokenResponse, inquiryTransaction, searchParams]);

  if (!isMounted) {
    return null;
  }
  if (apiStatus == "pending" || apiStatus == "idle") {
    return (
      <div className="h-screen w-full flex justify-center items-center">
        <p>Loading</p>
      </div>
    );
  }
  return (
    <div className="h-full px-[20px]">
      {apiStatus == "success" ? (
        <div className="w-full h-screen flex flex-col justify-center items-center gap-[32px]">
          {inquiryData.data.txnStatus == "SUCCESS" ? (
            <div className="flex flex-col justify-center items-center">
              <h2 className="m-0 text-green-700">Transfer Success</h2>
              <p>
                Your payment is {inquiryData.data.paymentInfo.amount.toFixed(2)}
              </p>
              <p>
                partner transaction reference:{" "}
                {searchParams.get("partnerTxnRef")}
              </p>
            </div>
          ) : inquiryData.data.txnStatus == "FAIL" ? (
            <div className="flex flex-col justify-center items-center">
              <h2 className="m-0 text-red-700">Failure to pay</h2>
              <p>Payment failed, please try again.</p>
            </div>
          ) : (
            <div className="flex flex-col justify-center items-center">
              <h2 className="m-0 text-blue-700">IN PROGRESS</h2>
              <p>
                You shouldn't reached this part. Please contact mobile
                developer.
              </p>
            </div>
          )}
          <Button
            className="w-full"
            label="Return to home"
            onClick={() => {
              router.push(`/payment`);
            }}
          />
        </div>
      ) : (
        <p>idle/error</p>
      )}
    </div>
  );
}
