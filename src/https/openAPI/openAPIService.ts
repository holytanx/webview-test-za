import {
  GenerateDeeplinkOpenAPIRequest,
  GenerateDeeplinkOpenAPIResponse,
  GenerateTokenRequest,
  GenerateTokenResponse,
  InquiryTransactionOpenAPIRequest,
  InquiryTransactionOpenAPIResponse,
} from "../../types/openAPI";
import { axiosOpenAPITokenService, axiosOpenAPIService } from "../httpsOpenAPI";

class OpenAPIService {
  generateToken(payload: GenerateTokenRequest) {
    return axiosOpenAPITokenService.post<GenerateTokenResponse>(
      `/genToken`,
      payload,
      {}
    );
  }
  generateOpenAPIDeeplink(payload: GenerateDeeplinkOpenAPIRequest) {
    return axiosOpenAPIService.post<GenerateDeeplinkOpenAPIResponse>(
      `/genDeeplink`,
      payload.deeplinkForm,
      {
        headers: {
          Authorization: `Bearer ${payload.token}`,
        },
      }
    );
  }

  inquiryOpenAPITransaction(payload: InquiryTransactionOpenAPIRequest) {
    return axiosOpenAPIService.post<InquiryTransactionOpenAPIResponse>(
      // `pwp/v1/open-api/payment/inquiry/37782a3c-d049-43ad-83a3-b6ba12f40850`, //success
      // `pwp/v1/open-api/payment/inquiry/55258363-c0fb-4cbc-98ff-feec3dd19d5e`, //fail
      // `pwp/v1/open-api/payment/inquiry/${localStorage.getItem("txnRefId")}`,
      `${window.location.origin}/payment/inquiryTxn/${payload.partnerTransactionParam}`,
      // localStorage.getItem("txnRefId"),
      {},
      {
        headers: {
          Authorization: `Bearer ${payload.token}`,
        },
      }
    );
  }
}

export default new OpenAPIService();
