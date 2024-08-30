export async function POST(request: Request) {
  const req = await request.json();

  console.log("Callback request body: " + JSON.stringify(req));

  return Response.json({});
}
