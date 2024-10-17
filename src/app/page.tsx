"use client";

import { useRouter } from "next/navigation";
import Button from "../components/Button";
import { unstable_noStore as noStore } from "next/cache";
import appConfigService from "@/https/appConfig/appConfigService";
import { useQuery } from "@tanstack/react-query";

export default function Home() {
  noStore();
  const router = useRouter();

  const appConfig = useQuery({
    queryKey: ["appConfig"],
    queryFn: appConfigService.getAppConfig,
  });

  if (appConfig.isLoading) {
    return <div>Loading...</div>;
  }

  if (appConfig.isError) {
    return <div>Error: {(appConfig.error as Error).message}</div>;
  }

  return (
    <div className="flex flex-col gap-[24px] py-[16px] h-screen justify-center">
      <Button
        label="Payment"
        onClick={() => {
          router.push("/payment");
        }}
      />
      <Button
        label="Permission"
        onClick={() => {
          router.push("/permission");
        }}
      />
      <Button
        label="Event listener"
        onClick={() => {
          router.push("/event-listener");
        }}
      />
      <Button
        label="Test Delay Loading"
        onClick={() => {
          router.push("/delay");
        }}
      />

      <div className="w-full">
        <p className=" text-right">env: {appConfig.data?.data.appType}</p>
      </div>
    </div>
  );
}
