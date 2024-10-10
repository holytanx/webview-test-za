import {
  ExchangeTokenRequest,
  ExchangeTokenResponse,
} from "@/types/api/internal/exchange-token";
import {
  GenerateDeeplinkOpenAPIRequest,
  GenerateDeeplinkOpenAPIResponse,
  GenerateTokenRequest,
  GenerateTokenResponse,
  InquiryTransactionOpenAPIRequest,
  InquiryTransactionOpenAPIResponse,
} from "../../types/openAPI";
import { httpClient } from "../httpClient";
import {
  GetCustomerProfileRequest,
  GetCustomerProfileResponse,
} from "@/types/api/internal/get-customer-profile";

class OpenAPIService {
  generateToken(req: { clientId: string; clientSecret?: string }) {
    return httpClient.post<GenerateTokenResponse>(
      `/api/oapi/payment/generate-token`,
      {
        clientId: req.clientId,
        clientSecret: req.clientSecret,
      }
    );
  }
  generateOpenAPIDeeplink(payload: GenerateDeeplinkOpenAPIRequest) {
    const defaultRoute = `/api/oapi/payment/generate-deeplink`
    return httpClient.post<GenerateDeeplinkOpenAPIResponse>(
      payload.skipFacade ? `${defaultRoute}?skipFacade=true` : defaultRoute,
      payload.deeplinkForm,
      {
        headers: {
          Authorization: `Bearer ${payload.token}`,
        },
      }
    );
  }

  inquiryOpenAPITransaction(payload: InquiryTransactionOpenAPIRequest) {
    return httpClient.post<InquiryTransactionOpenAPIResponse>(
      `/api/oapi/payment/inquiry-transaction/${payload.partnerTransactionParam}`,
      {},
      {
        headers: {
          Authorization: `Bearer ${payload.token}`,
        },
      }
    );
  }

  exchangeToken = async (
    req: ExchangeTokenRequest
  ): Promise<ExchangeTokenResponse> => {
    const res = await httpClient.post<ExchangeTokenResponse>(
      "/api/oapi/pt-pass/exchange-token",
      req
    );

    if (res.status !== 200) {
      throw new Error("Failed to get customer profile");
    }

    if (res.data.code !== "0000") {
      throw new Error(res.data.message);
    }

    return res.data;
  };

  getCustomerProfile = async (
    req: GetCustomerProfileRequest
  ): Promise<GetCustomerProfileResponse> => {
    const res = await httpClient.post<GetCustomerProfileResponse>(
      "/api/oapi/pt-pass/get-customer-profile",
      null,
      {
        headers: {
          Authorization: `Bearer ${req.access_token}`,
        },
      }
    );

    if (res.status !== 200) {
      throw new Error("Failed to get customer profile");
    }

    if (res.data.code !== "0000") {
      throw new Error(res.data.message);
    }

    return res.data;
  };
}

const openAPIServiceInstance = new OpenAPIService();
export default openAPIServiceInstance;
