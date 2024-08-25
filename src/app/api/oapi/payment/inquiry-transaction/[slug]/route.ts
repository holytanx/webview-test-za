export async function POST(
  request: Request,
  { params }: { params: { slug: string } }
) {
  console.log("Starting to inquiry transaction");

  const slug = params.slug;
  const token = await request.headers.get("Authorization");
  let txnRefIdValue: string = "";

  for (var i in __ARRAY_TXN_PAIR__) {
    if (__ARRAY_TXN_PAIR__[i][0] == slug) {
      txnRefIdValue = __ARRAY_TXN_PAIR__[i][1];
      break;
    }
  }

  try {
    console.log("APP Type: " + process.env.APP_TYPE);

    let url = `${process.env.OPEN_API_BASE_URL}/oapi/payment/inquiry/${txnRefIdValue}`;
    if (process.env.APP_TYPE?.includes("sandbox")) {
      url = `${process.env.OPEN_API_BASE_URL}/pwp/v1/open-api/payment/inquiry/${txnRefIdValue}`;
    }

    console.log("URL: " + url);

    const inquiryTxnResponse = await fetch(url, {
      method: "GET",
      headers: {
        "content-type": "application/json",
        Authorization: `${token}`,
      },
    });

    if (!inquiryTxnResponse.ok) {
      try {
        const errResponseJson = await inquiryTxnResponse.json();
        console.log(
          `Failed to call OAPI inquiry txn status with http status:${
            inquiryTxnResponse.status
          } (${JSON.stringify(errResponseJson)})`
        );
        return Response.json(errResponseJson);
      } catch (err) {
        console.log(
          `Failed to call OAPI inquiry txn status with http status:${inquiryTxnResponse.status} (${inquiryTxnResponse.statusText})`
        );
        return Response.json({
          code: "9999",
          description: `fail to call OAPI inquiry txn status with http status:${inquiryTxnResponse.status} (${inquiryTxnResponse.statusText})`,
        });
      }
    }

    const inquiryTxnJson = await inquiryTxnResponse.json();
    console.log("Inquiry txn status successfully");
    return Response.json(inquiryTxnJson);
  } catch (err) {
    console.log(`Failed to inquiry txn status with error:${err}`);
    return Response.json({
      code: "9999",
      description: `fail to inquiry txn status with error:${err}`,
    });
  }
}
