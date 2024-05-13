import { GenerateTokenRequest } from "@/types/openAPI";

export async function POST(request: Request) {
  var formBody = `client_id=${process.env.CLIENT_ID}&client_secret=${process.env.CLIENT_SECRET}`;

  const res = await fetch(
    `${process.env.OPEN_API_BASE_URL}/oauth/authentication/api/v2/token`,
    {
      method: "POST",
      headers: {
        "content-type": "application/x-www-form-urlencoded",
      },
      body: formBody,
    }
  );
  const product = await res.json();

  return Response.json(product);
}
