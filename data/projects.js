/**
 * Sahil Panwar (@itsme_anything01) — Portfolio Project Catalog
 * ------------------------------------------------------------
 * Short edits (<= 1 min) are included in FULL.
 * Long 2-3 min masters are included as ~60-75s highlight cuts.
 */

window.PORTFOLIO_DATA = {
  profile: {
    name: "Sahil Panwar",
    handle: "@itsme_anything01",
    instagramUrl: "https://instagram.com/itsme_anything01",
    email: "sahilwwe4@gmail.com",
    availability: "Available for Reels, Ads & AI Videos"
  },

  categories: [
    { id: "all", label: "All Work", icon: "✦" },
    { id: "ai-promo", label: "AI Promotional Reels", icon: "◈" },
    { id: "music-videos", label: "Music & 2D Animation", icon: "♫" },
    { id: "travel", label: "Travel & Adventure", icon: "⚡" },
    { id: "ai-skills", label: "AI Skills", icon: "◎" },
    { id: "clipping", label: "Clipping Reels", icon: "✂" },
    { id: "brand-ads", label: "Brand & Commercial", icon: "★" },
    { id: "real-estate", label: "Real Estate", icon: "⌂" }
  ],

  workflowShowcase: [
    {
      id: "wf-ajnabi-making",
      tag: "CASE STUDY 01 // MUSIC VIDEO PIPELINE",
      title: "Ajnabi — Making & 38-Clip AI Workflow",
      type: "video",
      duration: "59s FULL",
      videoSrc: "assets/videos/ajnabi-making-full.mp4",
      thumbSrc: "assets/images/ajnabi-carousel-cover.png",
      steps: [
        "Concept & Lyrics Breakdown",
        "AI Prompts & Character Consistency",
        "38+ Multi-Angle AI Scenes",
        "After Effects + CapCut Beat-Sync"
      ],
      summary:
        "Full behind-the-scenes reel showing how prompts, AI video generation, and beat-synced editing came together to produce the Ajnabi music video."
    },
    {
      id: "wf-nanobanana-retouch",
      tag: "CASE STUDY 02 // AI DESIGN & RETOUCH",
      title: "NanoBanana 3 — 4K Visual & Thumbnail Workflow",
      type: "video",
      duration: "58s FULL",
      videoSrc: "assets/videos/nanobanana3-full.mp4",
      thumbSrc: "assets/images/nanobanana3-carousel-cover.png",
      steps: [
        "Base Scene Composition",
        "AI Upscale & Style Transfer",
        "Clean Watermark & Object Fix",
        "High-CTR 4K Export"
      ],
      summary:
        "Complete AI graphic design workflow reel turning raw frames into crisp, high-CTR 4K thumbnails and social carousels."
    }
  ],

  projects: [
    // === AI PROMOTIONAL REELS (Canva AI Promo Projects) ===
    {
      id: "canva-interior-studio",
      title: "The Interior Studio — AI Promo Reel",
      category: "ai-promo",
      type: "video",
      aspect: "9:16",
      duration: "32s FULL",
      featured: false,
      videoSrc: "assets/videos/canva-interior-studio.mp4",
      thumbSrc: "assets/thumbs/canva-interior-studio.jpg",
      tools: ["AI Promo Video", "Canva Motion", "Interior Brand"],
      badge: "AI PROMO REEL",
      summary: "Full 32-second vertical promotional reel crafted with AI visuals and motion graphics for an interior design studio."
    },
    {
      id: "canva-goldy-burger",
      title: "Goldy Burger — Food & Cafe AI Promo",
      category: "ai-promo",
      type: "video",
      aspect: "9:16",
      duration: "62s FULL",
      featured: false,
      videoSrc: "assets/videos/canva-goldy-burger.mp4",
      thumbSrc: "assets/thumbs/canva-goldy-burger.jpg",
      tools: ["AI Commercial", "Canva Edit", "Food Ad"],
      badge: "AI PROMO REEL",
      summary: "Full 62-second AI promotional video highlighting mouth-watering burger visuals, kinetic offers, and brand CTA."
    },
    {
      id: "canva-manni-yaatra",
      title: "Manni Yaatra — Travel Agency AI Promo",
      category: "ai-promo",
      type: "video",
      aspect: "9:16",
      duration: "33s FULL",
      featured: false,
      videoSrc: "assets/videos/canva-manni-yaatra.mp4",
      thumbSrc: "assets/thumbs/canva-manni-yaatra.jpg",
      tools: ["AI Video", "Canva Motion", "Travel Promo"],
      badge: "AI PROMO REEL",
      summary: "Full 33-second AI-powered travel campaign reel designed to drive tour bookings and destination inquiries."
    },
    {
      id: "canva-ab-fit",
      title: "AB Fit — Fitness & Gym AI Promo",
      category: "ai-promo",
      type: "video",
      aspect: "9:16",
      duration: "40s FULL",
      featured: false,
      videoSrc: "assets/videos/canva-ab-fit.mp4",
      thumbSrc: "assets/thumbs/canva-ab-fit.jpg",
      tools: ["AI Fitness Ad", "Canva Motion", "High Energy"],
      badge: "AI PROMO REEL",
      summary: "Full 40-second high-energy fitness promo reel showcasing training motivation, offers, and dynamic transitions."
    },
    {
      id: "canva-studiyo",
      title: "Studiyo — Creative Brand AI Promo",
      category: "ai-promo",
      type: "video",
      aspect: "9:16",
      duration: "32s FULL",
      featured: false,
      videoSrc: "assets/videos/canva-studiyo.mp4",
      thumbSrc: "assets/thumbs/canva-studiyo.jpg",
      tools: ["AI Brand Motion", "Canva Edit", "Social Ad"],
      badge: "AI PROMO REEL",
      summary: "Full 32-second sleek promotional reel designed with AI visuals and modern typography for Studiyo."
    },
    {
      id: "canva-omega-classes",
      title: "Omega Classes — Coaching Institute AI Promo",
      category: "ai-promo",
      type: "video",
      aspect: "9:16",
      duration: "61s FULL",
      featured: false,
      videoSrc: "assets/videos/canva-omega-classes.mp4",
      thumbSrc: "assets/thumbs/canva-omega-classes.jpg",
      tools: ["AI Video", "Canva Motion", "EdTech Promo"],
      badge: "AI PROMO REEL",
      summary: "Full 61-second educational promotional reel created for Omega Classes admissions and student outreach."
    },
    {
      id: "canva-grover-tyre",
      title: "Grover Tyre — Auto Service AI Promo",
      category: "ai-promo",
      type: "video",
      aspect: "9:16",
      duration: "44s FULL",
      featured: false,
      videoSrc: "assets/videos/canva-grover-tyre.mp4",
      thumbSrc: "assets/thumbs/canva-grover-tyre.jpg",
      tools: ["AI Commercial", "Canva Edit", "Local Business"],
      badge: "AI PROMO REEL",
      summary: "Full 44-second automotive business promo reel blending bold callouts, service highlights, and AI visuals."
    },

    // === 1. MUSIC VIDEOS & 2D ANIMATION ===
    {
      id: "ajnabi-official-half",
      title: "Ajnabi — Official AI Music Video",
      category: "music-videos",
      type: "video",
      aspect: "16:9",
      duration: "75s HIGHLIGHT",
      featured: true,
      videoSrc: "assets/videos/ajnabi-official-half.mp4",
      thumbSrc: "assets/images/ajnabi-thumbnail.png",
      tools: ["AI Cinematography", "Storyboarding", "Beat-Sync Edit"],
      badge: "AI MUSIC VIDEO",
      summary: "Extended highlight cut (half of the 2:40 master) from the Ajnabi AI music video — multi-scene prompt continuity, atmospheric lighting, and lyric pacing."
    },
    {
      id: "ajnabi-2d-chhori",
      title: "Ajnabi — 2D Animated Story Edition",
      category: "music-videos",
      type: "video",
      aspect: "16:9",
      duration: "75s HIGHLIGHT",
      featured: false,
      videoSrc: "assets/videos/ajnabi-2d-chhori-half.mp4",
      thumbSrc: "assets/thumbs/ajnabi-2d-chhori-half.jpg",
      tools: ["2D Animation", "AI Illustration", "Music Storytelling"],
      badge: "2D ANIMATED MV",
      summary: "2D animated music video edition featuring hand-crafted illustrated environments, warm storytelling frames, and lyrical sync."
    },
    {
      id: "ajnabi-2d-lyrical",
      title: "Ajnabi — 2D Lyrical Vector Animation",
      category: "music-videos",
      type: "video",
      aspect: "16:9",
      duration: "75s HIGHLIGHT",
      featured: false,
      videoSrc: "assets/videos/ajnabi-2d-lyrical-half.mp4",
      thumbSrc: "assets/thumbs/ajnabi-2d-lyrical-half.jpg",
      tools: ["2D Vector Art", "Lyrical Motion", "After Effects"],
      badge: "2D LYRICAL MV",
      summary: "Minimalist 2D vector animation edition of Ajnabi featuring atmospheric night-lamp scenes, rain window motion, and Hindi/English typography."
    },
    {
      id: "ajnabi-realistic-full",
      title: "Ajnabi — Realistic AI Music Demo",
      category: "music-videos",
      type: "video",
      aspect: "16:9",
      duration: "35s FULL",
      featured: false,
      videoSrc: "assets/videos/ajnabi-realistic-full.mp4",
      thumbSrc: "assets/thumbs/ajnabi-realistic-full.jpg",
      tools: ["Realistic AI Video", "Close-Up VFX", "Color Grade"],
      badge: "REALISTIC MV",
      summary: "Full 35-second photorealistic AI music demo blending cinematic eye close-ups, mountain reflections, and emotional cuts."
    },
    {
      id: "2d-stickman-demo",
      title: "2D Stickman Story — Coded Animation",
      category: "music-videos",
      type: "video",
      aspect: "16:9",
      duration: "06s FULL",
      featured: false,
      videoSrc: "assets/videos/2d-stickman-demo.mp4",
      thumbSrc: "assets/thumbs/2d-stickman-demo.jpg",
      tools: ["2D Animation", "Character Motion", "Scene Lighting"],
      badge: "2D ANIMATION",
      summary: "Custom 2D stickman storytelling animation rendered with city skyline atmosphere, rain effects, and character expressions."
    },
    {
      id: "2d-brushink-demo",
      title: "2D Brush-Ink — Hand-Drawn Explainer",
      category: "music-videos",
      type: "video",
      aspect: "16:9",
      duration: "07s FULL",
      featured: false,
      videoSrc: "assets/videos/2d-brushink-demo.mp4",
      thumbSrc: "assets/thumbs/2d-brushink-demo.jpg",
      tools: ["2D Line Art", "Sketch-to-Ink", "Frame Animation"],
      badge: "2D ANIMATION",
      summary: "Hand-drawn 2D brush-ink animation progressing smoothly from construction sketch lines to inked character motion."
    },
    {
      id: "2d-papercut-demo",
      title: "2D Paper Cutout — Documentary Motion",
      category: "music-videos",
      type: "video",
      aspect: "16:9",
      duration: "04s FULL",
      featured: false,
      videoSrc: "assets/videos/2d-papercut-demo.mp4",
      thumbSrc: "assets/thumbs/2d-papercut-demo.jpg",
      tools: ["2D Cutout Style", "Parallax Depth", "Motion Design"],
      badge: "2D ANIMATION",
      summary: "Textured 2D paper-cutout animated sequence crafted for documentary and historical storytelling."
    },

    // === 2. REAL ESTATE ===
    {
      id: "rishikesh-property-edit",
      title: "Rishikesh Real Estate — Property & Vision Reel",
      category: "real-estate",
      type: "video",
      aspect: "9:16",
      duration: "26s FULL",
      featured: true,
      videoSrc: "assets/videos/rishikesh-property-edit.mp4",
      thumbSrc: "assets/thumbs/rishikesh-property-edit.jpg",
      tools: ["CapCut Pro", "Depth Text Masking", "Real Estate Edit"],
      badge: "REAL ESTATE EDIT",
      summary: "Full edited property promo featuring realistic Rishikesh visuals, layered foreground/background depth text behind the speaker, and architectural graphics."
    },

    // === 3. BRAND & COMMERCIAL ===
    {
      id: "sm-collection-full",
      title: "SM Collection — Maroon Silk & Bag Moods",
      category: "brand-ads",
      type: "video",
      aspect: "9:16",
      duration: "20s FULL",
      featured: true,
      videoSrc: "assets/videos/sm-collection-full.mp4",
      thumbSrc: "assets/images/sm-collection-cover.jpg",
      tools: ["AI Fashion Motion", "CapCut Pro", "Brand Ad"],
      badge: "BRAND CAMPAIGN",
      summary: "Full 20-second ethnic fashion commercial reel blending AI-enhanced motion shots, editorial transitions, and product framing."
    },
    {
      id: "luxury-boutique-full",
      title: "Luxury Boutique — AI Product Unboxing",
      category: "brand-ads",
      type: "video",
      aspect: "9:16",
      duration: "03s FULL",
      featured: false,
      videoSrc: "assets/videos/luxury-boutique-full.mp4",
      thumbSrc: "assets/thumbs/luxury-boutique-full.jpg",
      tools: ["AI Product CGI", "Color Grade", "Ad Hook"],
      badge: "PRODUCT AD",
      summary: "Crisp luxury unboxing visual hook crafted for boutique and e-commerce social campaigns."
    },

    // === 4. TRAVEL & ADVENTURE (Rafting + Bungy + Expedition ALL together) ===
    {
      id: "rishikesh-rapids-full",
      title: "Rishikesh Rapids — 4K Vertical Adventure",
      category: "travel",
      type: "video",
      aspect: "9:16",
      duration: "25s FULL",
      featured: false,
      videoSrc: "assets/videos/rishikesh-rapids-full.mp4",
      thumbSrc: "assets/thumbs/rishikesh-rapids-full.jpg",
      tools: ["4K Grading", "Clean Typography", "Travel Edit"],
      badge: "RAFTING REEL",
      summary: "Full 25-second whitewater rafting reel framed in 9:16 with editorial headers and splash pacing."
    },
    {
      id: "rishikesh-bungy-freestyle",
      title: "Highest Free Style Bungy — Rishikesh",
      category: "travel",
      type: "video",
      aspect: "9:16",
      duration: "27s FULL",
      featured: false,
      videoSrc: "assets/videos/rishikesh-bungy-freestyle.mp4",
      thumbSrc: "assets/thumbs/rishikesh-bungy-freestyle.jpg",
      tools: ["Adventure Edit", "Action Hooks", "CapCut Pro"],
      badge: "BUNGY JUMP",
      summary: "Full 27-second extreme bungy jump reel capturing pre-jump tension, jump release, and bold bottom titles."
    },
    {
      id: "rishikesh-bungy-fly",
      title: "Rishikesh Bungy Fly — Valley Action Reel",
      category: "travel",
      type: "video",
      aspect: "9:16",
      duration: "21s FULL",
      featured: false,
      videoSrc: "assets/videos/rishikesh-bungy-fly.mp4",
      thumbSrc: "assets/thumbs/rishikesh-bungy-fly.jpg",
      tools: ["Slow-Mo Ramp", "SFX", "Adventure Reel"],
      badge: "BUNGY + ZIP",
      summary: "Full 21-second high-altitude valley flight & bungy adventure edit with dramatic sound design."
    },
    {
      id: "himalaya-stay-rafting",
      title: "Himalaya Expedition — Resort & Rafting",
      category: "travel",
      type: "video",
      aspect: "9:16",
      duration: "34s FULL",
      featured: false,
      videoSrc: "assets/videos/himalaya-stay-rafting.mp4",
      thumbSrc: "assets/thumbs/himalaya-stay-rafting.jpg",
      tools: ["Travel Promo", "Color Grade", "Story Cuts"],
      badge: "STAY + RAFTING",
      summary: "Full 34-second hospitality + adventure reel combining hillside dusk resort shots with Ganga river rafting."
    },
    {
      id: "lehron-dosti-full",
      title: "Lehron Se Dosti Kar Lo — Rafting Story",
      category: "travel",
      type: "video",
      aspect: "9:16",
      duration: "44s FULL",
      featured: false,
      videoSrc: "assets/videos/lehron-dosti-full.mp4",
      thumbSrc: "assets/thumbs/lehron-dosti-full.jpg",
      tools: ["CapCut Pro", "Hook Captions", "Color Pop"],
      badge: "RAFTING STORY",
      summary: "Full 44-second story-led river rafting reel with punchy opening captions and smooth action transitions."
    },
    {
      id: "whitewater-funk-full",
      title: "Rishikesh WhiteWater — Montagem Funk",
      category: "travel",
      type: "video",
      aspect: "9:16",
      duration: "21s FULL",
      featured: false,
      videoSrc: "assets/videos/whitewater-funk-full.mp4",
      thumbSrc: "assets/thumbs/whitewater-funk-full.jpg",
      tools: ["Speed Ramps", "Beat Sync", "CapCut Velocity"],
      badge: "VELOCITY EDIT",
      summary: "Full 21-second adrenaline rafting edit cut frame-by-frame to bass drops with velocity speed ramps."
    },
    {
      id: "rafting-sooraj-full",
      title: "Rishikesh Rafting — Sooraj Dooba Vibe",
      category: "travel",
      type: "video",
      aspect: "9:16",
      duration: "20s FULL",
      featured: false,
      videoSrc: "assets/videos/rafting-sooraj-full.mp4",
      thumbSrc: "assets/thumbs/rafting-sooraj-full.jpg",
      tools: ["Drone + GoPro", "Rhythm Cuts", "Color Grade"],
      badge: "ADVENTURE REEL",
      summary: "Full 20-second travel montage blending aerial drone river shots and group rafting energy."
    },

    // === 5. AI SKILLS ===
    {
      id: "wake3am-full",
      title: "3 AM Wake-Up — AI Storytelling Short",
      category: "ai-skills",
      type: "video",
      aspect: "9:16",
      duration: "61s FULL",
      featured: true,
      videoSrc: "assets/videos/wake3am-full.mp4",
      thumbSrc: "assets/images/wake3am-preview.png",
      tools: ["AI Cinematography", "Sound Design", "After Effects"],
      badge: "AI CINEMA",
      summary: "Full 61-second surreal late-night visual storytelling short crafted with custom AI scenes and layered SFX."
    },
    {
      id: "ravana-full",
      title: "Ravana — Full Cinema & Custom SFX",
      category: "ai-skills",
      type: "video",
      aspect: "9:16",
      duration: "58s FULL",
      featured: false,
      videoSrc: "assets/videos/ravana-full.mp4",
      thumbSrc: "assets/thumbs/ravana-full.jpg",
      tools: ["AI Character Gen", "Heavy SFX", "After Effects"],
      badge: "AI + SFX",
      summary: "Full 58-second epic mythological AI visual edit powered by dramatic risers, fire VFX, and bold title design."
    },
    {
      id: "shaka-laka-full",
      title: "Shaka Laka — AI Nostalgia Story",
      category: "ai-skills",
      type: "video",
      aspect: "9:16",
      duration: "50s FULL",
      featured: false,
      videoSrc: "assets/videos/shaka-laka-full.mp4",
      thumbSrc: "assets/thumbs/shaka-laka-full.jpg",
      tools: ["AI Scene Gen", "VO Pacing", "CapCut Pro"],
      badge: "AI STORYTELLING",
      summary: "Full 50-second voiceover-driven nostalgia edit turning classic memories into glowing AI-generated visuals."
    },
    {
      id: "windcatchers-full",
      title: "Ancient Windcatchers — 3D AI Cutaway",
      category: "ai-skills",
      type: "video",
      aspect: "9:16",
      duration: "53s FULL",
      featured: false,
      videoSrc: "assets/videos/windcatchers-full.mp4",
      thumbSrc: "assets/thumbs/windcatchers-full.jpg",
      tools: ["AI 3D Cutaways", "Motion Design", "Explainer"],
      badge: "AI EXPLAINER",
      summary: "Full 53-second architectural explainer reel using AI-generated 3D cutaway visuals."
    },
    {
      id: "wow-signal-full",
      title: "Ek Aisa Signal — AI Mystery Reel",
      category: "ai-skills",
      type: "video",
      aspect: "9:16",
      duration: "67s FULL",
      featured: false,
      videoSrc: "assets/videos/wow-signal-full.mp4",
      thumbSrc: "assets/thumbs/wow-signal-full.jpg",
      tools: ["AI Visuals", "After Effects", "Graphic Motion"],
      badge: "AI MOTION",
      summary: "Full 67-second dark-mode mystery documentary combining custom AI visuals with sleek glowing motion lines."
    },
    {
      id: "nanobanana3-full",
      title: "NanoBanana 3 — 4K AI Retouch Reel",
      category: "ai-skills",
      type: "video",
      aspect: "9:16",
      duration: "58s FULL",
      featured: false,
      videoSrc: "assets/videos/nanobanana3-full.mp4",
      thumbSrc: "assets/images/nanobanana3-carousel-cover.png",
      tools: ["AI Image Gen", "4K Upscale", "Motion Reel"],
      badge: "AI DESIGN SKILL",
      summary: "Full 58-second showcase of AI image generation, cleanup, and 4K thumbnail styling."
    },

    // === 6. CLIPPING REELS ===
    {
      id: "nainital-sudarshan-full",
      title: "Nainital Mania — Sudarshan Shah Story",
      category: "clipping",
      type: "video",
      aspect: "9:16",
      duration: "44s FULL",
      featured: false,
      videoSrc: "assets/videos/nainital-sudarshan-full.mp4",
      thumbSrc: "assets/thumbs/nainital-sudarshan-full.jpg",
      tools: ["Hinglish Captions", "Heritage Graphics", "Retention Cut"],
      badge: "CLIPPING REEL",
      summary: "Full 44-second high-retention 9:16 documentary clipping edit with animated Hinglish captions."
    },
    {
      id: "tehri-bijli-half",
      title: "Tehri Bijli — Newspaper Heritage Clip",
      category: "clipping",
      type: "video",
      aspect: "9:16",
      duration: "60s HIGHLIGHT",
      featured: false,
      videoSrc: "assets/videos/tehri-bijli-half.mp4",
      thumbSrc: "assets/thumbs/tehri-bijli-half.jpg",
      tools: ["Archival Cutouts", "Yellow Hook Title", "CapCut"],
      badge: "HERITAGE CLIP",
      summary: "1-minute highlight cut of the history clipping edit with vintage newspaper cutouts and bold hook headlines."
    }
  ]
};
