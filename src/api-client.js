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

  function isGuruShotsPage() {
    return /^https:\/\/(www\.)?gurushots\.com$/i.test(location.origin);
  }

  function readSessionToken() {
    const cookie = document.cookie
      .split(";")
      .map(item => item.trim())
      .find(item => item.startsWith("gs_t="));

    if (!cookie) return null;

    try {
      const value = decodeURIComponent(cookie.slice(5));
      return value.trim() || null;
    } catch {
      return null;
    }
  }

  function getChallengeSlug() {
    const match = location.pathname.match(
      /^\/challenge\/([a-z0-9-]+)(?:\/.*)?$/i
    );

    if (match) return match[1];

    try {
      const host = document.querySelector("ng1-gs-modals");

      if (!host || !window.angular?.element) return null;

      const controller = window.angular.element(host)
        .data()?.$gsModalsController;

      if (
        controller?.isOpen !== true ||
        controller.modal?.name !== "vote"
      ) {
        return null;
      }

      const challenge = controller.modal?.data?.challenge;
      const slug = challenge?.url;

      return typeof slug === "string" &&
        /^[a-z0-9-]+$/i.test(slug)
        ? slug
        : null;
    } catch {
      return null;
    }
  }

  async function post(endpoint, token, body) {
    if (!isGuruShotsPage()) {
      throw new Error("Open a GuruShots page first.");
    }

    if (typeof token !== "string" || !token.trim()) {
      throw new Error("GuruShots session token is unavailable.");
    }

    const response = await fetch(`${API_BASE}/${endpoint}`, {
      method: "POST",
      credentials: "omit",
      headers: {
        ...API_HEADERS,
        "X-TOKEN": token
      },
      body: body instanceof URLSearchParams
        ? body
        : new URLSearchParams(body || {})
    });

    let data;

    try {
      data = await response.json();
    } catch {
      throw new Error(
        `Invalid API response from ${endpoint} (HTTP ${response.status}).`
      );
    }

    if (!response.ok || data.success !== true) {
      const error = new Error(
        `GuruShots API rejected ${endpoint} (HTTP ${response.status}).`
      );
      error.stage = endpoint;
      error.httpStatus = response.status;
      error.errorCode = data.error_code ?? null;
      throw error;
    }

    return data;
  }

  async function getVoteData(options) {
    const settings = options || {};
    const token = settings.token || readSessionToken();
    const slug = settings.slug || getChallengeSlug();

    if (!slug || !/^[a-z0-9-]+$/i.test(slug)) {
      throw new Error("Invalid or missing challenge URL.");
    }

    const challengeData = await post(
      "get_challenge",
      token,
      { challenge_url: slug }
    );

    const challenge = challengeData.challenge;

    if (!challenge || !challenge.id) {
      throw new Error("GuruShots did not return a valid challenge.");
    }

    const voteData = await post(
      "get_vote_data",
      token,
      {
        c_id: String(challenge.id),
        url: challenge.url || slug
      }
    );

    const images = Array.isArray(voteData.images)
      ? voteData.images
      : [];

    return {
      challengeId: Number(challenge.id),
      challengeTitle: challenge.title ?? null,
      challengeUrl: challenge.url || slug,
      challengeStatus: challenge.status ?? null,
      isJoined: challengeData.member?.is_joined ?? null,
      submitState: challengeData.member?.submit_state ?? null,
      votingOpen: voteData.voting?.is_voting_open ?? null,
      exposure: voteData.voting?.exposure?.exposure_factor ?? null,
      voteExposureFactor:
        voteData.voting?.exposure?.vote_exposure_factor ?? null,
      voteRatio: voteData.voting?.exposure?.vote_ratio ?? null,
      exposureDetails: voteData.voting?.exposure ?? null,
      voteLimit: voteData.voting?.vote_limit ?? null,
      imagesLimit: voteData.voting?.images_limit ?? null,
      votingPower: voteData.member?.voting_power ?? null,
      photoRecords: images.map(image => ({
        token: image.token,
        width: image.width,
        height: image.height,
        adult: image.adult === true
      }))
    };
  }

  function getSafeSummary(data) {
    return {
      challengeId: data.challengeId,
      challengeTitle: data.challengeTitle,
      challengeStatus: data.challengeStatus,
      isJoined: data.isJoined,
      votingOpen: data.votingOpen,
      exposure: data.exposure,
      voteRatio: data.voteRatio,
      voteLimit: data.voteLimit,
      imagesLimit: data.imagesLimit,
      imagesCount: data.photoRecords.length,
      validTokenCount: data.photoRecords.filter(
        item => typeof item.token === "string" && item.token.trim()
      ).length
    };
  }

  window.GRGBookmarkletAPI = Object.freeze({
    readSessionToken,
    getChallengeSlug,
    getVoteData,
    getSafeSummary
  });
})();
