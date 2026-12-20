(function () {
  "use strict";

  let running = false;

  async function voteOnce() {
    if (running) {
      throw new Error("A voting operation is already in progress.");
    }

    running = true;

    try {
      const api = window.GRGBookmarkletAPI;
      const engine = window.GRGBookmarkletVoteEngine;
      const submitter = window.GRGBookmarkletVoteSubmitter;

      if (!api || !engine || !submitter) {
        throw new Error("A required GRG component is not loaded.");
      }

      const sessionToken = api.readSessionToken();

      if (!sessionToken) {
        throw new Error("GuruShots session is unavailable. Please sign in.");
      }

      const voteData = await api.getVoteData({
        token: sessionToken
      });

      const selection = engine.calculateSelection(voteData);

      if (selection.complete) {
        return {
          ok: true,
          submitted: false,
          reason: "Exposure target already reached.",
          exposure: selection.exposure,
          targetExposure: selection.targetExposure,
          selectedCount: 0
        };
      }

      const result = await submitter.submitVotes({
        sessionToken,
        challengeId: selection.challengeId,
        tokens: selection.tokens
      });

      return {
        ok: result.confirmed === true,
        submitted: true,
        confirmed: result.confirmed === true,
        uncertain: result.uncertain === true,
        httpStatus: result.httpStatus ?? null,
        message: result.message,
        selectedCount: selection.tokens.length,
        needed: selection.needed,
        enoughPhotos: selection.enoughPhotos,
        exposureBefore: selection.exposure,
        estimatedExposure: selection.estimatedExposure ?? null,
        audit: selection.audit ?? null
      };
    } finally {
      running = false;
    }
  }

  window.GRGBookmarkletVoteController = Object.freeze({
    voteOnce
  });
})();
