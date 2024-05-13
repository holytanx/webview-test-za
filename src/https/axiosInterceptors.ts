// import { useModalStore } from "../store/modal";
// import { useSessionStore } from "@/store/session";
// import { CommonApiResponse } from "../types/commonApi";
import { AxiosError, AxiosResponse, InternalAxiosRequestConfig } from "axios";

export const requestConfig = (config: InternalAxiosRequestConfig) => {
  return config;
};

export const handleSuccess = (response: AxiosResponse) => {
  // const commonResponse: CommonApiResponse = response.data;
  // if (commonResponse.code === "MP401") {
  //   useModalStore.getState().openCommonModal1Btn({
  //     title: "common_popup_error_session_expired_header",
  //     description: "common_popup_error_session_expired_description",
  //     btnTitle: "common_popup_error_session_expired_btn",
  //     btnFunc: () => {
  //       useModalStore.getState().closeCommonModal1Btn();
  //       // useSessionStore.getState().logout();
  //     },
  //   });
  // }
  return response;
};

export const handleError = (error: AxiosError) => {
  // useModalStore.getState().openCommonModal1Btn({
  //   title: "common_popup_error_something_went_wrong_header",
  //   description: "common_popup_error_something_went_wrong_description",
  //   btnTitle: "common_popup_error_something_went_wrong_btn",
  //   btnFunc: () => {
  //     useModalStore.getState().closeCommonModal1Btn();
  //     if (window.location.pathname !== "/login/") {
  //       window.location.reload();
  //     }
  //   },
  // });

  return Promise.reject(error);
};
