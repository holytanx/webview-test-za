import { CommonApiResponse } from "@/types/commonApi";

export interface GetCustomerProfileRequest {
  access_token: string;
}

export interface GetCustomerProfileResponse extends CommonApiResponse {
  data: {
    cid: string;
    mobileNo: string;
    email: string;
  };
}
