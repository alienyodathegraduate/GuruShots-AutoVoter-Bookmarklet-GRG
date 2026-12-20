(function () {
  "use strict";

  const API_BASE = "https://api.gurushots.com/rest";

  const API_HEADERS = {
    "Accept": "application/json, text/plain, */*",
    "Content-Type": "application/x-www-form-urlencoded",
    "X-API-Version": "13",
    "X-Env": "WEB",
    "X-Requested-With": "XMLHttpRequest"
  };

  let submissionInProgress = false;

  async function submitVotes(options) {
    if (submissionInProgress) {
      throw new Error("A vote submission is already in progress.");
    }

    const settings = options || {};
    const token = settings.sessionToken;
    const challengeId = Number(settings.challengeId);
    const tokens = settings.tokens;

    if (!/^https:\/\/(www\.)?gurushots\.com$/i.test(location.origin)) {
      throw new Error("Open a GuruShots page first.");
    }

    if (typeof token !== "string" || !token.trim()) {
      throw new Error("GuruShots session token is unavailable.");
    }

    if (!Number.isSafeInteger(challengeId) || challengeId <= 0) {
      throw new Error("Invalid challenge ID.");
    }

    if (!Array.isArray(tokens) || tokens.length === 0 || tokens.length > 200) {
      throw new Error("Invalid vote selection.");
    }

    const uniqueTokens = new Set();

    for (const item of tokens) {
      if (typeof item !== "string" || !item.trim() ||
          uniqueTokens.has(item)) {
        throw new Error("Vote selection contains invalid or duplicate tokens.");
      }
      uniqueTokens.add(item);
    }

    submissionInProgress = true;

    try {
      const body = new URLSearchParams();
      body.set("c_id", String(challengeId));
      body.set("c_token", "");

      tokens.forEach((item, index) => {
        body.set(`tokens[${index}]`, item);
        body.set(`viewed_tokens[${index}]`, item);
      });

      let response;

      try {
        response = await fetch(`${API_BASE}/submit_votes`, {
          method: "POST",
          credentials: "omit",
          headers: {
            ...API_HEADERS,
            "X-TOKEN": token
          },
          body
        });
      } catch {
        return {
          ok: false,
          confirmed: false,
          uncertain: true,
          submittedCount: tokens.length,
          message: "Network result is uncertain. Do not retry automatically."
        };
      }

      let data;

      try {
        data = await response.json();
      } catch {
        return {
          ok: false,
          confirmed: false,
          uncertain: true,
          httpStatus: response.status,
          submittedCount: tokens.length,
          message: "Response could not be verified. Do not retry."
        };
      }

      if (response.ok && data.success === true) {
        return {
          ok: true,
          confirmed: true,
          uncertain: false,
          httpStatus: response.status,
          submittedCount: tokens.length,
          message: "GuruShots confirmed the votes."
        };
      }

      return {
        ok: false,
        confirmed: false,
        uncertain: response.ok,
        httpStatus: response.status,
        errorCode: data.error_code ?? null,
        submittedCount: tokens.length,
        message: "GuruShots did not confirm the votes. No retry will be attempted."
      };
    } finally {
      submissionInProgress = false;
    }
  }

  window.GRGBookmarkletVoteSubmitter = Object.freeze({
    submitVotes
  });
})();
