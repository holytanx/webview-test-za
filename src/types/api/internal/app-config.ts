import { CommonApiResponse } from "@/types/commonApi";

export interface AppConfigResponse extends CommonApiResponse {
  data: {
    appUrl: string;
    appType: string;
    ptPassClientId: string;
    ptPassScope: string;
    cdiConsentWorkflowId: string;
    paymentClientId: string;
    enableClientIdConfig: boolean;
  };
}
