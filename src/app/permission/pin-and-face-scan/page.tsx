"use client";

import Button from "@/components/Button";
import usePinAndFaceScanStore from "@/stores/faceScan";
import { useRouter } from "next/navigation";

export default function PinAndFaceScan() {
  const router = useRouter();
  const authorizationCode = usePinAndFaceScanStore(
    (state) => state.authorizationCode
  );
  return (
    <div className="flex flex-col gap-[32px]">
      <p>
        <b>Authorization Code:</b> {authorizationCode ?? "no data"}
      </p>
    </div>
  );
}
