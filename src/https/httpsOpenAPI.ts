import axios from "axios";
import { handleError, handleSuccess, requestConfig } from "./axiosInterceptors";

const url = process.env.NEXT_PUBLIC_WEBVIEW_BASE_URL;

export const axiosOpenAPIService = axios.create({
  baseURL: `${url}/payment`,
  headers: {
    "content-type": "application/json",
  },
});

axiosOpenAPIService.interceptors.request.use(requestConfig, handleError);

axiosOpenAPIService.interceptors.response.use(handleSuccess, handleError);

export const axiosOpenAPITokenService = axios.create({
  baseURL: `${url}/payment`,
  headers: {
    "content-type": "application/x-www-form-urlencoded",
  },
});

axiosOpenAPITokenService.interceptors.request.use(requestConfig, handleError);

axiosOpenAPITokenService.interceptors.response.use(handleSuccess, handleError);
