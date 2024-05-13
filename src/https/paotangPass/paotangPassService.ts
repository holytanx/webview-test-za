import {
  ExchangeTokenRequest,
  ExchangeTokenResponse,
  GetCustomerProfileRequest,
  GetCustomerProfileResponse,
} from "../../types/paotangPass";
import paotangPassService from "../httpsPaotangPass";

export const exchangeToken = async (
  req: ExchangeTokenRequest
): Promise<ExchangeTokenResponse> => {
  const res = await paotangPassService.post<ExchangeTokenResponse>(
    // "/v1/paotangpass/customer-utility/exchange-token",
    "/oauth2/token",
    req
  );
  return res.data;
};

export const getCustomerProfile = async (
  req: GetCustomerProfileRequest
): Promise<GetCustomerProfileResponse> => {
  const res = await paotangPassService.post<GetCustomerProfileResponse>(
    "/v1/paotangpass/customer-utility/get-customer-profile",
    req
  );
  return res.data;
};

export const exchangeTokenStatus = async (
  req: ExchangeTokenRequest
): Promise<number> => {
  const res = await paotangPassService.post<number>(
    // "/v1/paotangpass/customer-utility/exchange-token",
    "/oauth2/token",
    req
  );
  return res.status;
};
