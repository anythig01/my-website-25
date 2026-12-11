(() => {
  const { profile, projects, workflowShowcase } = window.PORTFOLIO_DATA;

  const allDisplays = [
    ...projects,
    ...(workflowShowcase || []).map((wf) => ({
      id: wf.id,
      title: wf.title,
      category: "workflow",
      type: "video",
      aspect: "9:16",
      duration: wf.duration || "FULL",
      videoSrc: wf.videoSrc,
      thumbSrc: wf.thumbSrc,
      tools: wf.steps,
      badge: "AI WORKFLOW",
      summary: wf.summary
    }))
  ];

  const studioVideo = document.getElementById("studio-video");
  const walkFill = document.getElementById("walk-fill");
  const walkZoneLabel = document.getElementById("walk-zone-label");
  const autoTourBtn = document.getElementById("auto-tour-btn");
  const enterStudioBtn = document.getElementById("enter-studio-btn");
  const toggleShelfBtn = document.getElementById("toggle-shelf-btn");

  const zonePanels = {
    entrance: document.getElementById("panel-entrance"),
    reels: document.getElementById("panel-reels"),
    cinema: document.getElementById("panel-cinema"),
    reception: document.getElementById("panel-reception")
  };

  const reelsCatsEl = document.getElementById("reels-cats");
  const reelsStripEl = document.getElementById("reels-strip");
  const cinemaStripEl = document.getElementById("cinema-strip");
  const zoneButtons = document.querySelectorAll(".zone-btn");

  const modalBackdrop = document.getElementById("project-modal");
  const modalTitle = document.getElementById("modal-title");
  const modalBadge = document.getElementById("modal-badge");
  const modalMedia = document.getElementById("modal-media");
  const modalDesc = document.getElementById("modal-desc");
  const modalTools = document.getElementById("modal-tools");
  const modalClose = document.getElementById("modal-close");
  const modalPrev = document.getElementById("modal-prev");
  const modalNext = document.getElementById("modal-next");
  const copyEmailBtn = document.getElementById("walk-copy-email");
  const toastEl = document.getElementById("toast");

  function showToast(msg) {
    toastEl.textContent = msg;
    toastEl.classList.add("show");
    clearTimeout(showToast._t);
    showToast._t = setTimeout(() => toastEl.classList.remove("show"), 2400);
  }

  /* ------------------------------------------------------------------------
     Theme Switcher
     ------------------------------------------------------------------------ */
  let activeTheme = localStorage.getItem("sahil_theme") || "cyber";
  function applyTheme(name) {
    activeTheme = name;
    localStorage.setItem("sahil_theme", name);
    if (name === "cyber") document.documentElement.removeAttribute("data-theme");
    else document.documentElement.setAttribute("data-theme", name);
    document.querySelectorAll(".theme-dot").forEach((d) => d.classList.toggle("active", d.dataset.setTheme === name));
  }
  document.querySelectorAll(".theme-dot").forEach((dot) => {
    dot.addEventListener("click", () => {
      applyTheme(dot.dataset.setTheme);
      showToast(`Mood: ${dot.title}`);
    });
  });
  applyTheme(activeTheme);

  /* ------------------------------------------------------------------------
     Walkthrough Zones & Smooth Video Scrub Engine
     ------------------------------------------------------------------------ */
  const TOTAL_DUR = 30.65;
  let targetTime = 0.6;
  let currentTime = 0.6;
  let autoTour = false;
  let shelfVisible = true;
  let lastSeekAt = 0;

  // Zone time breakpoints inside studio-walkthrough.mp4
  const ZONES = [
    { id: "entrance", label: "01 / Exterior Entrance & Glass Doors", min: 0, max: 6.8, jump: 0.6, dock: "entrance" },
    { id: "reels", label: "02 / Left Gallery — Vertical Reels Wall", min: 6.8, max: 15.2, jump: 11.2, dock: "ai-promo" },
    { id: "cinema", label: "03 / Right Cinema — Music & 2D Wall", min: 15.2, max: 22.8, jump: 19.4, dock: "music-videos" },
    { id: "reception", label: "04 / Reception & Booking Desk", min: 22.8, max: 32.0, jump: 27.6, dock: "reception" }
  ];

  const REEL_CATS = [
    { id: "ai-promo", label: "AI Promos (7)" },
    { id: "travel", label: "Travel & Adventure (7)" },
    { id: "ai-skills", label: "AI Skills (6)" },
    { id: "clipping", label: "Clipping Reels (2)" },
    { id: "brand-ads", label: "Brand & Commercial (2)" },
    { id: "real-estate", label: "Real Estate (1)" },
    { id: "workflow", label: "AI Workflow (2)" }
  ];
  let activeReelCat = "ai-promo";

  function buildCard(item) {
    const isPortrait = item.aspect === "9:16";
    const card = document.createElement("article");
    card.className = `shelf-card ${isPortrait ? "portrait" : "landscape"}`;
    card.tabIndex = 0;
    card.innerHTML = `
      <div class="shelf-media">
        <img src="${item.thumbSrc}" alt="${item.title}" loading="lazy" />
        <video class="hover-preview" src="${item.videoSrc}" muted loop playsinline preload="metadata"></video>
        <div class="shelf-badges">
          <span class="chip">${item.aspect}</span>
          <span class="chip">${item.duration}</span>
        </div>
        <div class="play-dot">▶</div>
      </div>
      <div class="shelf-info">
        <div class="shelf-info-title" title="${item.title}">${item.title}</div>
        <div class="shelf-info-sub">${item.badge}</div>
      </div>
    `;

    const vid = card.querySelector("video.hover-preview");
    card.addEventListener("mouseenter", () => {
      card.classList.add("playing");
      vid.play().catch(() => {});
    });
    card.addEventListener("mouseleave", () => {
      card.classList.remove("playing");
      vid.pause();
      vid.currentTime = 0;
    });
    const open = () => openModal(allDisplays.indexOf(item));
    card.addEventListener("click", open);
    card.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        open();
      }
    });
    return card;
  }

  function renderReelShelf() {
    reelsCatsEl.innerHTML = REEL_CATS.map(
      (c) =>
        `<button class="shelf-cat-btn ${activeReelCat === c.id ? "active" : ""}" data-cat="${c.id}" type="button">${c.label}</button>`
    ).join("");

    reelsStripEl.innerHTML = "";
    const items = allDisplays.filter((p) => p.category === activeReelCat);
    items.forEach((item) => reelsStripEl.appendChild(buildCard(item)));
  }

  function renderCinemaShelf() {
    cinemaStripEl.innerHTML = "";
    const items = allDisplays.filter((p) => p.category === "music-videos");
    items.forEach((item) => cinemaStripEl.appendChild(buildCard(item)));
  }

  reelsCatsEl.addEventListener("click", (e) => {
    const btn = e.target.closest(".shelf-cat-btn");
    if (!btn) return;
    activeReelCat = btn.dataset.cat;
    renderReelShelf();
  });

  /* ------------------------------------------------------------------------
     Zone Synchronization & Dock Controls
     ------------------------------------------------------------------------ */
  let currentZoneId = "";

  function updateZoneUI(t) {
    const pct = Math.max(0, Math.min(100, (t / TOTAL_DUR) * 100));
    walkFill.style.width = `${pct}%`;

    const zone = ZONES.find((z) => t >= z.min && t < z.max) || ZONES[ZONES.length - 1];
    walkZoneLabel.textContent = zone.label;

    if (currentZoneId !== zone.id) {
      currentZoneId = zone.id;
      Object.keys(zonePanels).forEach((k) => {
        if (zonePanels[k]) {
          zonePanels[k].classList.toggle("active", k === zone.id && (k === "entrance" || k === "reception" || shelfVisible));
        }
      });
    }

    zoneButtons.forEach((b) => {
      const dz = b.dataset.zone;
      if (dz === "entrance") b.classList.toggle("active", zone.id === "entrance");
      else if (dz === "music-videos") b.classList.toggle("active", zone.id === "cinema");
      else if (dz === "reception") b.classList.toggle("active", zone.id === "reception");
      else b.classList.toggle("active", zone.id === "reels" && activeReelCat === dz);
    });
  }

  function setAutoTour(on) {
    autoTour = on;
    autoTourBtn.textContent = on ? "❚❚ Pause Tour" : "▶ Auto Tour";
  }

  autoTourBtn.addEventListener("click", () => setAutoTour(!autoTour));

  if (enterStudioBtn) {
    enterStudioBtn.addEventListener("click", () => {
      setAutoTour(false);
      targetTime = 11.2;
      showToast("Walking through glass doors into the studio...");
    });
  }

  if (toggleShelfBtn) {
    toggleShelfBtn.addEventListener("click", () => {
      shelfVisible = !shelfVisible;
      toggleShelfBtn.textContent = shelfVisible ? "👁 Hide Cards" : "👁 Show Cards";
      currentZoneId = "";
      updateZoneUI(currentTime);
    });
  }

  zoneButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      setAutoTour(false);
      const z = btn.dataset.zone;
      if (z === "entrance") targetTime = 0.6;
      else if (z === "music-videos") targetTime = 19.4;
      else if (z === "reception") targetTime = 27.6;
      else {
        activeReelCat = z;
        renderReelShelf();
        targetTime = 11.2;
      }
      updateZoneUI(targetTime);
    });
  });

  // Mouse wheel scrubs forward/backward through the studio (unless scrolling inside horizontal card strip)
  window.addEventListener(
    "wheel",
    (e) => {
      if (modalBackdrop.classList.contains("open")) return;
      const insideStrip = e.target.closest(".shelf-strip");
      if (insideStrip && Math.abs(e.deltaX) > Math.abs(e.deltaY)) return;
      e.preventDefault();
      setAutoTour(false);
      targetTime = Math.max(0.2, Math.min(TOTAL_DUR - 0.3, targetTime + e.deltaY * 0.0065));
    },
    { passive: false }
  );

  // Keyboard W/S or ArrowUp/ArrowDown walks forward/backward
  const keys = {};
  window.addEventListener("keydown", (e) => {
    keys[e.code] = true;
    if (e.code === "Escape" && modalBackdrop.classList.contains("open")) closeModal();
  });
  window.addEventListener("keyup", (e) => {
    keys[e.code] = false;
  });

  // Subtle Mouse Parallax on the Photorealistic Studio Frame
  window.addEventListener("pointermove", (e) => {
    const nx = (e.clientX / window.innerWidth - 0.5) * -14;
    const ny = (e.clientY / window.innerHeight - 0.5) * -10;
    studioVideo.style.transform = `scale(1.04) translate(${nx.toFixed(1)}px, ${ny.toFixed(1)}px)`;
  });

  // Touch swipe vertical to walk forward/back
  let touchStartY = null;
  window.addEventListener("touchstart", (e) => {
    if (e.target.closest(".shelf-strip, .zone-dock, .modal-dialog")) return;
    touchStartY = e.touches[0].clientY;
  });
  window.addEventListener("touchmove", (e) => {
    if (touchStartY === null) return;
    const dy = touchStartY - e.touches[0].clientY;
    touchStartY = e.touches[0].clientY;
    setAutoTour(false);
    targetTime = Math.max(0.2, Math.min(TOTAL_DUR - 0.3, targetTime + dy * 0.018));
  });
  window.addEventListener("touchend", () => {
    touchStartY = null;
  });

  /* ------------------------------------------------------------------------
     Cinema Lightbox Modal
     ------------------------------------------------------------------------ */
  let currentModalIdx = 0;

  function openModal(idx) {
    currentModalIdx = idx;
    const item = allDisplays[idx];
    if (!item) return;
    setAutoTour(false);
    modalTitle.textContent = item.title;
    modalBadge.textContent = `${item.badge} • ${item.aspect} • ${item.duration}`;
    modalDesc.textContent = item.summary;
    modalTools.innerHTML = item.tools.map((t) => `<span class="tool-tag">${t}</span>`).join("");
    modalMedia.innerHTML = `
      <video controls autoplay playsinline poster="${item.thumbSrc}">
        <source src="${item.videoSrc}" type="video/mp4" />
      </video>
    `;
    modalBackdrop.classList.add("open");
  }

  function closeModal() {
    modalBackdrop.classList.remove("open");
    modalMedia.innerHTML = "";
  }

  modalClose.addEventListener("click", closeModal);
  modalBackdrop.addEventListener("click", (e) => { if (e.target === modalBackdrop) closeModal(); });
  modalPrev.addEventListener("click", () => openModal((currentModalIdx - 1 + allDisplays.length) % allDisplays.length));
  modalNext.addEventListener("click", () => openModal((currentModalIdx + 1) % allDisplays.length));

  if (copyEmailBtn) {
    copyEmailBtn.addEventListener("click", () => {
      navigator.clipboard.writeText(profile.email).then(() => showToast(`Copied: ${profile.email}`));
    });
  }

  /* ------------------------------------------------------------------------
     Main Animation Loop
     ------------------------------------------------------------------------ */
  let lastTs = performance.now();

  function tick(now) {
    requestAnimationFrame(tick);
    const dt = Math.min((now - lastTs) / 1000, 0.05);
    lastTs = now;

    if (!modalBackdrop.classList.contains("open")) {
      if (keys["KeyW"] || keys["ArrowUp"]) {
        setAutoTour(false);
        targetTime = Math.min(TOTAL_DUR - 0.3, targetTime + dt * 3.8);
      }
      if (keys["KeyS"] || keys["ArrowDown"]) {
        setAutoTour(false);
        targetTime = Math.max(0.2, targetTime - dt * 3.8);
      }
      if (autoTour) {
        targetTime += dt * 1.15;
        if (targetTime >= TOTAL_DUR - 0.4) targetTime = 0.4;
      }
    }

    currentTime += (targetTime - currentTime) * Math.min(1, dt * 5.2);

    if (studioVideo.readyState >= 2 && Math.abs(studioVideo.currentTime - currentTime) > 0.035) {
      if (now - lastSeekAt > 36) {
        studioVideo.currentTime = currentTime;
        lastSeekAt = now;
      }
    }

    updateZoneUI(currentTime);
  }

  studioVideo.addEventListener("loadeddata", () => {
    studioVideo.pause();
    studioVideo.currentTime = currentTime;
  });

  renderReelShelf();
  renderCinemaShelf();
  updateZoneUI(currentTime);
  requestAnimationFrame(tick);
})();
