"use client"
import Button from "@/app/components/Button";
import usePaotangPassStore from "@/app/stores/paotangPass";
import { useRouter } from "next/navigation";

export default function InitAuthCallback() {
  const router = useRouter();
  const authorizationCode = usePaotangPassStore(
    (state) => state.authorizationCode
  );
  return (
    <div className="flex flex-col gap-[32px]">
      <div className="text-center text-xl font-bold">Init Auth Callback</div>

      <p>
        <b>Authorization Code:</b> {authorizationCode ?? "no data"}
      </p>

      <Button
        className="w-full"
        label="Back"
        onClick={() => {
          router.push("/permission");
        }}
      />
    </div>
  );
}
