export async function POST() {
  var formBody = `client_id=${process.env.CLIENT_ID}&client_secret=${process.env.CLIENT_SECRET}`;
  console.log("App Type: " + process.env.APP_TYPE);
  console.log("Client ID: " + process.env.CLIENT_ID);
  console.log(
    "Client Secret: " + process.env.CLIENT_SECRET?.slice(0, 8) + "..."
  );
  console.log(
    "URL: " +
      `${process.env.OPEN_API_EXTERNAL_BASE_URL}/oauth/authentication/api/v2/token`
  );

  try {
    const tokenResponse = await fetch(
      `${process.env.OPEN_API_EXTERNAL_BASE_URL}/oauth/authentication/api/v2/token`,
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
