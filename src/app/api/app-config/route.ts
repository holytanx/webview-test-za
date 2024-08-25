import { AppConfigResponse } from "@/types/api/internal/app-config";

export async function GET() {
  const response: AppConfigResponse = {
    code: "0000",
    message: "",
    data: {
      appUrl: process.env.APP_URL ?? "no data",
      appType: process.env.APP_TYPE ?? "no data",
      ptPassClientId: process.env.PT_PASS_CLIENT_ID ?? "no data",
      ptPassScope: process.env.PT_PASS_SCOPE ?? "no data",
    },
  };

  return Response.json(response);
}
