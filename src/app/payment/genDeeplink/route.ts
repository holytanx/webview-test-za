import { GenerateDeeplinkOpenAPIForm } from "@/types/openAPI";

declare global {
  var __PARTNER_TXN_REF__: string;
  var __TXN_REF_ID__: string;
  var __ARRAY_TXN_PAIR__: string[][];
}

export async function POST(request: Request) {
  globalThis.__PARTNER_TXN_REF__ = "";
  globalThis.__TXN_REF_ID__ = "";

  // Initialize the global array if it's undefined
  if (!globalThis.__ARRAY_TXN_PAIR__) {
    globalThis.__ARRAY_TXN_PAIR__ = [];
  }
  const req = (await request.json()) as GenerateDeeplinkOpenAPIForm;

  const token = request.headers.get("Authorization");
  globalThis.__PARTNER_TXN_REF__ = req.paymentInfo.partnerTxnRef;

  try {
    console.log("APP Type: " + process.env.APP_TYPE);
    console.log("OVERRIDE_DEEPLINK: " + process.env.OVERRIDE_DEEPLINK);
    
    let url = `${process.env.OPEN_API_BASE_URL}/oapi/payment/deeplink`;
    if (process.env.APP_TYPE === "sandbox") {
      url = `${process.env.OPEN_API_BASE_URL}/pwp/v1/open-api/payment/deeplink`;
    }
    
    req.partnerInfo.deeplink = `${req.partnerInfo.deeplink}&miniAppUUID=${process.env.MINI_APP_UUID}&destination=miniapp`;
    console.log("Request body: " + JSON.stringify(req));

    if (process.env.OVERRIDE_DEEPLINK) {
      req.partnerInfo.deeplink = process.env.OVERRIDE_DEEPLINK;
    }

    if (
      process.env.APP_TYPE != "sandbox" &&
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
        return Response.json(errResponseJson);
      } catch (err) {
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

    return Response.json(generateDeeplinkJson);
  } catch (err) {
    return Response.json({
      status: {
        code: "9999",
        description: `fail to generate token with error:${err}`,
      },
    });
  }
}
