import { AxiosError, AxiosResponse, InternalAxiosRequestConfig } from "axios";

export const requestConfig = (config: InternalAxiosRequestConfig) => {
  return config;
};

export const handleSuccess = (response: AxiosResponse) => {
  return response;
};

export const handleError = (error: AxiosError) => {
  return Promise.reject(error);
};
