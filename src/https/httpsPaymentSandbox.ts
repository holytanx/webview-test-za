import axios from "axios";
import { handleError, handleSuccess, requestConfig } from "./axiosInterceptors";

const url = process.env.NEXT_PAYMENT_SANDBOX_BASE_URL;

export const axiosPaymentSandboxService = axios.create({
  baseURL: url,
  headers: {
    "content-type": "application/json",
  },
});

axiosPaymentSandboxService.interceptors.request.use(requestConfig, handleError);

axiosPaymentSandboxService.interceptors.response.use(
  handleSuccess,
  handleError
);
