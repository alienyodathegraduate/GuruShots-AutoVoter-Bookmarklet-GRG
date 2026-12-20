(async () => {
  const slug = location.pathname.match(/\/challenge\/([a-z0-9-]+)/i)?.[1];

  if (!slug) {
    console.error("[GRG] Open a GuruShots challenge page first.");
    return;
  }

  console.log("[GRG] Testing API CORS access...");
  console.log("[GRG] Challenge:", slug);

  try {
    const response = await fetch(
      "https://api.gurushots.com/rest/get_challenge",
      {
        method: "POST",
        credentials: "omit",
        headers: {
          "Accept": "application/json, text/plain, */*",
          "Content-Type": "application/x-www-form-urlencoded",
          "X-API-Version": "13",
          "X-Env": "WEB",
          "X-Requested-With": "XMLHttpRequest",
          "X-TOKEN": "GRG_CORS_TEST_INVALID_TOKEN"
        },
        body: new URLSearchParams({ challenge_url: slug })
      }
    );

    console.log("[GRG] CORS TEST PASSED");
    console.log("[GRG] HTTP status:", response.status);
    console.log("[GRG] No voting request was made.");

  } catch (error) {
    console.error("[GRG] CORS TEST FAILED");
    console.error("[GRG] Error type:", error.name);
    console.error("[GRG] Message:", error.message);
  }
})();
