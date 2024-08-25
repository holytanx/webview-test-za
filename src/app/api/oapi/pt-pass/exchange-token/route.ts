import { ExternalExchangeTokenResponse } from "@/types/api/external/exchange-token";
import {
  ExchangeTokenRequest,
  ExchangeTokenResponse,
} from "@/types/api/internal/exchange-token";
import { randomUUID } from "crypto";

export async function POST(request: Request) {
  console.log("Starting to exchange token");
  try {
    const reqBody = (await request.json()) as ExchangeTokenRequest;

    const exchangeTokenRequestForm = new URLSearchParams();

    exchangeTokenRequestForm.append("code", reqBody.code);
    exchangeTokenRequestForm.append("grant_type", "authorization_code");
    exchangeTokenRequestForm.append(
      "redirect_uri",
      process.env.PT_PASS_REDIRECT_URL ?? ""
    );
    exchangeTokenRequestForm.append("client_id", reqBody.client_id);
    exchangeTokenRequestForm.append("client_secret", reqBody.client_secret);
    exchangeTokenRequestForm.append("state", randomUUID().toString());
    exchangeTokenRequestForm.append("scope", reqBody.scope);

    const rawResponse = await fetch(
      `${process.env.PT_PASS_BASE_URL}/oauth2/token`,
      {
        method: "POST",
        headers: {
          "content-type": "application/x-www-form-urlencoded",
        },
        body: exchangeTokenRequestForm,
      }
    );

    if (rawResponse.status !== 200) {
      const res = await rawResponse.text();
      console.log(
        `Failed to exchange token with http status ${rawResponse.status} ${res}`
      );
      return Response.json({
        code: "EX9999",
        message: `fail to exchange token, with http status ${rawResponse.status} ${res}`,
      });
    }

    const exchangeTokenResponse =
      (await rawResponse.json()) as ExternalExchangeTokenResponse;

    const response: ExchangeTokenResponse = {
      code: "0000",
      message: "",
      data: {
        access_token: exchangeTokenResponse.access_token,
      },
    };

    console.log("Exchange token successfully");
    return Response.json(response);
  } catch (error) {
    console.log(`Failed to exchange token ${error}`);
    return Response.json({
      code: "CL9999",
      message: `fail to exchange token ${error}`,
    });
  }
}
