import {
  GenerateDeeplinkRequest,
  GenerateDeeplinkResponse,
} from "../../types/paymentSandbox";
import { axiosPaymentSandboxService } from "../httpsPaymentSandbox";

class PaymentSandboxService {
  generateDeeplink(payload: GenerateDeeplinkRequest) {
    return axiosPaymentSandboxService.post<GenerateDeeplinkResponse>(
      "/api/v1/payment-sandbox/deeplink",
      payload,
      {}
    );
  }
}

export default new PaymentSandboxService();
