import { CommonApiResponse } from "@/types/commonApi";

export interface ExchangeTokenRequest {
  client_id: string;
  client_secret: string;
  code: string;
  scope: string;
}

export interface ExchangeTokenResponse extends CommonApiResponse {
  data: {
    access_token: string;
  };
}
