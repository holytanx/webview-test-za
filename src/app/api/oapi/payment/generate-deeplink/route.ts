import { GenerateDeeplinkOpenAPIForm } from "@/types/openAPI";

declare global {
  var __PARTNER_TXN_REF__: string;
  var __TXN_REF_ID__: string;
  var __ARRAY_TXN_PAIR__: string[][];
}

export async function POST(request: Request) {
  const { searchParams } = new URL(request.url);
  const skipFacade = searchParams.get('skipFacade');
  console.log("Skip facade: ", skipFacade)

  console.log("Starting to generate deeplink");

  globalThis.__PARTNER_TXN_REF__ = "";
  globalThis.__TXN_REF_ID__ = "";

  // Initialize the global array if it's undefined
  if (!globalThis.__ARRAY_TXN_PAIR__) {
    globalThis.__ARRAY_TXN_PAIR__ = [];
  }
  const req = (await request.json()) as GenerateDeeplinkOpenAPIForm;

  const token = request.headers.get("Authorization");
  globalThis.__PARTNER_TXN_REF__ = req.paymentInfo.partnerTxnRef;

  const defaultHeaders = {
    "content-type": "application/json;charset=UTF-8",
    Authorization: `${token}`,
  }

  let headers: { [key: string]: string } = {
    ... defaultHeaders
  };

  try {
    console.log("APP Type: " + process.env.APP_TYPE);
    console.log(process.env.APP_TYPE?.includes("sandbox"));
    console.log("OVERRIDE_DEEPLINK: " + process.env.OVERRIDE_DEEPLINK);
    console.log("Request body: " + JSON.stringify(req));

    let url = `${process.env.OPEN_API_BASE_URL}/oapi/payment/deeplink`;
    if (process.env.APP_TYPE?.includes("sandbox")) {
      url = `${process.env.OPEN_API_BASE_URL}/pwp/v1/open-api/payment/deeplink`;
    }
    // Add logic skip Facade and check if skip Facade = true
    if (process.env.APP_TYPE?.includes("sit") && skipFacade) {
      url = `https://partnergw-miniapp-sit.arisetech.dev/api/v1/payment-sandbox/deeplink`

      headers = {
        ... defaultHeaders,
        "oapi-client-id": "06e85fe0-5425-4750-9e29-d24abfc2b5a8",
        "oapi-partner-id": "f6cac73f-3d82-4f3a-a74f-ebf5804c0683",
        "x-devops-src": "oapi-gw",
        "x-devops-dest": "miniapp",
        "x-devops-key": "fWA8nmzk87YuyFIBWnjM3fqRFVpkfFzu"
      }
    }
  
    if (process.env.OVERRIDE_DEEPLINK) {
      req.partnerInfo.deeplink = process.env.OVERRIDE_DEEPLINK;
    }

    if (
      !process.env.APP_TYPE?.includes("sandbox") &&
      req.additionalInfo?.subMerchantName
    ) {
      req.additionalInfo.subMerchantName = undefined;
    }

    const generateDeeplinkResponse = await fetch(url, {
      method: "POST",
      headers: {
        "content-type": "application/json;charset=UTF-8",
        Authorization: `${token}`,
      },
      body: JSON.stringify(req),
    });

    if (!generateDeeplinkResponse.ok) {
      try {
        const errResponseJson = await generateDeeplinkResponse.json();
        console.log(
          `Failed to generate deeplink with http status:${
            generateDeeplinkResponse.status
          } (${JSON.stringify(errResponseJson)})`
        );
        return Response.json(errResponseJson);
      } catch (err) {
        console.log(
          `Failed to parse error response from OAPI generate deeplink URL:${generateDeeplinkResponse.url} with http status:${generateDeeplinkResponse.status} (${generateDeeplinkResponse.statusText})`
        );
        return Response.json({
          status: {
            code: "9999",
            description: `fail to call OAPI generate deeplink URL:${generateDeeplinkResponse.url} with http status:${generateDeeplinkResponse.status} (${generateDeeplinkResponse.statusText})`,
          },
        });
      }
    }

    const generateDeeplinkJson = await generateDeeplinkResponse.json();

    globalThis.__TXN_REF_ID__ = generateDeeplinkJson.txnRefId;

    const newTxnPair = [
      globalThis.__PARTNER_TXN_REF__,
      globalThis.__TXN_REF_ID__,
    ];
    globalThis.__ARRAY_TXN_PAIR__.push(newTxnPair);

    console.log("--array pair--");
    console.log(globalThis.__ARRAY_TXN_PAIR__);

    console.log("-product result-");
    console.log(generateDeeplinkJson);

    console.log("Deeplink generate successfully");
    return Response.json(generateDeeplinkJson);
  } catch (err) {
    console.log("Failed to generate deeplink with error " + err);
    return Response.json({
      status: {
        code: "9999",
        description: `fail to generate token with error:${err}`,
      },
    });
  }
}
