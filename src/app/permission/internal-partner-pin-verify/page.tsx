"use client";

import usePinStore from "@/stores/pin";
import { useRouter } from "next/navigation";

type InternalPartnerPinVerifyForm = {
  webUrl: string;
};

export default function InternalPartnerPinVerify() {
  const router = useRouter();
  const authorizationCode = usePinStore((state) => state.authorizationCode);

  return (
    <div className="flex flex-col gap-[32px]">
      <p>
        <b>Authorization Code:</b> {authorizationCode ?? "no data"}
      </p>
    </div>
  );
}
