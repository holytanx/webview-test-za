import { AppConfigResponse } from "@/types/api/internal/app-config";

export async function POST() {
  console.log("Starting to get app config");

  const response: AppConfigResponse = {
    code: "0000",
    message: "",
    data: {
      appType: process.env.APP_TYPE ?? "no data",
      appUrl: process.env.APP_URL ?? "no data",
      ptPassClientId: process.env.PT_PASS_CLIENT_ID ?? "no data",
      ptPassScope: process.env.PT_PASS_SCOPE ?? "no data",
    },
  };
  console.log("Get app config successfully " + JSON.stringify(response));
  return Response.json(response);
}
