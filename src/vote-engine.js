(function () {
  "use strict";

  function classifyOrientation(width, height) {
    if (!Number.isFinite(width) || !Number.isFinite(height) ||
        width <= 0 || height <= 0) {
      return "unknown";
    }

    if (height > width) return "vertical";
    if (width > height) return "horizontal";
    return "square";
  }

  function shuffle(items, random = Math.random) {
    const result = [...items];

    for (let i = result.length - 1; i > 0; i--) {
      const j = Math.floor(random() * (i + 1));
      [result[i], result[j]] = [result[j], result[i]];
    }

    return result;
  }

  function buildVotingQueue(photoRecords, random = Math.random) {
    if (!Array.isArray(photoRecords)) {
      throw new Error("Invalid photo records.");
    }

    const seen = new Set();
    const eligible = [];

    for (const photo of photoRecords) {
      if (!photo ||
          typeof photo.token !== "string" ||
          !photo.token.trim() ||
          seen.has(photo.token) ||
          photo.adult === true) {
        continue;
      }

      seen.add(photo.token);

      const width = Number(photo.width);
      const height = Number(photo.height);

      eligible.push({
        token: photo.token,
        width,
        height,
        orientation: classifyOrientation(width, height),
        adult: false
      });
    }

    return {
      photos: shuffle(eligible, random),
      totalReceived: photoRecords.length,
      eligibleCount: eligible.length
    };
  }

  function calculateSelection(voteData, options = {}) {
    if (!voteData || typeof voteData !== "object") {
      throw new Error("Voting data is missing.");
    }

    if (voteData.votingOpen !== true) {
      throw new Error("Voting is not open for this challenge.");
    }

    if (voteData.isJoined !== true) {
      throw new Error("This account has not joined the challenge.");
    }

    const challengeId = Number(voteData.challengeId);

    if (!Number.isSafeInteger(challengeId) || challengeId <= 0) {
      throw new Error("Invalid challenge ID.");
    }

    const exposure = Number(voteData.exposure);
    const voteRatio = Number(
      voteData.exposureDetails?.vote_ratio ?? voteData.voteRatio
    );

    if (!Number.isFinite(exposure) ||
        !Number.isFinite(voteRatio) ||
        voteRatio <= 0) {
      throw new Error("Invalid exposure data or vote ratio.");
    }

    const voteLimit = Number(voteData.voteLimit);

    if (!Number.isSafeInteger(voteLimit) || voteLimit <= 0) {
      throw new Error("The API returned an invalid vote limit.");
    }

    const caps = [voteLimit, 200];
    const imagesLimit = Number(voteData.imagesLimit);

    if (Number.isFinite(imagesLimit) && imagesLimit > 0) {
      caps.push(Math.floor(imagesLimit));
    }

    const allowed = Math.min(...caps);
    const targetExposure = Number(options.targetExposure ?? 100);

    if (!Number.isFinite(targetExposure) || targetExposure <= 0) {
      throw new Error("Invalid target exposure.");
    }

    const needed = Math.ceil(
      Math.max(0, targetExposure - exposure) / voteRatio
    );

    if (needed <= 0) {
      return {
        challengeId,
        exposure,
        targetExposure,
        needed: 0,
        selected: [],
        tokens: [],
        voteLimit: allowed,
        complete: true
      };
    }

    const queue = buildVotingQueue(voteData.photoRecords);
    const selected = queue.photos.slice(0, Math.min(needed, allowed));

    if (selected.length === 0) {
      throw new Error("No eligible photos with valid tokens were found.");
    }

    return {
      challengeId,
      exposure,
      targetExposure,
      needed,
      selected,
      tokens: selected.map(photo => photo.token),
      voteLimit: allowed,
      complete: false,
      enoughPhotos: selected.length >= needed,
      estimatedExposure: exposure + selected.length * voteRatio,
      audit: {
        received: queue.totalReceived,
        eligible: queue.eligibleCount,
        selected: selected.length,
        vertical: selected.filter(p => p.orientation === "vertical").length,
        horizontal: selected.filter(p => p.orientation === "horizontal").length,
        square: selected.filter(p => p.orientation === "square").length,
        unknown: selected.filter(p => p.orientation === "unknown").length
      }
    };
  }

  window.GRGBookmarkletVoteEngine = Object.freeze({
    classifyOrientation,
    shuffle,
    buildVotingQueue,
    calculateSelection
  });
})();
