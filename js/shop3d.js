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

  // Subtle architectural lighting moods (realistic cove accents, never harsh cartoon neon)
  const THEMES = {
    cyber: { accent: 0x6ce5ff, accentHex: "#6ce5ff", secondary: 0xff7eb6, sky: 0x070910, warm: 0xffddb0 },
    sunset: { accent: 0xffb366, accentHex: "#ffb366", secondary: 0xff5c8a, sky: 0x0b070a, warm: 0xffd2a1 },
    emerald: { accent: 0x52f2a8, accentHex: "#52f2a8", secondary: 0x70d6ff, sky: 0x060b09, warm: 0xffe6c7 },
    gold: { accent: 0xffe08a, accentHex: "#ffe08a", secondary: 0xff6b6b, sky: 0x0a0807, warm: 0xffdfb0 }
  };

  let activeTheme = localStorage.getItem("sahil_theme") || "cyber";
  if (!THEMES[activeTheme]) activeTheme = "cyber";

  const canvas = document.getElementById("shop-canvas");
  const entranceBanner = document.getElementById("entrance-banner");
  const enterShopBtn = document.getElementById("enter-shop-btn");
  const hoverHud = document.getElementById("hover-hud");
  const hoverMeta = document.getElementById("hover-hud-meta");
  const hoverTitle = document.getElementById("hover-hud-title");
  const zoneButtons = document.querySelectorAll(".zone-btn");
  const toastEl = document.getElementById("toast");

  const modalBackdrop = document.getElementById("project-modal");
  const modalTitle = document.getElementById("modal-title");
  const modalBadge = document.getElementById("modal-badge");
  const modalMedia = document.getElementById("modal-media");
  const modalDesc = document.getElementById("modal-desc");
  const modalTools = document.getElementById("modal-tools");
  const modalClose = document.getElementById("modal-close");
  const modalPrev = document.getElementById("modal-prev");
  const modalNext = document.getElementById("modal-next");

  const contactModal = document.getElementById("contact-modal");
  const openContactBtn = document.getElementById("open-contact-btn");
  const closeContactBtn = document.getElementById("close-contact-btn");
  const copyEmailBtn = document.getElementById("shop-copy-email");

  function showToast(msg) {
    toastEl.textContent = msg;
    toastEl.classList.add("show");
    clearTimeout(showToast._t);
    showToast._t = setTimeout(() => toastEl.classList.remove("show"), 2500);
  }

  /* ------------------------------------------------------------------------
     WebGL Renderer + ACES Filmic Tone Mapping + Studio Environment
     ------------------------------------------------------------------------ */
  if (typeof THREE === "undefined") {
    document.getElementById("webgl-fallback").style.display = "flex";
    return;
  }

  let renderer;
  try {
    renderer = new THREE.WebGLRenderer({ canvas, antialias: true, powerPreference: "high-performance" });
  } catch (e) {
    document.getElementById("webgl-fallback").style.display = "flex";
    return;
  }

  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
  renderer.setSize(window.innerWidth, window.innerHeight);
  renderer.outputEncoding = THREE.sRGBEncoding;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.08;
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;

  const scene = new THREE.Scene();
  scene.background = new THREE.Color(THEMES[activeTheme].sky);
  scene.fog = new THREE.FogExp2(THEMES[activeTheme].sky, 0.018);

  // Physically based environment reflections (brushed metal, marble, glass)
  if (typeof THREE.RoomEnvironment !== "undefined") {
    const pmrem = new THREE.PMREMGenerator(renderer);
    const envTex = pmrem.fromScene(new THREE.RoomEnvironment(), 0.04).texture;
    scene.environment = envTex;
    pmrem.dispose();
  }

  const camera = new THREE.PerspectiveCamera(58, window.innerWidth / window.innerHeight, 0.1, 140);
  camera.position.set(0, 1.68, 11.2);
  camera.rotation.order = "YXZ";

  // Post-processing Composer + Subtle Cinema UnrealBloom
  let composer = null;
  let bloomPass = null;
  if (typeof THREE.EffectComposer !== "undefined" && typeof THREE.UnrealBloomPass !== "undefined") {
    composer = new THREE.EffectComposer(renderer);
    composer.addPass(new THREE.RenderPass(scene, camera));
    bloomPass = new THREE.UnrealBloomPass(
      new THREE.Vector2(window.innerWidth, window.innerHeight),
      0.38, // subtle natural bloom strength
      0.55, // radius
      0.82  // high threshold so only genuine lights/highlights bloom
    );
    composer.addPass(bloomPass);
  }

  /* ------------------------------------------------------------------------
     Procedural PBR Texture Generators (Concrete, Marble, Walnut Wood, Asphalt)
     ------------------------------------------------------------------------ */
  function makeMarbleTextures() {
    const c = document.createElement("canvas");
    c.width = 512;
    c.height = 512;
    const ctx = c.getContext("2d");

    ctx.fillStyle = "#12151f";
    ctx.fillRect(0, 0, 512, 512);

    // Subtle stone marbling veins
    for (let i = 0; i < 28; i++) {
      ctx.beginPath();
      let x = Math.random() * 512;
      let y = Math.random() * 512;
      ctx.moveTo(x, y);
      for (let s = 0; s < 10; s++) {
        x += (Math.random() - 0.3) * 60;
        y += (Math.random() - 0.5) * 40;
        ctx.lineTo(x, y);
      }
      ctx.strokeStyle = i % 4 === 0 ? "rgba(180, 165, 135, 0.07)" : "rgba(170, 190, 220, 0.05)";
      ctx.lineWidth = Math.random() * 2 + 0.5;
      ctx.stroke();
    }

    // Subtle architectural stone slab grout lines
    ctx.strokeStyle = "rgba(0, 0, 0, 0.48)";
    ctx.lineWidth = 3;
    [0, 256].forEach((p) => {
      ctx.beginPath();
      ctx.moveTo(p, 0);
      ctx.lineTo(p, 512);
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(0, p);
      ctx.lineTo(512, p);
      ctx.stroke();
    });

    const tex = new THREE.CanvasTexture(c);
    tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
    tex.repeat.set(6, 22);
    tex.anisotropy = 8;
    tex.encoding = THREE.sRGBEncoding;
    return tex;
  }

  function makeConcreteTextures() {
    const c = document.createElement("canvas");
    c.width = 512;
    c.height = 512;
    const ctx = c.getContext("2d");
    ctx.fillStyle = "#181b24";
    ctx.fillRect(0, 0, 512, 512);

    for (let i = 0; i < 4500; i++) {
      const v = 20 + Math.floor(Math.random() * 22);
      ctx.fillStyle = `rgba(${v},${v + 2},${v + 6},0.35)`;
      ctx.fillRect(Math.random() * 512, Math.random() * 512, 2, 2);
    }

    // Architectural panel seams
    ctx.strokeStyle = "rgba(6, 8, 12, 0.55)";
    ctx.lineWidth = 2;
    for (let y = 0; y < 512; y += 128) {
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(512, y);
      ctx.stroke();
    }
    for (let x = 0; x < 512; x += 256) {
      ctx.beginPath();
      ctx.moveTo(x, 0);
      ctx.lineTo(x, 512);
      ctx.stroke();
    }

    const map = new THREE.CanvasTexture(c);
    map.wrapS = map.wrapT = THREE.RepeatWrapping;
    map.repeat.set(10, 2);
    map.anisotropy = 4;
    map.encoding = THREE.sRGBEncoding;
    return map;
  }

  function makeWoodTexture() {
    const c = document.createElement("canvas");
    c.width = 256;
    c.height = 512;
    const ctx = c.getContext("2d");
    ctx.fillStyle = "#2b1d14";
    ctx.fillRect(0, 0, 256, 512);

    // Fluted vertical walnut slats
    for (let x = 0; x < 256; x += 16) {
      ctx.fillStyle = "#3a271b";
      ctx.fillRect(x + 2, 0, 11, 512);
      ctx.fillStyle = "#140d09";
      ctx.fillRect(x, 0, 2, 512);
      ctx.fillStyle = "rgba(255, 210, 160, 0.05)";
      ctx.fillRect(x + 3, 0, 2, 512);
    }

    const tex = new THREE.CanvasTexture(c);
    tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
    tex.repeat.set(2, 1);
    tex.encoding = THREE.sRGBEncoding;
    return tex;
  }

  function makeAsphaltTexture() {
    const c = document.createElement("canvas");
    c.width = 512;
    c.height = 512;
    const ctx = c.getContext("2d");
    ctx.fillStyle = "#111319";
    ctx.fillRect(0, 0, 512, 512);
    for (let i = 0; i < 6500; i++) {
      const v = 12 + Math.floor(Math.random() * 28);
      ctx.fillStyle = `rgba(${v},${v},${v + 4},0.45)`;
      ctx.fillRect(Math.random() * 512, Math.random() * 512, 2, 2);
    }
    const tex = new THREE.CanvasTexture(c);
    tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
    tex.repeat.set(6, 4);
    tex.encoding = THREE.sRGBEncoding;
    return tex;
  }

  function createGallerySignTexture(title, subtitle, accentHex = "#6ce5ff", w = 1024, h = 240, darkBg = "#0d1018") {
    const c = document.createElement("canvas");
    c.width = w;
    c.height = h;
    const ctx = c.getContext("2d");

    ctx.fillStyle = darkBg;
    ctx.fillRect(0, 0, w, h);

    // Hairline brushed metallic trim
    ctx.strokeStyle = "rgba(255,255,255,0.22)";
    ctx.lineWidth = 4;
    ctx.strokeRect(8, 8, w - 16, h - 16);

    // Subtle accent bar at left/bottom
    ctx.fillStyle = accentHex;
    ctx.fillRect(24, h - 22, w - 48, 4);

    ctx.textAlign = "center";
    ctx.fillStyle = "#f4f6fb";
    ctx.font = "700 54px Outfit, Segoe UI, sans-serif";
    ctx.fillText(title, w / 2, h / 2 - 6);

    if (subtitle) {
      ctx.fillStyle = accentHex;
      ctx.font = "500 26px JetBrains Mono, Consolas, monospace";
      ctx.fillText(subtitle, w / 2, h / 2 + 44);
    }

    const tex = new THREE.CanvasTexture(c);
    tex.encoding = THREE.sRGBEncoding;
    tex.anisotropy = 4;
    return tex;
  }

  /* ------------------------------------------------------------------------
     Architectural Materials
     ------------------------------------------------------------------------ */
  const marbleTex = makeMarbleTextures();
  const concreteTex = makeConcreteTextures();
  const woodTex = makeWoodTexture();
  const asphaltTex = makeAsphaltTexture();

  const concreteWallMat = new THREE.MeshStandardMaterial({
    map: concreteTex,
    bumpMap: concreteTex,
    bumpScale: 0.015,
    roughness: 0.84,
    metalness: 0.08
  });

  const woodPanelMat = new THREE.MeshStandardMaterial({
    map: woodTex,
    bumpMap: woodTex,
    bumpScale: 0.03,
    roughness: 0.48,
    metalness: 0.05
  });

  const brushedMetalMat = new THREE.MeshStandardMaterial({
    color: 0x202530,
    roughness: 0.28,
    metalness: 0.88
  });

  const stainlessMat = new THREE.MeshStandardMaterial({
    color: 0xd0d7e2,
    roughness: 0.2,
    metalness: 0.94
  });

  const leatherMat = new THREE.MeshStandardMaterial({
    color: 0x16171d,
    roughness: 0.52,
    metalness: 0.08
  });

  const coveAccentMat = new THREE.MeshBasicMaterial({ color: THEMES[activeTheme].accent });
  const warmLedMat = new THREE.MeshBasicMaterial({ color: 0xffeed6 });

  /* ------------------------------------------------------------------------
     Lighting Rig (Warm Architectural Downlights + Soft Studio Fill)
     ------------------------------------------------------------------------ */
  const hemiLight = new THREE.HemisphereLight(0xcdd8f0, 0x161822, 0.85);
  scene.add(hemiLight);

  const exteriorSun = new THREE.DirectionalLight(0xaec6ff, 0.7);
  exteriorSun.position.set(6, 14, 18);
  scene.add(exteriorSun);

  const entranceWarmSpot = new THREE.PointLight(0xffddb0, 3.2, 16, 1.6);
  entranceWarmSpot.position.set(0, 4.3, 2.2);
  scene.add(entranceWarmSpot);

  const aisleLights = [];
  for (let z = -8; z >= -58; z -= 12.5) {
    const warmLight = new THREE.PointLight(0xffe4c4, 2.8, 22, 1.5);
    warmLight.position.set(0, 5.8, z);
    scene.add(warmLight);
    aisleLights.push(warmLight);
  }

  /* ------------------------------------------------------------------------
     Reflective Polished Marble Floor + Wet Exterior Asphalt Street
     ------------------------------------------------------------------------ */
  // Real-time planar reflector beneath semi-transparent marble layer (interior)
  if (typeof THREE.Reflector !== "undefined") {
    const mirrorGeo = new THREE.PlaneGeometry(20.4, 66);
    const floorMirror = new THREE.Reflector(mirrorGeo, {
      clipBias: 0.003,
      textureWidth: Math.min(1024, window.innerWidth),
      textureHeight: Math.min(1024, window.innerHeight),
      color: 0x555c6e
    });
    floorMirror.rotation.x = -Math.PI / 2;
    floorMirror.position.set(0, 0.0, -33);
    scene.add(floorMirror);

    const marbleOverlay = new THREE.Mesh(
      new THREE.PlaneGeometry(20.4, 66),
      new THREE.MeshStandardMaterial({
        map: marbleTex,
        transparent: true,
        opacity: 0.78,
        roughness: 0.22,
        metalness: 0.15
      })
    );
    marbleOverlay.rotation.x = -Math.PI / 2;
    marbleOverlay.position.set(0, 0.004, -33);
    scene.add(marbleOverlay);
  } else {
    const fallbackFloor = new THREE.Mesh(
      new THREE.PlaneGeometry(20.4, 66),
      new THREE.MeshStandardMaterial({ map: marbleTex, roughness: 0.2, metalness: 0.25 })
    );
    fallbackFloor.rotation.x = -Math.PI / 2;
    fallbackFloor.position.set(0, 0, -33);
    scene.add(fallbackFloor);
  }

  // Exterior Sidewalk & Wet Asphalt Street (z = 0 to +22)
  const sidewalk = new THREE.Mesh(
    new THREE.BoxGeometry(24, 0.14, 7.5),
    new THREE.MeshStandardMaterial({ map: concreteTex, roughness: 0.72, metalness: 0.05 })
  );
  sidewalk.position.set(0, -0.07, 3.75);
  scene.add(sidewalk);

  const asphaltRoad = new THREE.Mesh(
    new THREE.PlaneGeometry(34, 22),
    new THREE.MeshStandardMaterial({ map: asphaltTex, roughness: 0.34, metalness: 0.15 })
  );
  asphaltRoad.rotation.x = -Math.PI / 2;
  asphaltRoad.position.set(0, -0.14, 17);
  scene.add(asphaltRoad);

  // Exterior Architectural Bollard Lights flanking the walkway
  [-3.8, 3.8].forEach((bx) => {
    [4.5, 9.5].forEach((bz) => {
      const post = new THREE.Mesh(new THREE.BoxGeometry(0.18, 0.9, 0.18), brushedMetalMat);
      post.position.set(bx, 0.45, bz);
      const glowBand = new THREE.Mesh(new THREE.BoxGeometry(0.2, 0.08, 0.2), warmLedMat);
      glowBand.position.set(bx, 0.78, bz);
      scene.add(post, glowBand);
    });
  });

  /* ------------------------------------------------------------------------
     Architectural Interior Shell, Wood Accent Baffles & Track Lighting
     ------------------------------------------------------------------------ */
  const leftWall = new THREE.Mesh(new THREE.BoxGeometry(0.4, 6.8, 66), concreteWallMat);
  leftWall.position.set(-10.2, 3.4, -33);
  const rightWall = new THREE.Mesh(new THREE.BoxGeometry(0.4, 6.8, 66), concreteWallMat);
  rightWall.position.set(10.2, 3.4, -33);
  const backWall = new THREE.Mesh(new THREE.BoxGeometry(20.8, 6.8, 0.5), concreteWallMat);
  backWall.position.set(0, 3.4, -65.5);
  const ceiling = new THREE.Mesh(
    new THREE.PlaneGeometry(20.8, 66),
    new THREE.MeshStandardMaterial({ color: 0x0b0d13, roughness: 0.9, side: THREE.DoubleSide })
  );
  ceiling.rotation.x = Math.PI / 2;
  ceiling.position.set(0, 6.6, -33);
  scene.add(leftWall, rightWall, backWall, ceiling);

  // Vertical Fluted Walnut Slats separating Gallery Zones
  [-25.8, -46.0].forEach((zPos) => {
    [-9.88, 9.88].forEach((xPos) => {
      const slatPanel = new THREE.Mesh(new THREE.BoxGeometry(0.18, 6.4, 2.1), woodPanelMat);
      slatPanel.position.set(xPos, 3.2, zPos);
      scene.add(slatPanel);
    });
  });

  // Ceiling Black Aluminum Track Rails + Spotlight Cans + Subtle Light Cones
  const coneMat = new THREE.MeshBasicMaterial({
    color: 0xffe4be,
    transparent: true,
    opacity: 0.032,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
    side: THREE.DoubleSide
  });

  [-6.2, 6.2].forEach((railX) => {
    const rail = new THREE.Mesh(new THREE.BoxGeometry(0.1, 0.08, 62), brushedMetalMat);
    rail.position.set(railX, 6.45, -33);
    scene.add(rail);

    for (let z = -5; z >= -58; z -= 5.5) {
      const can = new THREE.Mesh(new THREE.CylinderGeometry(0.09, 0.11, 0.28, 16), brushedMetalMat);
      can.position.set(railX, 6.25, z);
      can.rotation.z = railX < 0 ? 0.38 : -0.38;

      const lens = new THREE.Mesh(new THREE.CircleGeometry(0.085, 16), warmLedMat);
      lens.position.set(railX + (railX < 0 ? -0.05 : 0.05), 6.12, z);
      lens.rotation.x = Math.PI / 2;

      const cone = new THREE.Mesh(new THREE.ConeGeometry(1.1, 3.6, 20, 1, true), coneMat);
      cone.position.set(railX + (railX < 0 ? -0.7 : 0.7), 4.45, z);
      cone.rotation.z = railX < 0 ? 0.38 : -0.38;

      scene.add(can, lens, cone);
    }
  });

  // Recessed Ceiling Cove Lighting Strips
  [-9.85, 9.85].forEach((cx) => {
    const cove = new THREE.Mesh(new THREE.BoxGeometry(0.05, 0.06, 63), coveAccentMat);
    cove.position.set(cx, 6.48, -33);
    scene.add(cove);
  });

  // Luxury Gallery Lounge Benches down the center aisle
  function addLoungeBench(zPos) {
    const bench = new THREE.Group();
    const cushion = new THREE.Mesh(new THREE.BoxGeometry(1.3, 0.18, 3.2), leatherMat);
    cushion.position.y = 0.48;
    const woodBase = new THREE.Mesh(new THREE.BoxGeometry(1.22, 0.12, 3.1), woodPanelMat);
    woodBase.position.y = 0.34;
    [-1.25, 1.25].forEach((lz) => {
      [-0.45, 0.45].forEach((lx) => {
        const leg = new THREE.Mesh(new THREE.CylinderGeometry(0.035, 0.025, 0.3, 12), brushedMetalMat);
        leg.position.set(lx, 0.15, lz);
        bench.add(leg);
      });
    });
    bench.add(cushion, woodBase);
    bench.position.set(0, 0, zPos);
    scene.add(bench);
  }
  addLoungeBench(-14);
  addLoungeBench(-35);
  addLoungeBench(-50);

  /* ------------------------------------------------------------------------
     Realistic Storefront & Frameless Tempered Glass Automatic Sliding Doors
     ------------------------------------------------------------------------ */
  const facadeLeft = new THREE.Mesh(new THREE.BoxGeometry(7.2, 6.8, 0.55), concreteWallMat);
  facadeLeft.position.set(-6.6, 3.4, 0);
  const facadeRight = new THREE.Mesh(new THREE.BoxGeometry(7.2, 6.8, 0.55), concreteWallMat);
  facadeRight.position.set(6.6, 3.4, 0);
  const facadeHeader = new THREE.Mesh(new THREE.BoxGeometry(20.8, 2.3, 0.65), concreteWallMat);
  facadeHeader.position.set(0, 5.65, 0);

  // Exterior Wood Soffit Canopy + Recessed Downlights
  const canopy = new THREE.Mesh(new THREE.BoxGeometry(9.4, 0.18, 2.2), woodPanelMat);
  canopy.position.set(0, 4.55, 1.1);
  [-2.6, 0, 2.6].forEach((lx) => {
    const puck = new THREE.Mesh(new THREE.CylinderGeometry(0.12, 0.12, 0.04, 16), warmLedMat);
    puck.position.set(lx, 4.45, 1.1);
    scene.add(puck);
  });

  // Overhead Stainless Sliding Track Rail
  const doorTrack = new THREE.Mesh(new THREE.BoxGeometry(9.6, 0.14, 0.16), stainlessMat);
  doorTrack.position.set(0, 4.42, 0.06);
  scene.add(facadeLeft, facadeRight, facadeHeader, canopy, doorTrack);

  // Backlit Architectural Marquee Sign
  const marqueeTex = createGallerySignTexture(
    "SAHIL PANWAR STUDIO",
    "VIDEO EDITING • AI FILMS • @itsme_anything01",
    THEMES[activeTheme].accentHex,
    1280,
    260,
    "#0c0f18"
  );
  const marqueeSign = new THREE.Mesh(
    new THREE.PlaneGeometry(8.2, 1.65),
    new THREE.MeshBasicMaterial({ map: marqueeTex })
  );
  marqueeSign.position.set(0, 5.65, 0.36);
  scene.add(marqueeSign);

  // Tempered Glass Sliding Doors with Brushed Steel Pull Bars
  const glassMat = new THREE.MeshPhysicalMaterial({
    color: 0xd8ecff,
    transparent: true,
    opacity: 0.24,
    roughness: 0.06,
    metalness: 0.1,
    reflectivity: 0.92,
    envMapIntensity: 1.6
  });

  function makeRealisticGlassDoor(side) {
    const grp = new THREE.Group();
    const glass = new THREE.Mesh(new THREE.BoxGeometry(3.0, 4.35, 0.04), glassMat);
    const topClamp = new THREE.Mesh(new THREE.BoxGeometry(3.02, 0.1, 0.08), stainlessMat);
    topClamp.position.y = 2.16;
    const botShoe = new THREE.Mesh(new THREE.BoxGeometry(3.02, 0.12, 0.08), stainlessMat);
    botShoe.position.y = -2.14;

    // Subtle frosted safety band across middle
    const frostBand = new THREE.Mesh(
      new THREE.PlaneGeometry(2.96, 0.08),
      new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.16, side: THREE.DoubleSide })
    );
    frostBand.position.set(0, -0.35, 0.025);

    // Vertical stainless steel pull handle
    const handleX = side === "left" ? 1.22 : -1.22;
    const handleBar = new THREE.Mesh(new THREE.CylinderGeometry(0.024, 0.024, 1.35, 16), stainlessMat);
    handleBar.position.set(handleX, -0.15, 0.1);
    grp.add(glass, topClamp, botShoe, frostBand, handleBar);
    grp.position.set(side === "left" ? -1.51 : 1.51, 2.2, 0);
    scene.add(grp);
    return grp;
  }

  const leftDoor = makeRealisticGlassDoor("left");
  const rightDoor = makeRealisticGlassDoor("right");
  let doorOpen = 0;

  /* ------------------------------------------------------------------------
     Gallery Section Signs & Sleek Brushed-Metal OLED Video Monitors
     ------------------------------------------------------------------------ */
  const textureLoader = new THREE.TextureLoader();
  const screenInteractables = [];
  const screenEntries = [];

  function addSectionSign(title, subtitle, x, y, z, rotY, accentHex) {
    const tex = createGallerySignTexture(title, subtitle, accentHex, 1024, 210, "#10131c");
    const backing = new THREE.Mesh(new THREE.BoxGeometry(5.6, 1.18, 0.08), brushedMetalMat);
    const face = new THREE.Mesh(
      new THREE.PlaneGeometry(5.48, 1.08),
      new THREE.MeshBasicMaterial({ map: tex })
    );
    face.position.z = 0.045;
    const grp = new THREE.Group();
    grp.add(backing, face);
    grp.position.set(x, y, z);
    grp.rotation.y = rotY;
    scene.add(grp);
  }

  function createOLEDMonitor(project, index, x, y, z, rotY) {
    const isPortrait = project.aspect === "9:16";
    const w = isPortrait ? 1.48 : 2.85;
    const h = isPortrait ? 2.63 : 1.60;

    const group = new THREE.Group();
    group.position.set(x, y, z);
    group.rotation.y = rotY;

    // Architectural Floating Backing Wall Panel + Subtle Backlight Halo
    const wallMount = new THREE.Mesh(
      new THREE.BoxGeometry(w + 0.36, h + 0.42, 0.05),
      new THREE.MeshStandardMaterial({ color: 0x0c0e15, roughness: 0.75, metalness: 0.15 })
    );
    wallMount.position.z = -0.11;
    group.add(wallMount);

    const haloMat = new THREE.MeshBasicMaterial({
      color: index % 2 === 0 ? THEMES[activeTheme].accent : THEMES[activeTheme].secondary,
      transparent: true,
      opacity: 0.45
    });
    const haloStrip = new THREE.Mesh(new THREE.BoxGeometry(w + 0.1, h + 0.1, 0.02), haloMat);
    haloStrip.position.z = -0.075;
    group.add(haloStrip);

    // Anodized Brushed-Metal OLED Bezel
    const bezel = new THREE.Mesh(new THREE.BoxGeometry(w + 0.06, h + 0.06, 0.05), brushedMetalMat);
    bezel.position.z = -0.02;
    group.add(bezel);

    // OLED Display Surface
    const posterTex = textureLoader.load(project.thumbSrc);
    posterTex.encoding = THREE.sRGBEncoding;
    const screenMat = new THREE.MeshBasicMaterial({ map: posterTex });
    const screenMesh = new THREE.Mesh(new THREE.PlaneGeometry(w, h), screenMat);
    screenMesh.position.z = 0.01;
    group.add(screenMesh);

    // Museum-style Brushed Plaque Below Screen
    const plaqueTex = createGallerySignTexture(
      project.title.slice(0, 30),
      `${project.badge}  •  ${project.duration}`,
      THEMES[activeTheme].accentHex,
      768,
      150,
      "#0b0d14"
    );
    const plaque = new THREE.Mesh(
      new THREE.PlaneGeometry(w * 0.96, 0.33),
      new THREE.MeshBasicMaterial({ map: plaqueTex })
    );
    plaque.position.set(0, -(h / 2) - 0.25, 0.01);
    group.add(plaque);

    scene.add(group);

    const entry = {
      index,
      project,
      group,
      screenMesh,
      screenMat,
      posterTex,
      haloMat,
      baseAccent: index % 2 === 0 ? "accent" : "secondary",
      videoTex: null,
      videoEl: null
    };

    screenMesh.userData = { screenEntry: entry };
    screenInteractables.push(screenMesh);
    screenEntries.push(entry);
  }

  const byCat = (cat) => allDisplays.filter((p) => p.category === cat);
  const aiPromos = byCat("ai-promo");
  const music2d = byCat("music-videos");
  const travel = byCat("travel");
  const aiSkills = byCat("ai-skills");
  const clippingBrand = [...byCat("clipping"), ...byCat("brand-ads")];
  const realEstateWorkflow = [...byCat("real-estate"), ...byCat("workflow")];

  // AISLE 1 LEFT: AI Promotional Reels (10)
  addSectionSign("AI PROMOTIONAL REELS", "CANVA AI COMMERCIAL CAMPAIGNS", -9.5, 4.9, -13.5, Math.PI / 2, "#6ce5ff");
  aiPromos.forEach((p, i) => {
    createOLEDMonitor(p, allDisplays.indexOf(p), -9.35, 2.35, -4.5 - i * 2.0, Math.PI / 2 - 0.06);
  });

  // AISLE 1 RIGHT: Music & 2D Animation (7)
  addSectionSign("MUSIC & 2D ANIMATION", "AJNABI • 2D STUDIO PRODUCTIONS", 9.5, 4.9, -14.5, -Math.PI / 2, "#ff7eb6");
  music2d.forEach((p, i) => {
    createOLEDMonitor(p, allDisplays.indexOf(p), 9.35, 2.55, -5.0 - i * 3.3, -Math.PI / 2 + 0.06);
  });

  // AISLE 2 LEFT: Travel & Adventure (8)
  addSectionSign("TRAVEL & ADVENTURE", "RAFTING • BUNGY • HIMALAYAS", -9.5, 4.9, -35.0, Math.PI / 2, "#52f2a8");
  travel.forEach((p, i) => {
    createOLEDMonitor(
      p,
      allDisplays.indexOf(p),
      -9.35,
      p.aspect === "16:9" ? 2.55 : 2.35,
      -27.2 - i * 2.25,
      Math.PI / 2 - 0.06
    );
  });

  // AISLE 2 RIGHT: AI Skills (6)
  addSectionSign("AI SKILLS & VFX", "GENERATIVE CINEMA • SFX • 4K", 9.5, 4.9, -35.5, -Math.PI / 2, "#ffe08a");
  aiSkills.forEach((p, i) => {
    createOLEDMonitor(p, allDisplays.indexOf(p), 9.35, 2.35, -29.5 - i * 2.35, -Math.PI / 2 + 0.06);
  });

  // AISLE 3 LEFT: Clipping & Brand Commercials (4)
  addSectionSign("CLIPPING & BRAND ADS", "NAINITAL • SM COLLECTION", -9.5, 4.9, -51.5, Math.PI / 2, "#ff7eb6");
  clippingBrand.forEach((p, i) => {
    createOLEDMonitor(p, allDisplays.indexOf(p), -9.35, 2.35, -47.5 - i * 2.45, Math.PI / 2 - 0.06);
  });

  // AISLE 3 RIGHT: Real Estate & AI Workflow (3)
  addSectionSign("REAL ESTATE & WORKFLOW", "PROPERTY EDIT • BEHIND THE SCENES", 9.5, 4.9, -51.0, -Math.PI / 2, "#6ce5ff");
  realEstateWorkflow.forEach((p, i) => {
    createOLEDMonitor(p, allDisplays.indexOf(p), 9.35, 2.35, -47.5 - i * 2.7, -Math.PI / 2 + 0.06);
  });

  // BACK WALL: Sculpted Marble + Walnut Reception & Booking Desk
  const deskBase = new THREE.Mesh(new THREE.BoxGeometry(5.6, 1.05, 1.35), woodPanelMat);
  deskBase.position.set(0, 0.525, -60.5);
  const deskTop = new THREE.Mesh(
    new THREE.BoxGeometry(5.76, 0.09, 1.5),
    new THREE.MeshStandardMaterial({ map: marbleTex, roughness: 0.18, metalness: 0.2 })
  );
  deskTop.position.set(0, 1.09, -60.5);
  const deskLed = new THREE.Mesh(new THREE.BoxGeometry(5.4, 0.04, 0.05), coveAccentMat);
  deskLed.position.set(0, 1.02, -59.8);
  scene.add(deskBase, deskTop, deskLed);

  const contactTex = createGallerySignTexture(
    "BOOK SAHIL PANWAR",
    "IG: @itsme_anything01  •  sahilwwe4@gmail.com  [CLICK TO CONTACT]",
    "#6ce5ff",
    1280,
    290,
    "#0d1018"
  );
  const contactFrame = new THREE.Mesh(new THREE.BoxGeometry(7.35, 1.8, 0.08), brushedMetalMat);
  contactFrame.position.set(0, 3.25, -64.1);
  const contactBoard = new THREE.Mesh(
    new THREE.PlaneGeometry(7.15, 1.64),
    new THREE.MeshBasicMaterial({ map: contactTex })
  );
  contactBoard.position.set(0, 3.25, -64.04);
  contactBoard.userData = { isContactBoard: true };
  scene.add(contactFrame, contactBoard);
  screenInteractables.push(contactBoard);

  /* ------------------------------------------------------------------------
     Smart Live Video Texture Pool (Nearest 5 screens play smoothly)
     ------------------------------------------------------------------------ */
  const MAX_LIVE_VIDEOS = 5;
  const livePool = [];

  function releaseVideo(entry) {
    if (!entry.videoEl) return;
    entry.screenMat.map = entry.posterTex;
    entry.screenMat.needsUpdate = true;
    entry.videoEl.pause();
    entry.videoEl.removeAttribute("src");
    entry.videoEl.load();
    if (entry.videoTex) entry.videoTex.dispose();
    entry.videoEl = null;
    entry.videoTex = null;
  }

  function attachVideo(entry) {
    if (entry.videoEl || !entry.project.videoSrc) return;
    const vid = document.createElement("video");
    vid.src = entry.project.videoSrc;
    vid.muted = true;
    vid.loop = true;
    vid.playsInline = true;
    vid.preload = "auto";

    const vTex = new THREE.VideoTexture(vid);
    vTex.encoding = THREE.sRGBEncoding;
    vTex.minFilter = THREE.LinearFilter;
    vTex.magFilter = THREE.LinearFilter;

    entry.videoEl = vid;
    entry.videoTex = vTex;

    vid.addEventListener(
      "canplay",
      () => {
        if (entry.videoTex === vTex) {
          entry.screenMat.map = vTex;
          entry.screenMat.needsUpdate = true;
        }
      },
      { once: true }
    );
    vid.play().catch(() => {});
  }

  let poolTimer = 0;
  function updateLiveVideoPool() {
    if (modalBackdrop.classList.contains("open")) return;
    const ranked = screenEntries
      .map((e) => ({ entry: e, dist: camera.position.distanceTo(e.group.position) }))
      .sort((a, b) => a.dist - b.dist);

    const desired = new Set(ranked.slice(0, MAX_LIVE_VIDEOS).filter((r) => r.dist < 24).map((r) => r.entry));
    for (let i = livePool.length - 1; i >= 0; i--) {
      if (!desired.has(livePool[i])) {
        releaseVideo(livePool[i]);
        livePool.splice(i, 1);
      }
    }
    desired.forEach((entry) => {
      if (!livePool.includes(entry)) {
        attachVideo(entry);
        livePool.push(entry);
      }
    });
  }

  /* ------------------------------------------------------------------------
     Natural Walkthrough Camera Physics & Autopilot Zones
     ------------------------------------------------------------------------ */
  const keys = {};
  let yaw = 0;
  let pitch = 0;
  let targetYaw = 0;
  let targetPitch = 0;
  let walkBobPhase = 0;
  const velocity = new THREE.Vector3();
  let targetAutopilot = null;

  const ZONES = {
    outside: { x: 0, z: 11.2, yaw: 0, pitch: 0.04 },
    "ai-promo": { x: -2.2, z: -13.5, yaw: Math.PI / 2, pitch: 0.02 },
    "music-videos": { x: 2.2, z: -14.5, yaw: -Math.PI / 2, pitch: 0.03 },
    travel: { x: -2.2, z: -35.0, yaw: Math.PI / 2, pitch: 0.02 },
    "ai-skills": { x: 2.2, z: -35.5, yaw: -Math.PI / 2, pitch: 0.02 },
    "clipping-brand": { x: -2.2, z: -51.5, yaw: Math.PI / 2, pitch: 0.02 },
    "real-estate": { x: 2.2, z: -50.8, yaw: -Math.PI / 2, pitch: 0.02 },
    contact: { x: 0, z: -55.5, yaw: 0, pitch: 0.04 }
  };

  function jumpToZone(zoneId) {
    const z = ZONES[zoneId];
    if (!z) return;
    targetAutopilot = { ...z };
    zoneButtons.forEach((b) => b.classList.toggle("active", b.dataset.zone === zoneId));
  }

  zoneButtons.forEach((btn) => btn.addEventListener("click", () => jumpToZone(btn.dataset.zone)));

  if (enterShopBtn) {
    enterShopBtn.addEventListener("click", () => {
      targetAutopilot = { x: 0, z: -5.5, yaw: 0.28, pitch: 0.02 };
    });
  }

  window.addEventListener("keydown", (e) => {
    keys[e.code] = true;
    if (["KeyW", "KeyA", "KeyS", "KeyD", "ArrowUp", "ArrowDown", "ArrowLeft", "ArrowRight"].includes(e.code)) {
      targetAutopilot = null;
    }
    if (e.code === "Escape" && modalBackdrop.classList.contains("open")) closeModal();
  });
  window.addEventListener("keyup", (e) => {
    keys[e.code] = false;
  });

  canvas.addEventListener(
    "wheel",
    (e) => {
      e.preventDefault();
      targetAutopilot = null;
      const forward = new THREE.Vector3(0, 0, -1).applyAxisAngle(new THREE.Vector3(0, 1, 0), yaw);
      velocity.addScaledVector(forward, -e.deltaY * 0.045);
    },
    { passive: false }
  );

  let isDragging = false;
  let dragDistance = 0;
  let prevMouse = { x: 0, y: 0 };
  const pointer = new THREE.Vector2();
  const raycaster = new THREE.Raycaster();
  let hoveredEntry = null;
  let hoveredContact = false;

  canvas.addEventListener("pointerdown", (e) => {
    isDragging = true;
    dragDistance = 0;
    prevMouse = { x: e.clientX, y: e.clientY };
    canvas.classList.add("dragging");
  });

  window.addEventListener("pointermove", (e) => {
    pointer.x = (e.clientX / window.innerWidth) * 2 - 1;
    pointer.y = -(e.clientY / window.innerHeight) * 2 + 1;

    if (isDragging) {
      targetAutopilot = null;
      const dx = e.clientX - prevMouse.x;
      const dy = e.clientY - prevMouse.y;
      dragDistance += Math.hypot(dx, dy);
      targetYaw += dx * 0.0044;
      targetPitch = Math.max(-0.52, Math.min(0.52, targetPitch + dy * 0.0036));
      prevMouse = { x: e.clientX, y: e.clientY };
    }
  });

  window.addEventListener("pointerup", () => {
    if (isDragging && dragDistance < 7) {
      if (hoveredEntry) openModal(hoveredEntry.index);
      else if (hoveredContact) contactModal.classList.add("open");
    }
    isDragging = false;
    canvas.classList.remove("dragging");
  });

  const touchMove = { f: 0, s: 0 };
  document.querySelectorAll(".touch-btn").forEach((btn) => {
    const dir = btn.dataset.move;
    const setDir = (val) => {
      targetAutopilot = null;
      if (dir === "up") touchMove.f = val;
      if (dir === "down") touchMove.f = -val;
      if (dir === "left") touchMove.s = -val;
      if (dir === "right") touchMove.s = val;
    };
    btn.addEventListener("pointerdown", (e) => { e.stopPropagation(); setDir(1); });
    btn.addEventListener("pointerup", () => setDir(0));
    btn.addEventListener("pointerleave", () => setDir(0));
  });

  function clampCamera() {
    camera.position.x = Math.max(-6.8, Math.min(6.8, camera.position.x));
    camera.position.z = Math.max(-58.5, Math.min(13.5, camera.position.z));
  }

  /* ------------------------------------------------------------------------
     Cinema Lightbox & Contact Modal
     ------------------------------------------------------------------------ */
  let currentModalIdx = 0;

  function openModal(idx) {
    currentModalIdx = idx;
    const item = allDisplays[idx];
    if (!item) return;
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

  if (openContactBtn) openContactBtn.addEventListener("click", () => contactModal.classList.add("open"));
  if (closeContactBtn) closeContactBtn.addEventListener("click", () => contactModal.classList.remove("open"));
  if (contactModal) contactModal.addEventListener("click", (e) => { if (e.target === contactModal) contactModal.classList.remove("open"); });
  if (copyEmailBtn) {
    copyEmailBtn.addEventListener("click", () => {
      navigator.clipboard.writeText(profile.email).then(() => showToast(`Copied: ${profile.email}`));
    });
  }

  /* ------------------------------------------------------------------------
     Theme Switcher (Updates Architectural Cove Lighting & Screen Halos)
     ------------------------------------------------------------------------ */
  function applyTheme(name) {
    if (!THEMES[name]) return;
    activeTheme = name;
    localStorage.setItem("sahil_theme", name);
    if (name === "cyber") document.documentElement.removeAttribute("data-theme");
    else document.documentElement.setAttribute("data-theme", name);
    document.querySelectorAll(".theme-dot").forEach((d) => d.classList.toggle("active", d.dataset.setTheme === name));

    const t = THEMES[name];
    scene.background.setHex(t.sky);
    scene.fog.color.setHex(t.sky);
    coveAccentMat.color.setHex(t.accent);
    screenEntries.forEach((e) => {
      if (e !== hoveredEntry) {
        e.haloMat.color.setHex(e.baseAccent === "accent" ? t.accent : t.secondary);
      }
    });
  }

  document.querySelectorAll(".theme-dot").forEach((dot) => {
    dot.addEventListener("click", () => {
      applyTheme(dot.dataset.setTheme);
      showToast(`Studio Mood: ${dot.title}`);
    });
  });
  applyTheme(activeTheme);

  /* ------------------------------------------------------------------------
     Main Render Loop
     ------------------------------------------------------------------------ */
  window.addEventListener("resize", () => {
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(window.innerWidth, window.innerHeight);
    if (composer) composer.setSize(window.innerWidth, window.innerHeight);
  });

  const clock = new THREE.Clock();

  function animate() {
    requestAnimationFrame(animate);
    const dt = Math.min(clock.getDelta(), 0.05);

    if (targetAutopilot) {
      camera.position.x += (targetAutopilot.x - camera.position.x) * Math.min(1, dt * 3.8);
      camera.position.z += (targetAutopilot.z - camera.position.z) * Math.min(1, dt * 3.8);
      let dYaw = targetAutopilot.yaw - targetYaw;
      while (dYaw > Math.PI) dYaw -= Math.PI * 2;
      while (dYaw < -Math.PI) dYaw += Math.PI * 2;
      targetYaw += dYaw * Math.min(1, dt * 5);
      targetPitch += (targetAutopilot.pitch - targetPitch) * Math.min(1, dt * 5);
      velocity.set(0, 0, 0);
      if (Math.abs(targetAutopilot.z - camera.position.z) < 0.08 && Math.abs(dYaw) < 0.03) {
        targetAutopilot = null;
      }
    } else if (!modalBackdrop.classList.contains("open")) {
      const accel = 38.0 * dt;
      const forward = new THREE.Vector3(0, 0, -1).applyAxisAngle(new THREE.Vector3(0, 1, 0), yaw);
      const right = new THREE.Vector3(1, 0, 0).applyAxisAngle(new THREE.Vector3(0, 1, 0), yaw);

      if (keys["KeyW"] || keys["ArrowUp"]) velocity.addScaledVector(forward, accel);
      if (keys["KeyS"] || keys["ArrowDown"]) velocity.addScaledVector(forward, -accel);
      if (keys["KeyA"] || keys["ArrowLeft"]) velocity.addScaledVector(right, -accel * 0.85);
      if (keys["KeyD"] || keys["ArrowRight"]) velocity.addScaledVector(right, accel * 0.85);

      if (touchMove.f !== 0) velocity.addScaledVector(forward, touchMove.f * accel);
      if (touchMove.s !== 0) velocity.addScaledVector(right, touchMove.s * accel * 0.85);

      camera.position.addScaledVector(velocity, dt);
      velocity.multiplyScalar(Math.exp(-7.5 * dt));
    }

    clampCamera();

    // Smooth look interpolation + subtle realistic walking head-bob
    yaw += (targetYaw - yaw) * Math.min(1, dt * 12);
    pitch += (targetPitch - pitch) * Math.min(1, dt * 12);
    const speedMag = velocity.length();
    if (speedMag > 0.35) {
      walkBobPhase += dt * 8.5;
    }
    camera.position.y = 1.68 + Math.sin(walkBobPhase) * Math.min(0.022, speedMag * 0.004);
    camera.rotation.y = yaw;
    camera.rotation.x = pitch;

    // Automatic Glass Sliding Doors
    const shouldOpen = camera.position.z < 6.4;
    doorOpen += ((shouldOpen ? 1 : 0) - doorOpen) * Math.min(1, dt * 4.2);
    leftDoor.position.x = -1.51 - doorOpen * 2.65;
    rightDoor.position.x = 1.51 + doorOpen * 2.65;

    if (entranceBanner) {
      entranceBanner.classList.toggle("hidden", camera.position.z < 3.2);
    }

    poolTimer += dt;
    if (poolTimer > 0.35) {
      poolTimer = 0;
      updateLiveVideoPool();
    }

    // Screen Hover Raycast
    if (!isDragging && !modalBackdrop.classList.contains("open")) {
      raycaster.setFromCamera(pointer, camera);
      const hits = raycaster.intersectObjects(screenInteractables, false);
      const hitObj = hits.length > 0 && hits[0].distance < 26 ? hits[0].object : null;
      const newEntry = hitObj && hitObj.userData.screenEntry ? hitObj.userData.screenEntry : null;
      hoveredContact = Boolean(hitObj && hitObj.userData.isContactBoard);

      if (hoveredEntry && hoveredEntry !== newEntry) {
        const t = THEMES[activeTheme];
        hoveredEntry.haloMat.color.setHex(hoveredEntry.baseAccent === "accent" ? t.accent : t.secondary);
        hoveredEntry.haloMat.opacity = 0.45;
        hoveredEntry.group.scale.set(1, 1, 1);
      }

      hoveredEntry = newEntry;

      if (hoveredEntry) {
        hoveredEntry.haloMat.color.setHex(0xffffff);
        hoveredEntry.haloMat.opacity = 0.9;
        hoveredEntry.group.scale.set(1.035, 1.035, 1.035);
        hoverMeta.textContent = `${hoveredEntry.project.badge} • ${hoveredEntry.project.aspect} • ${hoveredEntry.project.duration}`;
        hoverTitle.textContent = `${hoveredEntry.project.title} — Click to Watch`;
        hoverHud.classList.add("visible");
        canvas.classList.add("hovering-screen");
      } else if (hoveredContact) {
        hoverMeta.textContent = "SAHIL PANWAR BOOKING DESK";
        hoverTitle.textContent = "@itsme_anything01 • sahilwwe4@gmail.com — Click to Contact";
        hoverHud.classList.add("visible");
        canvas.classList.add("hovering-screen");
      } else {
        hoverHud.classList.remove("visible");
        canvas.classList.remove("hovering-screen");
      }
    }

    if (composer) composer.render();
    else renderer.render(scene, camera);
  }

  updateLiveVideoPool();
  animate();
})();
