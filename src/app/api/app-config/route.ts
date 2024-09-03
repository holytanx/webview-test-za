import { AppConfigResponse } from "@/types/api/internal/app-config";

export async function POST() {
  console.log("Starting to get app config");

  const response: AppConfigResponse = {
    code: "0000",
    message: "",
    data: {
      appType: process.env.APP_TYPE ?? "no data (ENV:APP_TYPE)",
      appUrl: process.env.APP_URL ?? "no data (ENV:APP_URL)",
      ptPassClientId:
        process.env.PT_PASS_CLIENT_ID ?? "no data (ENV:PT_PASS_CLIENT_ID)",
      ptPassScope: process.env.PT_PASS_SCOPE ?? "no data (ENV:PT_PASS_SCOPE)",
      cdiConsentWorkflowId:
        process.env.CDI_CONSENT_WORKFLOW_ID ??
        "No data (ENV:CDI_CONSENT_WORKFLOW_ID)",
      paymentClientId: process.env.CLIENT_ID ?? "No data (ENV:CLIENT_ID)",
      enableClientIdConfig: process.env.ENABLE_CLIENT_ID_CONFIG == "true" ? true : false,
    },
  };
  console.log("Get app config successfully " + JSON.stringify(response));
  return Response.json(response);
}
