export async function POST() {
  var formBody = `client_id=${process.env.NEXT_PUBLIC_CLIENT_ID}&client_secret=${process.env.NEXT_PUBLIC_CLIENT_SECRET}`;
  try {
    const tokenResponse = await fetch(
      `${process.env.NEXT_PUBLIC_OPEN_API_EXTERNAL_BASE_URL}/oauth/authentication/api/v2/token`,
      {
        method: "POST",
        headers: {
          "content-type": "application/x-www-form-urlencoded",
        },
        body: formBody,
      }
    );

    if (!tokenResponse.ok) {
      try {
        const errResponseJson = await tokenResponse.json();
        return Response.json(errResponseJson);
      } catch (err) {
        return Response.json({
          code: "9999",
          message: `fail to generate token URL:${tokenResponse.url} with http status:${tokenResponse.status} (${tokenResponse.statusText})`,
        });
      }
    }

    const tokenResponseJson = await tokenResponse.json();

    return Response.json(tokenResponseJson);
  } catch (err) {
    return Response.json({
      code: "9999",
      message: `fail to generate token with error:${err}`,
    });
  }
}
