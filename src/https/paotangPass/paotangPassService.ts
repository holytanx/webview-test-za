// import {
//   ExchangeTokenRequest,
//   ExchangeTokenResponse,
// } from "@/types/api/internal/exchange-token";
// import paotangPassService from "../httpsPaotangPass";
// import {
//   GetCustomerProfileRequest,
//   GetCustomerProfileResponse,
// } from "@/types/api/internal/get-customer-profile";

// export const exchangeToken = async (
//   req: ExchangeTokenRequest
// ): Promise<ExchangeTokenResponse> => {
//   const res = await paotangPassService.post<ExchangeTokenResponse>(
//     "/oauth2/token",
//     req
//   );
//   return res.data;
// };

// export const getCustomerProfile = async (
//   req: GetCustomerProfileRequest
// ): Promise<GetCustomerProfileResponse> => {
//   const res = await paotangPassService.post<GetCustomerProfileResponse>(
//     "/v1/paotangpass/customer-utility/get-customer-profile",
//     null,
//     {
//       headers: {
//         Authorization: `Bearer ${req.access_token}`,
//       },
//     }
//   );

//   if (res.status !== 200) {
//     throw new Error("Failed to get customer profile");
//   }

//   return res.data;
// };
