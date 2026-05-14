"use client";

import { useRouter } from "next/navigation";
import Button from "../components/Button";
import { unstable_noStore as noStore } from "next/cache";
import appConfigService from "@/https/appConfig/appConfigService";
import { useQuery } from "@tanstack/react-query";

export default function Home() {
  const appMenu: AppMenu[] = [
    {
      label: "Payment",
      onClick: () => {
        router.push("/payment");
      },
    },
    {
      label: "Permission",
      onClick: () => {
        router.push("/permission");
      },
    },
    {
      label: "Event listener",
      onClick: () => {
        router.push("/event-listener");
      },
    },
    {
      label: "Native Context",
      onClick: () => {
        router.push("/native-context");
      },
    },
    {
      label: "Universal JSbridge",
      onClick: () => {
        router.push("/universal-jsbridge");
      },
    },
  ];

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
    <div className="h-screen flex flex-col gap-[24px] justify-center">
      {appMenu.map((menu) => (
        <Button key={menu.label} label={menu.label} onClick={menu.onClick} />
      ))}
    </div>
  );
}
