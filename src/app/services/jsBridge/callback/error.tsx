import { useRouter } from "next/router";

export const useHandleErrorJSBridge = (
  errorCode: string,
  errorDescription: string
) => {
  const router = useRouter();

  router.push(`/error?errorCode=${errorCode}`);
};
