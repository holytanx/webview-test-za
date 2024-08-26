import { ExternalGetCustomerProfileResponse } from "@/types/api/external/get-customer-profile";
import { GetCustomerProfileResponse } from "@/types/api/internal/get-customer-profile";

export async function POST(request: Request) {
  console.log("Starting to get customer profile");
  try {
    console.log("APP Type: " + process.env.APP_TYPE);

    const accessToken = request.headers.get("Authorization");

    if (!accessToken) {
      return Response.json({
        code: "CL9999",
        message: "missing access token",
      });
    }

    const url = `${
      process.env.PT_PASS_OAPI_BASE_URL
    }/v1/paotangid/get-customer-profile${
      process.env.APP_TYPE?.includes("sandbox") ? "-sandbox" : ""
    }`;

    console.log("URL: " + url);

    const rawResponse = await fetch(url, {
      method: "POST",
      headers: {
        Authorization: accessToken,
      },
    });

    if (rawResponse.status !== 200) {
      console.log(
        "Get customer profile failed with status " + rawResponse.status
      );
      const res = await rawResponse.text();
      return Response.json({
        code: "9999",
        message: `fail to get customer profile, with http status ${rawResponse.status} ${res}`,
      });
    }

    const customerProfile =
      (await rawResponse.json()) as ExternalGetCustomerProfileResponse;

    const response: GetCustomerProfileResponse = {
      code: "0000",
      message: "",
      data: {
        cid: customerProfile.data.cid ?? "",
        fullNameEn: {
          engFirstName: customerProfile.data.fullNameEn?.engFirstName ?? "",
          engLastName: customerProfile.data.fullNameEn?.engLastName ?? "",
          engMiddleName: customerProfile.data.fullNameEn?.engMiddleName ?? "",
        },
        fullNameTh: {
          thaiFirstName: customerProfile.data.fullNameTh?.thaiFirstName ?? "",
          thaiLastName: customerProfile.data.fullNameTh?.thaiLastName ?? "",
          thaiMiddleName: customerProfile.data.fullNameTh?.thaiMiddleName ?? "",
        },
        title: customerProfile.data.title ?? "",
      },
    };
    console.log("Get customer profile successfully");
    return Response.json(response);
  } catch (error) {
    console.log("Get customer profile failed with error " + error);
    return Response.json({
      code: "CL9999",
      message: `fail to get customer profile ${error}`,
    });
  }
}
