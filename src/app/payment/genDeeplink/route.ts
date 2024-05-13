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
  const req = await request.json();

  const token = await request.headers.get("Authorization");
  globalThis.__PARTNER_TXN_REF__ = await req.paymentInfo.partnerTxnRef;

  const res = await fetch(
    `${process.env.OPEN_API_BASE_URL}/pwp/v1/open-api/payment/deeplink`,
    {
      method: "POST",
      headers: {
        "content-type": "application/json;charset=UTF-8",
        Authorization: `${token}`,
      },
      body: JSON.stringify(req),
    }
  );

  console.log("-body req-");
  console.log(JSON.stringify(req));
  const product = await res.json();

  globalThis.__TXN_REF_ID__ = product.txnRefId;

  const newTxnPair = [
    globalThis.__PARTNER_TXN_REF__,
    globalThis.__TXN_REF_ID__,
  ];
  globalThis.__ARRAY_TXN_PAIR__.push(newTxnPair);

  console.log("--array pair--");
  console.log(globalThis.__ARRAY_TXN_PAIR__);

  console.log("-product result-");
  console.log(product);

  return Response.json(product);
}
