(function () {
  "use strict";

  const HOST_ID = "grg-bookmarklet-host";
  const KOFI_URL = "https://ko-fi.com/grgautovoter";

  function mount() {
    const controller = window.GRGBookmarkletVoteController;

    if (!controller) {
      throw new Error("GRG AutoVoter controller is not loaded.");
    }

    const existing = document.getElementById(HOST_ID);

    if (existing) {
      return;
    }

    const host = document.createElement("div");
    host.id = HOST_ID;

    Object.assign(host.style, {
      position: "fixed",
      top: "18px",
      right: "18px",
      zIndex: "2147483647"
    });

    document.documentElement.appendChild(host);

    const shadow = host.attachShadow({ mode: "closed" });

    shadow.innerHTML = `
      <style>
        :host {
          all: initial;
        }

        * {
          box-sizing: border-box;
        }

        .panel {
          width: 250px;
          padding: 9px;
          color: #f5f5f5;
          background: #101010;
          border: 1px solid #383838;
          border-radius: 13px;
          box-shadow: 0 12px 40px rgba(0,0,0,.45);
          font-family: Arial, Helvetica, sans-serif;
        }

        .header {
          display: flex;
          align-items: center;
          justify-content: space-between;
          margin-bottom: 9px;
        }

        .brand {
          font-size: 13px;
          font-weight: 800;
          letter-spacing: .7px;
        }

        .brand span {
          color: #d6ad45;
        }

        button {
          font: inherit;
          cursor: pointer;
          border: 0;
        }

        .close {
          width: 25px;
          height: 25px;
          color: #bbb;
          background: #252525;
          border-radius: 9px;
          font-size: 18px;
        }

        .status {
          min-height: 0;
          margin-bottom: 9px;
          padding: 8px;
          color: #c9c9c9;
          background: #1b1b1b;
          border-radius: 10px;
          font-size: 11px;
          line-height: 1.4;
          overflow-wrap: anywhere;
        }

        .actions {
          display: flex;
          gap: 6px;
          align-items: stretch;
        }

        .vote {
          flex: 1;
          min-width: 0;
          width: auto;
          padding: 10px;
          color: #111;
          background: #d6ad45;
          border-radius: 11px;
          font-size: 12px;
          font-weight: 800;
          letter-spacing: 1px;
        }

        .vote:disabled {
          opacity: .55;
          cursor: default;
        }

        .support {
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 9px;
          flex: 1;
          min-width: 0;
          margin-top: 0;
          padding: 9px;
          color: #ffffff;
          background: #e53935;
          border: 1px solid #ff625e;
          border-radius: 10px;
          text-align: center;
          text-decoration: none;
          font-size: 11px;
          font-weight: 800;
          transition: background .18s ease, transform .18s ease;
        }

        .support:hover {
          background: #c62828;
          transform: translateY(-1px);
        }

        .support .coffee-icon {
          font-size: 19px;
          line-height: 1;
        }

        .footer {
          margin-top: 9px;
          color: #777;
          font-size: 9px;
          text-align: center;
        }
      </style>

      <section class="panel">
        <header class="header">
          <div class="brand">GRG <span>AUTOVOTER</span></div>
          <button class="close" type="button" aria-label="Close">×</button>
        </header>

        <div class="status" role="status" aria-live="polite">
          Ready. Press VOTE when you are ready.
        </div>

        <div class="actions">
          <button class="vote" type="button">VOTE</button>

          <a class="support"
             href="${KOFI_URL}"
             target="_blank"
             rel="noopener noreferrer">
            <span class="coffee-icon">☕</span><span>BUY ME A COFFEE</span>
          </a>
        </div>

        <div class="footer">Independent GRG project</div>
      </section>
    `;

    const status = shadow.querySelector(".status");
    const closeButton = shadow.querySelector(".close");
    const voteButton = shadow.querySelector(".vote");

    closeButton.addEventListener("click", () => host.remove());

    voteButton.addEventListener("click", async () => {
      if (voteButton.disabled) return;

      voteButton.disabled = true;
      voteButton.textContent = "VOTING...";
      voteButton.style.cursor = "wait";
      status.textContent =
        "Checking challenge and preparing photo selection...";

      try {
        const result = await controller.voteOnce();

        if (!result.submitted) {
          status.textContent =
            `No votes needed. Exposure: ${result.exposure}% / ${result.targetExposure}%.`;
          return;
        }

        if (result.confirmed && result.enoughPhotos === false) {
          status.textContent =
            `GuruShots confirmed ${result.selectedCount} votes, ` +
            `but available photos or vote capacity may be insufficient ` +
            `to reach 100%. Estimated exposure: ${result.estimatedExposure ?? "unavailable"}%.`;
        } else if (result.confirmed) {
          status.textContent =
            `GuruShots confirmed ${result.selectedCount} votes. ` +
            `Estimated exposure: ${result.estimatedExposure ?? "unavailable"}%.`;
        } else {
          status.textContent =
            result.message ||
            "Votes were not confirmed. No automatic retry will be attempted.";
        }
      } catch (error) {
        status.textContent =
          error?.message || "An unexpected error occurred.";
      } finally {
        voteButton.disabled = true;
        voteButton.textContent = "FINISHED";
        voteButton.style.cursor = "default";
      }
    });
  }

  window.GRGBookmarkletUI = Object.freeze({ mount });
})();
