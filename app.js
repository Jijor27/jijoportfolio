/* ==========================================================================
   JIJO RAJAN — PORTFOLIO INTERACTIONS & BEHANCE CASE VIEW
   ========================================================================== */

const TOOL_BADGES = {
  Ps: { code: "Ps", name: "Photoshop", bg: "#001E36", fg: "#31A8FF" },
  Ai: { code: "Ai", name: "Illustrator", bg: "#330000", fg: "#FF9A00" },
  Id: { code: "Id", name: "InDesign", bg: "#49021F", fg: "#FF3366" },
  Ae: { code: "Ae", name: "After Effects", bg: "#00005B", fg: "#9999FF" },
  Pr: { code: "Pr", name: "Premiere Pro", bg: "#00005B", fg: "#EA77FF" },
  Fi: { code: "Fi", name: "Figma", bg: "#1E1E1E", fg: "#0ACF83" },
  Wf: { code: "Wf", name: "Webflow", bg: "#146EF5", fg: "#FFFFFF" },
  Bl: { code: "Bl", name: "Blender", bg: "#2B180A", fg: "#EA7600" }
};

const CASE_STUDIES = {
  "01": {
    index: "01 / GRAPHIC & CAMPAIGN DESIGN",
    title: "Campaign Poster & Social Creatives",
    fields: "Graphic Design · Typography · Print",
    agency: "Cornerstone Design Agency (Trivandrum)",
    period: "July 2023 – Present",
    likes: 184,
    views: "2.4k",
    tools: ["Ps", "Ai", "Id"],
    palette: [
      ["Cobalt Ink", "#003EC4"],
      ["Paper Stock", "#D6D6D3"],
      ["Chalk White", "#FAFAFA"],
      ["Deep Carbon", "#0B0B0B"]
    ],
    summary:
      "Designed marketing creatives, bold typographic posters, digital advertisements, and promotional materials translating client briefs into high-impact visual communication.",
    challenge:
      "Stand out across crowded social feeds and print placements while keeping brand messaging legible in under two seconds.",
    solution:
      "Built a tight-tracked Swiss grotesk typographic system paired with saturated cobalt stock and disciplined negative space.",
    specs: [
      ["AGENCY", "Cornerstone Design Agency (Trivandrum)"],
      ["DISCIPLINE", "Graphic Design, Typography & Layout"],
      ["TOOLS", "Adobe Photoshop, Illustrator, InDesign"],
      ["PERIOD", "July 2023 – Present"]
    ]
  },
  "02": {
    index: "02 / BRAND IDENTITY",
    title: "Visual Identity & Logo Systems",
    fields: "Brand Identity · Guidelines · Print",
    agency: "Cornerstone Design Agency (Trivandrum)",
    period: "July 2023 – Present",
    likes: 218,
    views: "3.1k",
    tools: ["Ai", "Id", "Ps"],
    palette: [
      ["Crimson Hide", "#8B0D14"],
      ["Signal Red", "#C81B22"],
      ["Woven Cream", "#F5F2EB"],
      ["Obsidian", "#101010"]
    ],
    summary:
      "Developed cohesive brand identities, custom logo marks, tactile print guidelines, and consistent visual systems tailored to client business objectives.",
    challenge:
      "Ensure the brand mark retains authority both at micro digital sizes and when blind-debossed onto physical leather and paper packaging.",
    solution:
      "Engineered geometric letterform proportions with clear optical spacing, documented inside a comprehensive brand guidelines manual.",
    specs: [
      ["AGENCY", "Cornerstone Design Agency (Trivandrum)"],
      ["DISCIPLINE", "Brand Identity & Guidelines"],
      ["TOOLS", "Adobe Illustrator, InDesign"],
      ["PERIOD", "July 2023 – Present"]
    ]
  },
  "03": {
    index: "03 / PRINT & PROMOTIONAL DESIGN",
    title: "Brand Collateral & Merchandise",
    fields: "Print Design · Merch · Brand Comms",
    agency: "Cornerstone Design Agency",
    period: "2023 – Present",
    likes: 156,
    views: "1.9k",
    tools: ["Ai", "Ps"],
    palette: [
      ["Natural Canvas", "#E6DEC8"],
      ["Cobalt Print", "#0D42B8"],
      ["Studio Grey", "#DEDEDE"],
      ["Charcoal", "#1A1A1A"]
    ],
    summary:
      "Created promotional print materials, branded tote merchandise, and digital-to-print brand communication while ensuring strict brand consistency across touchpoints.",
    challenge:
      "Translate clean digital typography onto coarse woven textile substrates without losing crisp edge definition.",
    solution:
      "Paired a single high-contrast split-circle emblem with bold geometric sans typography calibrated for single-pass screenprinting.",
    specs: [
      ["AGENCY", "Cornerstone Design Agency"],
      ["DISCIPLINE", "Digital & Print Design"],
      ["TOOLS", "Adobe Illustrator, Photoshop"],
      ["PERIOD", "2023 – Present"]
    ]
  },
  "04": {
    index: "04 / ADVERTISING & PACKAGING",
    title: "Campaign Packaging & Visual Concepts",
    fields: "Packaging · Illustration · Advertising",
    agency: "Cornerstone Design Agency",
    period: "2024",
    likes: 242,
    views: "3.6k",
    tools: ["Ai", "Ps", "Id"],
    palette: [
      ["Electric Cyan", "#19D4FF"],
      ["Pop Magenta", "#F22B8A"],
      ["Solar Yellow", "#FFE629"],
      ["Midnight Navy", "#131336"]
    ],
    summary:
      "Crafted vibrant creative concepts and advertising packaging layouts designed for multi-channel promotional campaigns and retail visibility.",
    challenge:
      "Unify four distinct seasonal product editions under one recognizable shelf architecture.",
    solution:
      "Combined modular geometric labels with bold tropical color-blocking and unified Swiss numbering across every box panel.",
    specs: [
      ["AGENCY", "Cornerstone Design Agency"],
      ["DISCIPLINE", "Creative Concept & Advertising Design"],
      ["TOOLS", "Adobe Illustrator, Photoshop, Canva"],
      ["PERIOD", "2024"]
    ]
  },
  "05": {
    index: "05 / COMMERCIAL MOTION",
    title: "Commercial Motion & Key Visuals",
    fields: "Motion Graphics · Commercial Ads · Direction",
    agency: "Alpha Advertise Marketing Agency (Mumbai)",
    period: "June 2021 – September 2021",
    likes: 193,
    views: "2.8k",
    tools: ["Ae", "Pr", "Ps"],
    palette: [
      ["Pure Stark", "#FFFFFF"],
      ["Signal Visor", "#FF1800"],
      ["Carbon Ink", "#050505"],
      ["Neutral Tint", "#D4D4D4"]
    ],
    summary:
      "Produced motion graphics, kinetic transitions, and animated visual assets for commercials and social media advertisements in collaboration with copywriters and account teams.",
    challenge:
      "Capture immediate attention in fast-paced commercial spots while keeping product focus razor sharp.",
    solution:
      "Stripped visuals down to high-contrast silhouette framing punctuated by kinetic red highlights and crisp transition timing.",
    specs: [
      ["AGENCY", "Alpha Advertise Marketing Agency (Mumbai)"],
      ["DISCIPLINE", "Motion Graphics & Animated Advertising"],
      ["TOOLS", "Adobe After Effects, Premiere Pro"],
      ["PERIOD", "June 2021 – September 2021"]
    ]
  },
  "06": {
    index: "06 / ANIMATED CAMPAIGNS",
    title: "Animated Posters & Digital Video",
    fields: "Motion Design · Duotone · Video",
    agency: "Cornerstone Design Agency",
    period: "2023 – Present",
    likes: 205,
    views: "2.9k",
    tools: ["Ae", "Pr", "Ps"],
    palette: [
      ["Crimson Glow", "#F61900"],
      ["Sky Cyan", "#6FE2FF"],
      ["Deep Coral", "#B81404"],
      ["Ice Tint", "#DFF6FF"]
    ],
    summary:
      "Created animated posters, motion graphics, and digital campaign video content blending bold typography, color tension, and dynamic pacing.",
    challenge:
      "Bridge static print campaign posters with rhythmic social-first motion loops.",
    solution:
      "Applied optical duotone separation and directional motion blur keyframes inside After Effects for seamless 60fps loop deliverables.",
    specs: [
      ["AGENCY", "Cornerstone Design Agency"],
      ["DISCIPLINE", "Motion Design & Video Content"],
      ["TOOLS", "Adobe After Effects, Premiere Pro"],
      ["PERIOD", "2023 – Present"]
    ]
  },
  "07": {
    index: "07 / BRAND GUIDELINES",
    title: "Identity Guidelines & Layout Systems",
    fields: "Brand Guidelines · Editorial · Mentoring",
    agency: "Cornerstone Design Agency",
    period: "2023 – Present",
    likes: 267,
    views: "4.0k",
    tools: ["Id", "Ai", "Ps"],
    palette: [
      ["Signal Mint", "#46E5A6"],
      ["Print Black", "#0B0B0B"],
      ["Paper White", "#F4F4F1"],
      ["Slate Rule", "#7A7A7A"]
    ],
    summary:
      "Established brand guidelines, grid systems, and review standards while coordinating creative tasks and mentoring junior designers.",
    challenge:
      "Keep multi-designer output consistent across simultaneous print, social, and brand identity deliverables.",
    solution:
      "Authored modular Swiss grid specifications, typography hierarchies, and color usage rules used during team design reviews.",
    specs: [
      ["AGENCY", "Cornerstone Design Agency"],
      ["DISCIPLINE", "Brand Guidelines & Design Reviews"],
      ["TOOLS", "Adobe InDesign, Illustrator, Notion"],
      ["PERIOD", "2023 – Present"]
    ]
  },
  "08": {
    index: "08 / ADVERTISING CREATIVES",
    title: "Infographics & Commercial Ad Assets",
    fields: "Infographics · Advertising · Illustration",
    agency: "Alpha Advertise Marketing Agency (Mumbai)",
    period: "2021",
    likes: 149,
    views: "1.7k",
    tools: ["Ai", "Ae", "Ps"],
    palette: [
      ["Desert Cyan", "#33D1F2"],
      ["Coral Neon", "#FF3B30"],
      ["Turquoise", "#1ABC9C"],
      ["Sun Ochre", "#D4AC0D"]
    ],
    summary:
      "Developed animated infographics, social media ads, and campaign artwork translating marketing briefs into engaging commercial visuals.",
    challenge:
      "Deliver memorable commercial ad visuals under rapid agency turnarounds across varied client sectors.",
    solution:
      "Built reusable modular vector rigs and custom retro display compositions ready for both static and animated ad placements.",
    specs: [
      ["AGENCY", "Alpha Advertise Marketing Agency (Mumbai)"],
      ["DISCIPLINE", "Infographics & Ad Visuals"],
      ["TOOLS", "Adobe Illustrator, After Effects"],
      ["PERIOD", "2021"]
    ]
  },
  "09": {
    index: "09 / SOCIAL MEDIA MOTION",
    title: "Social Ad Storytelling & Motion",
    fields: "Art Direction · Motion · Social Ads",
    agency: "Cornerstone Design Agency",
    period: "2024",
    likes: 231,
    views: "3.4k",
    tools: ["Ae", "Ps", "Ai"],
    palette: [
      ["Cobalt Pop", "#0052FF"],
      ["Canary", "#FFE600"],
      ["Crimson Lip", "#E62117"],
      ["Deep Navy", "#04154A"]
    ],
    summary:
      "Combined visual storytelling, character-driven framing, and punchy motion design for client social advertising campaigns.",
    challenge:
      "Make promotional social videos feel culturally sharp rather than generic template ads.",
    solution:
      "Directed bold halftone pattern backgrounds and vibrant primary color contrasts paired with crisp typographic cutdowns.",
    specs: [
      ["AGENCY", "Cornerstone Design Agency"],
      ["DISCIPLINE", "Social Creatives & Motion Graphics"],
      ["TOOLS", "After Effects, Photoshop, Illustrator"],
      ["PERIOD", "2024"]
    ]
  },
  "10": {
    index: "10 / ELEARNING ANIMATION",
    title: "CBSE Science eLearning Modules (Classes 6–8)",
    fields: "2D Animation · Storyboarding · eLearning",
    agency: "Educational Gamers Private Limited (Kollam)",
    period: "September 2021 – June 2023",
    likes: 312,
    views: "5.2k",
    tools: ["Ae", "Ai", "Pr", "Bl"],
    palette: [
      ["Brushed Silver", "#C7CBC9"],
      ["Mint Prism", "#95E0C8"],
      ["Studio Light", "#F2F3F0"],
      ["Graphite", "#2C2E2D"]
    ],
    summary:
      "Designed and animated 2D motion graphics for CBSE Classes 6–8 science eLearning modules — using visual metaphors, narration, typography, and sound effects to simplify complex scientific concepts.",
    challenge:
      "Transform abstract physics, chemistry, and biology syllabus topics into clear, engaging stories for middle-school learners.",
    solution:
      "Storyboarded step-by-step visual metaphors synchronized tightly to voiceover narration, kinetic labels, and custom SFX in After Effects and Premiere Pro.",
    specs: [
      ["COMPANY", "Educational Gamers Private Limited (Kollam)"],
      ["DISCIPLINE", "2D Animation, Storyboarding & Sound Sync"],
      ["TOOLS", "Adobe After Effects, Illustrator, Premiere Pro"],
      ["PERIOD", "September 2021 – June 2023"]
    ]
  },
  "11": {
    index: "11 / PRODUCT UI/UX DESIGN",
    title: "Food Delivery & Billing Applications",
    fields: "UI/UX Design · Wireframes · Design Systems",
    agency: "Zeedz Innovations (Startup)",
    period: "Startup Product Contribution",
    likes: 289,
    views: "4.6k",
    tools: ["Fi", "Wf", "Ai"],
    palette: [
      ["Anodized Black", "#161718"],
      ["Slate Box", "#7E8994"],
      ["Mint Seal", "#5DF2AF"],
      ["Clean Paper", "#F2F2EE"]
    ],
    summary:
      "Designed user flows, wireframes, and digital UI interfaces for food delivery and billing apps at Zeedz Innovations — partnering closely with developers, business stakeholders, and launch teams.",
    challenge:
      "Streamline multi-step ordering and rapid point-of-sale billing flows for high-volume restaurant and delivery workflows.",
    solution:
      "Created clean Figma component libraries, low-friction checkout wireframes, and interactive prototypes tested with team stakeholders.",
    specs: [
      ["STARTUP", "Zeedz Innovations"],
      ["DISCIPLINE", "UI/UX Design, Wireframing & Prototyping"],
      ["TOOLS", "Figma, Webflow, HTML/CSS/JS"],
      ["SCOPE", "Food Delivery & Billing Apps"]
    ]
  },
  "12": {
    index: "12 / VISUAL STORYTELLING",
    title: "Editorial & Concept Storytelling",
    fields: "Concept Design · Print · Storytelling",
    agency: "Cornerstone Design Agency",
    period: "2023 – Present",
    likes: 174,
    views: "2.2k",
    tools: ["Ps", "Ai", "Id"],
    palette: [
      ["Flame Orange", "#FF6B2B"],
      ["Coral Red", "#C81E32"],
      ["Warm Gold", "#FFD166"],
      ["Obsidian", "#060606"]
    ],
    summary:
      "Crafted conceptual brand visuals and print-ready communication pieces emphasizing composition, typography, and visual clarity.",
    challenge:
      "Evoke strong emotional atmosphere in minimal single-frame brand storytelling plates.",
    solution:
      "Focused on dramatic chiaroscuro contrast, botanical warmth, and clean editorial typography proportions.",
    specs: [
      ["AGENCY", "Cornerstone Design Agency"],
      ["DISCIPLINE", "Visual Storytelling & Concept Art"],
      ["TOOLS", "Adobe Photoshop, Illustrator, InDesign"],
      ["PERIOD", "2023 – Present"]
    ]
  },
  featured: {
    index: "FEATURED / STARTUP & PRODUCT UI/UX",
    title: "Zeedz Innovations — Food Delivery & Billing UI/UX",
    fields: "Product UI/UX · Brand Identity · Launch Strategy",
    agency: "Zeedz Innovations (Startup Experience)",
    period: "Startup Product Contribution",
    likes: 348,
    views: "6.1k",
    tools: ["Fi", "Ai", "Ae", "Wf"],
    palette: [
      ["Sky Canvas", "#58BCE8"],
      ["Solar Mango", "#FF9A1F"],
      ["Lime Pop", "#7EE838"],
      ["Berry Deep", "#A80E30"]
    ],
    summary:
      "Contributed to branding, visual identity development, and end-to-end UI/UX design for food delivery and billing applications — building user flows, wireframes, marketing creatives, and launch strategy with developers and stakeholders.",
    challenge:
      "Establish a cohesive visual identity and intuitive product experience simultaneously from zero-to-one startup stage.",
    solution:
      "Unified brand design tokens, Figma interactive prototypes, billing workflows, and launch marketing assets while mentoring contributors during design reviews.",
    specs: [
      ["ORGANIZATION", "Zeedz Innovations (Startup Experience)"],
      ["ROLE", "Creative & Product Design Contributor"],
      ["DELIVERABLES", "User Flows, Wireframes, UI Design, Branding & Launch Comms"],
      ["COLLABORATION", "Developers, Stakeholders, Design Reviews & Mentoring"],
      ["TOOLS", "Figma, Adobe Illustrator, After Effects, Webflow"]
    ]
  }
};

const PROJECT_ORDER = [
  "01", "02", "03", "04", "05", "06",
  "07", "08", "09", "10", "11", "12", "featured"
];

document.addEventListener("DOMContentLoaded", () => {
  initPortfolioFilters();
  initBehanceProjectView();
  initClarityPie();
  initExperienceTable();
  initCraftKeypad();
  initArchiveIndex();
  initContactModal();
});

/* --------------------------------------------------------------------------
   1. PORTFOLIO GRID FILTERING
   -------------------------------------------------------------------------- */
function initPortfolioFilters() {
  const chips = document.querySelectorAll(".filter-chip");
  const cards = document.querySelectorAll(".work-card");
  const brandResetBtn = document.getElementById("brandResetBtn");

  function applyFilter(filter) {
    chips.forEach((c) => {
      const active = c.dataset.filter === filter;
      c.classList.toggle("is-active", active);
      c.setAttribute("aria-pressed", String(active));
    });

    cards.forEach((card) => {
      const match = filter === "all" || card.dataset.category === filter;
      card.classList.toggle("is-hidden", !match);
    });
  }

  chips.forEach((chip) => {
    chip.addEventListener("click", () => {
      const isAlreadyActive = chip.classList.contains("is-active");
      applyFilter(isAlreadyActive ? "all" : chip.dataset.filter);
    });
  });

  if (brandResetBtn) {
    brandResetBtn.addEventListener("click", () => applyFilter("all"));
  }
}

/* --------------------------------------------------------------------------
   2. ADOBE BEHANCE-STYLE PROJECT VIEW
   -------------------------------------------------------------------------- */
function initBehanceProjectView() {
  const backdrop = document.getElementById("projectModal");
  const closeBtn = document.getElementById("closeProjectModal");
  const topTitle = document.getElementById("modalTitle");
  const topFields = document.getElementById("modalFields");
  const canvas = document.getElementById("behanceCanvas");

  const prevBtn = document.getElementById("prevProjectBtn");
  const nextBtn = document.getElementById("nextProjectBtn");

  let activeId = "01";

  function getMediaClone(id) {
    if (id === "featured") {
      const card = document.querySelector('.work-card[data-id="featured"] .work-card-media');
      if (card && !card.firstElementChild) {
        const plate = document.createElement("div");
        plate.className = "bh-placeholder-plate";
        return plate;
      }
      const img = document.createElement("img");
      img.src = "assets/featured-popsicle.svg";
      img.alt = CASE_STUDIES.featured.title;
      return img;
    }
    const card = document.querySelector(`.work-card[data-id="${id}"] .work-card-media`);
    if (card && card.firstElementChild) {
      return card.firstElementChild.cloneNode(true);
    }
    const plate = document.createElement("div");
    plate.className = "bh-placeholder-plate";
    return plate;
  }

  window.openProjectCase = (id) => {
    const data = CASE_STUDIES[id];
    if (!data) return;
    activeId = id;

    topTitle.textContent = data.title;
    topFields.textContent = data.fields;

    const others = PROJECT_ORDER.filter((pid) => pid !== id).slice(0, 3);
    const toolsHtml = data.tools
      .map((code) => {
        const t = TOOL_BADGES[code];
        return `
          <span class="adobe-badge">
            <span class="adobe-square" style="background:${t.bg};color:${t.fg}">${t.code}</span>
            <span>${t.name}</span>
          </span>`;
      })
      .join("");

    const swatchesHtml = data.palette
      .map(
        ([name, hex]) => `
        <div class="bh-swatch">
          <div class="bh-swatch-chip" style="background:${hex}"></div>
          <div class="bh-swatch-meta">
            <span>${name}</span>
            <span>${hex}</span>
          </div>
        </div>`
      )
      .join("");

    const specsHtml = data.specs
      .map(
        ([k, v]) => `
        <div class="spec-row">
          <dt>${k}</dt>
          <dd>${v}</dd>
        </div>`
      )
      .join("");

    canvas.innerHTML = `
      <!-- Module 1: Full-Width Hero Showcase Plate -->
      <div class="bh-hero-plate" id="bhHeroPlate"></div>

      <!-- Module 2: Editorial Overview & Concept Narrative -->
      <section class="bh-text-module">
        <span class="bh-module-kicker">${data.index}</span>
        <h3 class="bh-project-h1">${data.title}</h3>
        <div class="bh-narrative-grid">
          <p class="bh-lead-copy">${data.summary}</p>
          <div class="bh-sub-col">
            <h4>THE BRIEF &amp; CHALLENGE</h4>
            <p>${data.challenge}</p>
            <h4>CREATIVE SOLUTION</h4>
            <p>${data.solution}</p>
          </div>
        </div>
      </section>

      <!-- Module 3: Color Architecture & Visual System -->
      <section class="bh-palette-module">
        <span class="micro-index">VISUAL SYSTEM · COLOR PALETTE</span>
        <div class="bh-swatches">${swatchesHtml}</div>
      </section>

      <!-- Module 4: 2-Up Detail Crop & Tools Spec Card -->
      <section class="bh-two-up" id="bhToolsAnchor">
        <div class="bh-detail-tile">
          <div class="bh-detail-crop" id="bhDetailCrop"></div>
        </div>
        <div class="bh-detail-spec-card">
          <div>
            <span class="micro-index micro-index-muted">PRODUCTION STACK &amp; SPECS</span>
            <h3>${data.agency}</h3>
            <p>${data.period}</p>
          </div>
          <div class="bh-tools-row">${toolsHtml}</div>
          <dl class="spec-list" style="border-top:1px solid #26262B;">
            ${specsHtml.replace(/border-bottom: 1px solid var\(--hairline-light\)/g, "")}
          </dl>
        </div>
      </section>

      <!-- Module 5: Project Credits Strip -->
      <section class="bh-appreciate-footer">
        <div class="bh-meta-strip">
          ${data.fields.toUpperCase()} · ${data.agency.toUpperCase()} · JIJO RAJAN
        </div>
      </section>

      <!-- Module 6: More Projects by Jijo Rajan -->
      <section class="bh-more-section">
        <span class="micro-index">MORE PROJECTS BY JIJO RAJAN</span>
        <div class="bh-more-grid" id="bhMoreGrid"></div>
      </section>
    `;

    const heroPlate = document.getElementById("bhHeroPlate");
    const detailCrop = document.getElementById("bhDetailCrop");
    const heroClone = getMediaClone(id);
    const cropClone = getMediaClone(id);
    if (heroClone) heroPlate.appendChild(heroClone);
    if (cropClone) detailCrop.appendChild(cropClone);

    canvas.querySelectorAll(".bh-detail-spec-card .spec-row").forEach((r) => {
      r.style.borderBottomColor = "#26262B";
      r.querySelector("dd").style.color = "#FFFFFF";
      r.querySelector("dt").style.color = "#8E8E95";
    });

    const moreGrid = document.getElementById("bhMoreGrid");
    others.forEach((pid) => {
      const p = CASE_STUDIES[pid];
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "bh-more-card";
      btn.innerHTML = `<div class="bh-more-thumb"></div><div class="bh-more-title">${p.title}</div>`;
      const thumbClone = getMediaClone(pid);
      if (thumbClone) btn.querySelector(".bh-more-thumb").appendChild(thumbClone);
      btn.addEventListener("click", () => {
        window.openProjectCase(pid);
        backdrop.scrollTo({ top: 0, behavior: "smooth" });
      });
      moreGrid.appendChild(btn);
    });

    backdrop.hidden = false;
    backdrop.setAttribute("aria-hidden", "false");
    backdrop.scrollTop = 0;
    document.body.style.overflow = "hidden";
    closeBtn.focus();
  };

  function closeModal() {
    backdrop.hidden = true;
    backdrop.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
  }

  function stepProject(delta) {
    const idx = PROJECT_ORDER.indexOf(activeId);
    const nextIdx = (idx + delta + PROJECT_ORDER.length) % PROJECT_ORDER.length;
    window.openProjectCase(PROJECT_ORDER[nextIdx]);
  }

  document.querySelectorAll(".work-card").forEach((card) => {
    card.addEventListener("click", () => window.openProjectCase(card.dataset.id));
    card.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        window.openProjectCase(card.dataset.id);
      }
    });
  });

  const featuredBtn = document.getElementById("openFeaturedCase");
  if (featuredBtn) {
    featuredBtn.addEventListener("click", () => window.openProjectCase("featured"));
  }

  const headerBehanceBtn = document.getElementById("headerBehanceBtn");
  if (headerBehanceBtn) {
    headerBehanceBtn.addEventListener("click", () => window.openProjectCase("01"));
  }

  prevBtn.addEventListener("click", () => stepProject(-1));
  nextBtn.addEventListener("click", () => stepProject(1));

  closeBtn.addEventListener("click", closeModal);
  backdrop.addEventListener("click", (e) => {
    if (e.target === backdrop || e.target.id === "behanceShell") closeModal();
  });
  document.addEventListener("keydown", (e) => {
    if (!backdrop.hidden) {
      if (e.key === "Escape") closeModal();
      if (e.key === "ArrowLeft") stepProject(-1);
      if (e.key === "ArrowRight") stepProject(1);
    }
  });
}

/* --------------------------------------------------------------------------
   3. INTERACTIVE CLARITY PIE CHART
   -------------------------------------------------------------------------- */
function initClarityPie() {
  const slices = document.querySelectorAll(".pie-slice");
  const codeEl = document.getElementById("readoutCode");
  const textEl = document.getElementById("readoutText");

  const activateSlice = (slice) => {
    slices.forEach((s) => s.classList.remove("is-active"));
    slice.classList.add("is-active");
    codeEl.textContent = `${slice.dataset.pct} · ${slice.dataset.label}`;
    textEl.textContent = slice.dataset.detail;
  };

  slices.forEach((slice) => {
    slice.addEventListener("mouseenter", () => activateSlice(slice));
    slice.addEventListener("click", () => activateSlice(slice));
  });
}

/* --------------------------------------------------------------------------
   4. EXPERIENCE & EDUCATION DETAILS
   -------------------------------------------------------------------------- */
const EXPERIENCE_DATA = {
  cornerstone: {
    role: "CORNERSTONE DESIGN AGENCY · CREATIVE DESIGNER (FULL-TIME)",
    loc: "TRIVANDRUM, INDIA · JULY 2023 – PRESENT",
    bullets: [
      "Develop brand identities, visual concepts, and creative communication materials for businesses and brands.",
      "Design marketing creatives, digital advertisements, social media graphics, and promotional materials.",
      "Create motion graphics, animated posters, and video content for digital campaigns.",
      "Work on UI/UX design for digital products, including user flows, wireframes, interface design, and interactive prototypes.",
      "Translate client requirements and business objectives into effective visual design solutions.",
      "Coordinate creative tasks, review design output, and mentor junior designers while maintaining brand consistency."
    ]
  },
  edgamers: {
    role: "EDUCATIONAL GAMERS PRIVATE LIMITED · MOTION GRAPHIC ARTIST (FULL-TIME)",
    loc: "KOLLAM, INDIA · SEPTEMBER 2021 – JUNE 2023",
    bullets: [
      "Designed and animated motion graphics for science eLearning modules targeting students from Classes 6–8 (CBSE).",
      "Used visual metaphors, animation, and storytelling to simplify complex scientific concepts.",
      "Created educational animations incorporating narration, typography, and sound effects.",
      "Collaborated with content and production teams to deliver engaging educational experiences."
    ]
  },
  alpha: {
    role: "ALPHA ADVERTISE MARKETING AGENCY PVT. LTD. · MOTION GRAPHIC ARTIST (INTERNSHIP)",
    loc: "MUMBAI, INDIA · JUNE 2021 – SEPTEMBER 2021",
    bullets: [
      "Created motion graphics, animations, transitions, and infographics for client projects.",
      "Developed visual assets for commercials and social media advertisements.",
      "Collaborated with designers, copywriters, and account managers to translate creative briefs into animated content.",
      "Explored animation techniques and workflows to improve creative production."
    ]
  },
  zeedz: {
    role: "ZEEDZ INNOVATIONS · CREATIVE & PRODUCT DESIGN CONTRIBUTOR (STARTUP)",
    loc: "PRODUCT UI/UX & BRANDING",
    bullets: [
      "Contributed to branding and visual identity development for startup initiatives.",
      "Designed UI/UX for food delivery and billing applications, developing user flows, wireframes, and digital interfaces.",
      "Created marketing creatives and product communication materials.",
      "Collaborated with developers and business stakeholders throughout product development.",
      "Contributed to creative strategy, launch planning, design reviews, team coordination, and mentoring."
    ]
  },
  bavfx: {
    role: "BACHELOR OF ANIMATION AND VFX · ARENA ANIMATION (BHARATHIAR UNIVERSITY)",
    loc: "TRIVANDRUM · JULY 2018 – MAY 2021",
    bullets: [
      "Undergraduate specialization in animation principles, visual storytelling, motion graphics, and VFX workflows.",
      "Built foundational mastery across graphic composition, 2D/3D production tools, and video editing."
    ]
  },
  hsc: {
    role: "HIGHER SECONDARY EDUCATION · GOVERNMENT HIGHER SECONDARY SCHOOL",
    loc: "KADAYAL, TAMIL NADU · JUNE 2016 – APRIL 2018",
    bullets: [
      "Completed Higher Secondary Education at Government Higher Secondary School, Kadayal."
    ]
  }
};

function initExperienceTable() {
  const rows = document.querySelectorAll(".exp-row");
  const roleEl = document.getElementById("expDetailRole");
  const locEl = document.getElementById("expDetailLoc");
  const bulletsEl = document.getElementById("expBullets");

  const renderDetail = (key) => {
    const item = EXPERIENCE_DATA[key];
    if (!item) return;
    roleEl.textContent = item.role;
    locEl.textContent = item.loc;
    bulletsEl.innerHTML = item.bullets.map((b) => `<li>${b}</li>`).join("");
  };

  renderDetail("cornerstone");

  rows.forEach((row) => {
    row.addEventListener("click", () => {
      rows.forEach((r) => r.classList.remove("is-active"));
      row.classList.add("is-active");
      renderDetail(row.dataset.index);
    });
  });
}

/* --------------------------------------------------------------------------
   5. PRECISION IN CRAFT — INTERACTIVE KEYPAD
   -------------------------------------------------------------------------- */
function initCraftKeypad() {
  const keys = document.querySelectorAll(".keycap");
  const screen = document.getElementById("keypadScreen");
  const caption = document.getElementById("craftCaption");

  keys.forEach((key) => {
    key.addEventListener("click", () => {
      keys.forEach((k) => k.classList.remove("is-pressed"));
      key.classList.add("is-pressed");
      screen.textContent = `KEY ${key.dataset.key} · ${key.dataset.title}`;
      caption.textContent = key.dataset.copy;
    });
  });
}

/* --------------------------------------------------------------------------
   6. DARK SKILLS & STACK INDEX INVERSE BAR
   -------------------------------------------------------------------------- */
function initArchiveIndex() {
  const rows = document.querySelectorAll(".archive-row");

  rows.forEach((row) => {
    row.addEventListener("mouseenter", () => {
      rows.forEach((r) => r.classList.remove("is-highlighted"));
      row.classList.add("is-highlighted");
    });

    row.addEventListener("click", () => {
      if (row.dataset.project && window.openProjectCase) {
        window.openProjectCase(row.dataset.project);
      }
    });
  });
}

/* --------------------------------------------------------------------------
   7. CONTACT / BRIEF MODAL & EMAIL COPY
   -------------------------------------------------------------------------- */
function initContactModal() {
  const modal = document.getElementById("contactModal");
  const openBtn = document.getElementById("openContactModal");
  const headerContactBtn = document.getElementById("headerContactBtn");
  const closeBtn = document.getElementById("closeContactModal");
  const copyBtn = document.getElementById("copyEmailBtn");
  const form = document.getElementById("briefForm");
  const feedback = document.getElementById("formFeedback");

  function openModal() {
    modal.hidden = false;
    modal.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
    closeBtn.focus();
  }

  function closeModal() {
    modal.hidden = true;
    modal.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
  }

  if (openBtn) openBtn.addEventListener("click", openModal);
  if (headerContactBtn) headerContactBtn.addEventListener("click", openModal);
  closeBtn.addEventListener("click", closeModal);
  modal.addEventListener("click", (e) => {
    if (e.target === modal) closeModal();
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && !modal.hidden) closeModal();
  });

  copyBtn.addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText("jijorajanofficial@gmail.com");
      copyBtn.textContent = "COPIED ✓";
      setTimeout(() => {
        copyBtn.textContent = "COPY ADDRESS";
      }, 1800);
    } catch {
      copyBtn.textContent = "jijorajanofficial@gmail.com";
    }
  });

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const formData = new FormData(form);
    const name = formData.get("name");
    const scope = formData.get("scope");
    feedback.hidden = false;
    feedback.textContent = `Thank you, ${name}. Inquiry noted for ${scope} — Jijo Rajan will get back to you soon.`;
    form.reset();
  });
}
