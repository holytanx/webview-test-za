export async function POST(
  request: Request,
  { params }: { params: { slug: string } }
) {
  const slug = params.slug;
  const token = await request.headers.get("Authorization");
  // const token = request.body?.token;
  let txnRefIdValue: string = "";

  for (var i in __ARRAY_TXN_PAIR__) {
    if (__ARRAY_TXN_PAIR__[i][0] == slug) {
      txnRefIdValue = __ARRAY_TXN_PAIR__[i][1];
      break;
    }
  }

  const res = await fetch(
    `${process.env.OPEN_API_BASE_URL}/pwp/v1/open-api/payment/inquiry/${txnRefIdValue}`,
    {
      method: "GET",
      headers: {
        "content-type": "application/json",
        Authorization: `${token}`,
      },
    }
  );

  const product = await res.json();

  return Response.json(product);
}
