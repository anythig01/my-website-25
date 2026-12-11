(() => {
  const { profile, categories, projects, workflowShowcase } = window.PORTFOLIO_DATA;

  const state = {
    activeCategory: "all",
    searchQuery: "",
    currentModalIndex: -1,
    filteredProjects: [...projects],
    selectedBriefType: "Instagram Reel / Short",
    theme: localStorage.getItem("sahil_theme") || "cyber"
  };

  const els = {
    roleRotator: document.getElementById("role-rotator"),
    filterPills: document.getElementById("filter-pills"),
    searchInput: document.getElementById("project-search"),
    projectsGrid: document.getElementById("projects-grid"),
    emptyState: document.getElementById("empty-state"),
    workflowCases: document.getElementById("workflow-cases"),
    showreelVideo: document.getElementById("showreel-video"),
    showreelTitle: document.getElementById("showreel-title"),
    showreelSub: document.getElementById("showreel-sub"),
    showreelTabs: document.getElementById("showreel-tabs"),
    showreelExpand: document.getElementById("showreel-expand"),
    modalBackdrop: document.getElementById("project-modal"),
    modalTitle: document.getElementById("modal-title"),
    modalBadge: document.getElementById("modal-badge"),
    modalMedia: document.getElementById("modal-media"),
    modalDesc: document.getElementById("modal-desc"),
    modalTools: document.getElementById("modal-tools"),
    modalClose: document.getElementById("modal-close"),
    modalPrev: document.getElementById("modal-prev"),
    modalNext: document.getElementById("modal-next"),
    copyEmailBtn: document.getElementById("copy-email-btn"),
    briefChips: document.querySelectorAll(".brief-chip"),
    briefInput: document.getElementById("brief-input"),
    sendEmailBtn: document.getElementById("send-email-brief"),
    copyIgBtn: document.getElementById("copy-ig-brief"),
    toast: document.getElementById("toast")
  };

  function showToast(msg) {
    els.toast.textContent = msg;
    els.toast.classList.add("show");
    clearTimeout(showToast._timer);
    showToast._timer = setTimeout(() => els.toast.classList.remove("show"), 2600);
  }

  /* 1. Theme Switcher */
  function applyTheme(themeName) {
    state.theme = themeName;
    if (themeName === "cyber") {
      document.documentElement.removeAttribute("data-theme");
    } else {
      document.documentElement.setAttribute("data-theme", themeName);
    }
    localStorage.setItem("sahil_theme", themeName);
    document.querySelectorAll(".theme-dot").forEach((dot) => {
      dot.classList.toggle("active", dot.dataset.setTheme === themeName);
    });
  }

  document.querySelectorAll(".theme-dot").forEach((dot) => {
    dot.addEventListener("click", () => {
      applyTheme(dot.dataset.setTheme);
      showToast(`Theme switched: ${dot.title}`);
    });
  });
  applyTheme(state.theme);

  /* 2. Rotating Role Badge */
  const roles = [
    "Video Editor & AI Specialist",
    "Adobe After Effects Artist",
    "CapCut Retention Editor",
    "AI Graphic Designer"
  ];
  let roleIdx = 0;
  setInterval(() => {
    roleIdx = (roleIdx + 1) % roles.length;
    els.roleRotator.style.opacity = "0";
    els.roleRotator.style.transform = "translateY(4px)";
    setTimeout(() => {
      els.roleRotator.textContent = roles[roleIdx];
      els.roleRotator.style.opacity = "1";
      els.roleRotator.style.transform = "translateY(0)";
    }, 220);
  }, 2600);

  /* 3. Featured Hero Showreel Switcher */
  const featuredList = projects.filter((p) => p.featured && p.type === "video");
  let activeReel = featuredList[0] || projects[0];

  function loadShowreel(project) {
    activeReel = project;
    els.showreelVideo.poster = project.thumbSrc;
    els.showreelVideo.src = project.videoSrc;
    els.showreelVideo.play().catch(() => {});
    els.showreelTitle.textContent = project.title;
    els.showreelSub.textContent = `${project.badge} • ${project.aspect} • ${project.duration}`;
    els.showreelTabs.querySelectorAll(".reel-tab").forEach((btn) => {
      btn.classList.toggle("active", btn.dataset.id === project.id);
    });
  }

  function initShowreelTabs() {
    const shortLabels = {
      "ajnabi-official-half": "Music Video",
      "rishikesh-property-edit": "Real Estate",
      "sm-collection-full": "Brand Reel",
      "wake3am-full": "AI Skills"
    };
    els.showreelTabs.innerHTML = featuredList
      .map(
        (p, idx) =>
          `<button class="reel-tab ${idx === 0 ? "active" : ""}" data-id="${p.id}">${
            shortLabels[p.id] || p.badge
          }</button>`
      )
      .join("");

    els.showreelTabs.addEventListener("click", (e) => {
      const btn = e.target.closest(".reel-tab");
      if (!btn) return;
      const found = featuredList.find((p) => p.id === btn.dataset.id);
      if (found) loadShowreel(found);
    });

    els.showreelExpand.addEventListener("click", () => {
      const idx = state.filteredProjects.findIndex((p) => p.id === activeReel.id);
      if (idx !== -1) {
        openModal(idx);
      } else {
        openModalProject(activeReel);
      }
    });

    if (activeReel) loadShowreel(activeReel);
  }

  /* 4. Category Pills & Filtering */
  function renderFilters() {
    els.filterPills.innerHTML = categories
      .map((cat) => {
        const count =
          cat.id === "all"
            ? projects.length
            : projects.filter((p) => p.category === cat.id).length;
        return `
          <button class="filter-pill ${state.activeCategory === cat.id ? "active" : ""}" data-cat="${cat.id}">
            <span>${cat.icon}</span>
            <span>${cat.label}</span>
            <span class="count">${count}</span>
          </button>
        `;
      })
      .join("");
  }

  function applyFilters() {
    const q = state.searchQuery.trim().toLowerCase();
    state.filteredProjects = projects.filter((p) => {
      const catMatch = state.activeCategory === "all" || p.category === state.activeCategory;
      if (!catMatch) return false;
      if (!q) return true;
      const haystack = `${p.title} ${p.summary} ${p.badge} ${p.tools.join(" ")}`.toLowerCase();
      return haystack.includes(q);
    });
    renderProjects();
  }

  els.filterPills.addEventListener("click", (e) => {
    const pill = e.target.closest(".filter-pill");
    if (!pill) return;
    state.activeCategory = pill.dataset.cat;
    renderFilters();
    applyFilters();
  });

  els.searchInput.addEventListener("input", (e) => {
    state.searchQuery = e.target.value;
    applyFilters();
  });

  document.querySelectorAll("[data-jump-category]").forEach((link) => {
    link.addEventListener("click", () => {
      state.activeCategory = link.dataset.jumpCategory;
      renderFilters();
      applyFilters();
    });
  });

  /* 5. Project Cards + Instant Hover Clip Preview */
  function getCategoryLabel(catId) {
    const found = categories.find((c) => c.id === catId);
    return found ? found.label : catId;
  }

  function wireHoverVideo(container, vid, progressFill) {
    if (!vid) return;
    const startPreview = () => {
      container.classList.add("playing");
      vid.play().catch(() => {});
    };
    const stopPreview = () => {
      container.classList.remove("playing");
      vid.pause();
      vid.currentTime = 0;
      if (progressFill) progressFill.style.width = "0%";
    };

    container.addEventListener("mouseenter", startPreview);
    container.addEventListener("mouseleave", stopPreview);
    container.addEventListener("focusin", startPreview);
    container.addEventListener("focusout", stopPreview);

    if (progressFill) {
      vid.addEventListener("timeupdate", () => {
        if (vid.duration > 0) {
          progressFill.style.width = `${(vid.currentTime / vid.duration) * 100}%`;
        }
      });
    }
  }

  function renderProjects() {
    if (state.filteredProjects.length === 0) {
      els.projectsGrid.innerHTML = "";
      els.projectsGrid.className = "projects-grid";
      els.emptyState.style.display = "block";
      return;
    }
    els.emptyState.style.display = "none";

    const allLandscape = state.filteredProjects.every((p) => p.aspect === "16:9");
    const allPortrait = state.filteredProjects.every((p) => p.aspect === "9:16");
    const singlePortrait =
      state.filteredProjects.length === 1 && state.filteredProjects[0].aspect === "9:16";
    if (singlePortrait) {
      els.projectsGrid.className = "projects-grid single-portrait";
    } else if (allLandscape) {
      els.projectsGrid.className = "projects-grid grid-landscape";
    } else if (allPortrait) {
      els.projectsGrid.className = "projects-grid grid-portrait";
    } else {
      els.projectsGrid.className = "projects-grid masonry-mixed";
    }

    els.projectsGrid.innerHTML = state.filteredProjects
      .map((p, index) => {
        const isVideo = p.type === "video";
        const aspectClass = p.aspect === "9:16" ? "aspect-portrait" : "aspect-landscape";
        const toolsHtml = p.tools.map((t) => `<span class="tool-tag">${t}</span>`).join("");
        return `
          <article class="project-card ${aspectClass}" data-index="${index}" tabindex="0" aria-label="Open ${p.title}">
            <div class="project-card-inner">
              <div class="media-frame">
                <img src="${p.thumbSrc}" alt="${p.title}" loading="lazy" />
                ${
                  isVideo
                    ? `<video class="hover-preview" src="${p.videoSrc}" muted loop playsinline preload="metadata"></video>
                       <div class="hover-progress"><span></span></div>`
                    : ""
                }
                <div class="media-badges">
                  <span class="chip chip-neon">${p.aspect}</span>
                  <span class="chip chip-dark">${p.duration}</span>
                </div>
                <div class="play-badge">${isVideo ? "▶" : "⤢"}</div>
              </div>
              <div class="card-body">
                <div class="card-meta-row">
                  <span>${getCategoryLabel(p.category)}</span>
                  <span>${p.badge}</span>
                </div>
                <h3 class="card-title">${p.title}</h3>
                <p class="card-desc">${p.summary}</p>
                <div class="card-tools">${toolsHtml}</div>
              </div>
            </div>
          </article>
        `;
      })
      .join("");

    els.projectsGrid.querySelectorAll(".project-card").forEach((card) => {
      const idx = Number(card.dataset.index);
      const vid = card.querySelector("video.hover-preview");
      const progressFill = card.querySelector(".hover-progress > span");
      wireHoverVideo(card, vid, progressFill);

      card.addEventListener("click", () => openModal(idx));
      card.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          openModal(idx);
        }
      });
    });
  }

  /* 6. Dedicated AI Workflow Breakdowns Section */
  function renderWorkflowCases() {
    if (!els.workflowCases || !workflowShowcase) return;
    els.workflowCases.innerHTML = workflowShowcase
      .map((wf, idx) => {
        const stepsHtml = wf.steps
          .map((s, i) => `<li><span>0${i + 1}</span> ${s}</li>`)
          .join("");
        return `
          <article class="case-card" data-wf-index="${idx}" tabindex="0">
            <div class="case-media">
              <img src="${wf.thumbSrc}" alt="${wf.title}" loading="lazy" />
              <video class="hover-preview" src="${wf.videoSrc}" muted loop playsinline preload="metadata"></video>
              <div class="media-badges">
                <span class="chip chip-neon">${wf.duration || "FULL"}</span>
              </div>
              <div class="play-badge">▶</div>
            </div>
            <div>
              <div class="step-num mono-font">${wf.tag}</div>
              <h3 style="margin: 0 0 8px; font-size: 1.15rem;">${wf.title}</h3>
              <p style="margin: 0; font-size: 0.88rem; color: var(--text-muted);">${wf.summary}</p>
              <ul class="case-steps">${stepsHtml}</ul>
            </div>
          </article>
        `;
      })
      .join("");

    els.workflowCases.querySelectorAll(".case-card").forEach((card) => {
      const idx = Number(card.dataset.wfIndex);
      const wf = workflowShowcase[idx];
      const vid = card.querySelector("video.hover-preview");
      wireHoverVideo(card, vid, null);

      const openWf = () => {
        openModalProject({
          title: wf.title,
          category: "ai-skills",
          aspect: "9:16",
          duration: wf.duration || "FULL",
          type: "video",
          videoSrc: wf.videoSrc,
          thumbSrc: wf.thumbSrc,
          tools: wf.steps,
          summary: wf.summary
        });
      };

      card.addEventListener("click", openWf);
      card.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          openWf();
        }
      });
    });
  }

  /* 7. Cinematic Lightbox Modal */
  function openModalProject(project) {
    els.modalTitle.textContent = project.title;
    els.modalBadge.textContent = `${getCategoryLabel(project.category)} • ${project.aspect} • ${project.duration}`;
    els.modalDesc.textContent = project.summary;
    els.modalTools.innerHTML = project.tools.map((t) => `<span class="tool-tag">${t}</span>`).join("");

    if (project.type === "video") {
      els.modalMedia.innerHTML = `
        <video controls autoplay playsinline poster="${project.thumbSrc}">
          <source src="${project.videoSrc}" type="video/mp4" />
        </video>
      `;
    } else {
      els.modalMedia.innerHTML = `<img src="${project.imageSrc}" alt="${project.title}" />`;
    }

    els.modalBackdrop.classList.add("open");
    document.body.style.overflow = "hidden";
  }

  function openModal(index) {
    state.currentModalIndex = index;
    const project = state.filteredProjects[index];
    if (!project) return;
    openModalProject(project);
  }

  function closeModal() {
    els.modalBackdrop.classList.remove("open");
    els.modalMedia.innerHTML = "";
    document.body.style.overflow = "";
  }

  els.modalClose.addEventListener("click", closeModal);
  els.modalBackdrop.addEventListener("click", (e) => {
    if (e.target === els.modalBackdrop) closeModal();
  });

  els.modalPrev.addEventListener("click", () => {
    if (state.filteredProjects.length === 0) return;
    const nextIdx =
      (state.currentModalIndex - 1 + state.filteredProjects.length) % state.filteredProjects.length;
    openModal(nextIdx);
  });

  els.modalNext.addEventListener("click", () => {
    if (state.filteredProjects.length === 0) return;
    const nextIdx = (state.currentModalIndex + 1) % state.filteredProjects.length;
    openModal(nextIdx);
  });

  document.addEventListener("keydown", (e) => {
    if (!els.modalBackdrop.classList.contains("open")) return;
    if (e.key === "Escape") closeModal();
    if (e.key === "ArrowLeft") els.modalPrev.click();
    if (e.key === "ArrowRight") els.modalNext.click();
  });

  /* 8. Contact & Brief Actions */
  els.copyEmailBtn.addEventListener("click", (e) => {
    e.preventDefault();
    e.stopPropagation();
    navigator.clipboard.writeText(profile.email).then(() => {
      showToast(`Copied: ${profile.email}`);
    });
  });

  els.briefChips.forEach((chip) => {
    chip.addEventListener("click", () => {
      els.briefChips.forEach((c) => c.classList.remove("active"));
      chip.classList.add("active");
      state.selectedBriefType = chip.dataset.type;
    });
  });

  function buildBriefText() {
    const details =
      els.briefInput.value.trim() ||
      "Hi Sahil, I saw your portfolio and would love to collaborate on a project!";
    return `Project Type: ${state.selectedBriefType}\n\nDetails:\n${details}`;
  }

  els.sendEmailBtn.addEventListener("click", () => {
    const subject = encodeURIComponent(`[Portfolio Inquiry] ${state.selectedBriefType}`);
    const body = encodeURIComponent(buildBriefText());
    window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`;
  });

  els.copyIgBtn.addEventListener("click", () => {
    const text = buildBriefText();
    navigator.clipboard.writeText(text).then(() => {
      showToast("Brief copied! Opening @itsme_anything01 on Instagram...");
      window.open(profile.instagramUrl, "_blank", "noopener");
    });
  });

  /* 9. Interactive Neon Particle Mesh Canvas */
  function initCanvas() {
    const canvas = document.getElementById("aurora-canvas");
    const ctx = canvas.getContext("2d");
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const mouse = { x: width / 2, y: height / 2 };
    window.addEventListener("mousemove", (e) => {
      mouse.x = e.clientX;
      mouse.y = e.clientY;
    });

    window.addEventListener("resize", () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    });

    const count = Math.min(54, Math.floor(width / 26));
    const particles = Array.from({ length: count }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      vx: (Math.random() - 0.5) * 0.45,
      vy: (Math.random() - 0.5) * 0.45,
      r: Math.random() * 2 + 1
    }));

    function draw() {
      ctx.clearRect(0, 0, width, height);
      const styles = getComputedStyle(document.documentElement);
      const c1 = styles.getPropertyValue("--neon-1").trim() || "#00f0ff";
      const c2 = styles.getPropertyValue("--neon-2").trim() || "#ff1f8f";

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        p.x += p.vx;
        p.y += p.vy;
        if (p.x < 0 || p.x > width) p.vx *= -1;
        if (p.y < 0 || p.y > height) p.vy *= -1;

        const dxM = mouse.x - p.x;
        const dyM = mouse.y - p.y;
        const distM = Math.hypot(dxM, dyM);
        if (distM < 160) {
          p.x -= dxM * 0.004;
          p.y -= dyM * 0.004;
        }

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = i % 2 === 0 ? c1 : c2;
        ctx.globalAlpha = 0.55;
        ctx.fill();

        for (let j = i + 1; j < particles.length; j++) {
          const q = particles[j];
          const dist = Math.hypot(p.x - q.x, p.y - q.y);
          if (dist < 130) {
            ctx.beginPath();
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(q.x, q.y);
            ctx.strokeStyle = i % 2 === 0 ? c1 : c2;
            ctx.globalAlpha = (1 - dist / 130) * 0.14;
            ctx.lineWidth = 1;
            ctx.stroke();
          }
        }
      }
      ctx.globalAlpha = 1;
      requestAnimationFrame(draw);
    }

    draw();
  }

  /* Initialize Everything */
  initCanvas();
  initShowreelTabs();
  renderFilters();
  applyFilters();
  renderWorkflowCases();
})();
