(() => {
  /* ------------------------------------------------------------------------
     1. Global Media Hardening (Disable Right-Click Save, Drag, Ctrl+S/U)
     ------------------------------------------------------------------------ */
  function hardenMedia(root = document) {
    root.querySelectorAll("img, video").forEach((el) => {
      el.setAttribute("draggable", "false");
      if (el.tagName === "VIDEO") {
        el.setAttribute("controlsList", "nodownload noplaybackrate noremoteplayback");
        el.setAttribute("disablePictureInPicture", "");
      }
    });
  }

  document.addEventListener(
    "contextmenu",
    (e) => {
      if (
        e.target.closest(
          "img, video, canvas, .media-frame, .case-media, .shelf-media, .modal-media, .showreel-video-wrap, .stage, .protected-player"
        )
      ) {
        e.preventDefault();
      }
    },
    true
  );

  document.addEventListener(
    "dragstart",
    (e) => {
      if (e.target.closest("img, video, canvas")) {
        e.preventDefault();
      }
    },
    true
  );

  document.addEventListener("keydown", (e) => {
    const key = (e.key || "").toLowerCase();
    if ((e.ctrlKey || e.metaKey) && (key === "s" || key === "u")) {
      e.preventDefault();
    }
  });

  /* ------------------------------------------------------------------------
     2. Custom Download-Free Cinema Video Player (No native ⋮ / Download menu)
     ------------------------------------------------------------------------ */
  function injectPlayerStyles() {
    if (document.getElementById("protected-player-css")) return;
    const style = document.createElement("style");
    style.id = "protected-player-css";
    style.textContent = `
      .protected-player {
        position: relative;
        width: 100%;
        display: flex;
        flex-direction: column;
        align-items: center;
        background: #020308;
        border-radius: 14px;
        overflow: hidden;
      }
      .protected-video-stage {
        position: relative;
        width: 100%;
        display: grid;
        place-items: center;
        background: #020308;
        cursor: pointer;
      }
      .protected-video-stage video {
        max-width: 100%;
        max-height: 56vh;
        object-fit: contain;
        display: block;
      }
      .protected-shield {
        position: absolute;
        inset: 0;
        z-index: 2;
      }
      .protected-controls {
        width: 100%;
        display: flex;
        align-items: center;
        gap: 10px;
        padding: 10px 14px;
        background: rgba(10, 12, 22, 0.94);
        border-top: 1px solid rgba(255, 255, 255, 0.1);
        z-index: 3;
      }
      .pc-btn {
        border: 1px solid rgba(255, 255, 255, 0.16);
        background: rgba(255, 255, 255, 0.06);
        color: #f6f7ff;
        border-radius: 8px;
        padding: 5px 10px;
        font-size: 0.82rem;
        font-weight: 700;
        cursor: pointer;
        white-space: nowrap;
      }
      .pc-btn:hover {
        border-color: var(--neon-1, #00f0ff);
        color: var(--neon-1, #00f0ff);
      }
      .pc-seek {
        flex: 1;
        accent-color: var(--neon-1, #00f0ff);
        cursor: pointer;
      }
      .pc-time {
        font-family: ui-monospace, monospace;
        font-size: 0.75rem;
        color: #a6aec8;
        white-space: nowrap;
      }
    `;
    document.head.appendChild(style);
  }

  function fmtTime(sec) {
    if (!Number.isFinite(sec) || sec < 0) return "00:00";
    const m = Math.floor(sec / 60);
    const s = Math.floor(sec % 60);
    return `${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}`;
  }

  window.renderProtectedVideo = function (container, videoSrc, posterSrc) {
    injectPlayerStyles();
    container.innerHTML = `
      <div class="protected-player">
        <div class="protected-video-stage">
          <video autoplay playsinline preload="auto" poster="${posterSrc || ""}" draggable="false" disablePictureInPicture controlsList="nodownload noplaybackrate noremoteplayback">
            <source src="${videoSrc}" type="video/mp4" />
          </video>
          <div class="protected-shield" title="Click to Play / Pause"></div>
        </div>
        <div class="protected-controls">
          <button class="pc-btn pc-play" type="button">❚❚</button>
          <input class="pc-seek" type="range" min="0" max="100" step="0.1" value="0" aria-label="Seek video" />
          <span class="pc-time">00:00 / 00:00</span>
          <button class="pc-btn pc-mute" type="button">🔊</button>
          <button class="pc-btn pc-fs" type="button">⛶</button>
        </div>
      </div>
    `;

    const player = container.querySelector(".protected-player");
    const vid = player.querySelector("video");
    const shield = player.querySelector(".protected-shield");
    const playBtn = player.querySelector(".pc-play");
    const seek = player.querySelector(".pc-seek");
    const timeEl = player.querySelector(".pc-time");
    const muteBtn = player.querySelector(".pc-mute");
    const fsBtn = player.querySelector(".pc-fs");

    const togglePlay = () => {
      if (vid.paused) vid.play().catch(() => {});
      else vid.pause();
    };

    shield.addEventListener("click", togglePlay);
    playBtn.addEventListener("click", togglePlay);
    vid.addEventListener("play", () => { playBtn.textContent = "❚❚"; });
    vid.addEventListener("pause", () => { playBtn.textContent = "▶"; });

    vid.addEventListener("loadedmetadata", () => {
      timeEl.textContent = `${fmtTime(0)} / ${fmtTime(vid.duration)}`;
    });

    vid.addEventListener("timeupdate", () => {
      if (vid.duration > 0) {
        seek.value = ((vid.currentTime / vid.duration) * 100).toFixed(2);
        timeEl.textContent = `${fmtTime(vid.currentTime)} / ${fmtTime(vid.duration)}`;
      }
    });

    seek.addEventListener("input", () => {
      if (vid.duration > 0) {
        vid.currentTime = (Number(seek.value) / 100) * vid.duration;
      }
    });

    muteBtn.addEventListener("click", () => {
      vid.muted = !vid.muted;
      muteBtn.textContent = vid.muted ? "🔇" : "🔊";
    });

    fsBtn.addEventListener("click", () => {
      if (document.fullscreenElement) {
        document.exitFullscreen().catch(() => {});
      } else if (player.requestFullscreen) {
        player.requestFullscreen().catch(() => {});
      }
    });
  };

  const observer = new MutationObserver((mutations) => {
    mutations.forEach((m) => {
      m.addedNodes.forEach((node) => {
        if (node.nodeType === 1) hardenMedia(node);
      });
    });
  });

  if (document.body) {
    hardenMedia(document);
    observer.observe(document.body, { childList: true, subtree: true });
  } else {
    document.addEventListener("DOMContentLoaded", () => {
      hardenMedia(document);
      observer.observe(document.body, { childList: true, subtree: true });
    });
  }
})();
