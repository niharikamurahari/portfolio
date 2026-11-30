/* =========================================================================
   NIHARIKA MURAHARI — PORTFOLIO CONTROL FILE (content.js)
   -------------------------------------------------------------------------
   HOW TO UPDATE YOUR LIVE PORTFOLIO IN 60 SECONDS (ONLY YOU CAN EDIT):
   1. Open your GitHub repository -> click "content.js" -> click the Pencil icon (Edit).
   2. Edit any text, add a project, reorder sections, or update your photo filename below.
   3. Click "Commit changes". GitHub Pages updates your live site in 1-2 minutes.

   HOW TO UPDATE YOUR PHOTO:
   - Upload your new photo to GitHub named "profile.jpg" (overwriting the old one),
     then change photoVersion below from "1" to "2" (so browsers load the new photo right away).
   - OR upload a file with a new name (e.g., "new-headshot.jpg") and update photo: "new-headshot.jpg".
   ========================================================================= */

window.PORTFOLIO_DATA = {
  // 1. LAYOUT & SECTION CONTROLS (Reorder or hide sections anytime)
  layout: {
    showProfileGate: true, // Set to false to skip the "Who's reviewing?" screen on load
    // Rearrange the order below to move sections up or down on the page:
    sectionOrder: ["telemetry", "originals", "insights", "pricingLab", "credentials"],
    // Set any section to false to hide it temporarily without deleting your content:
    visibleSections: {
      telemetry: true,
      originals: true,
      insights: true,
      pricingLab: true,
      credentials: true
    }
  },

  // 2. PROFILE, PHOTO & CONTACT DETAILS
  profile: {
    photo: "profile.jpg",        // Your portrait image file in this GitHub repo (or full image URL)
    photoVersion: "1",           // Bump to "2", "3", etc. whenever you overwrite profile.jpg
    photoFocalPoint: "center 14%",
    brandWord: "NIHARIKA",
    brandSub: "PMT • NPD",
    seriesTag: "EXECUTIVE PORTFOLIO • PHARMA & DERMA-COSMETIC",
    name: "NIHARIKA MURAHARI",
    roleLine: "Product Management (PMT) • New Product Development (NPD) • Brand & Commercial Analytics",
    matchScore: "98% Role Fit",
    metaBadges: ["B.PHARM + MBA", "2026 GRADUATE", "CDSCO • POWER BI • SPSS"],
    locationShort: "Open Pan-India",
    locationFull: "Kurnool, Andhra Pradesh • Open to Relocation Across India",
    locationBadge: "KURNOOL → PAN-INDIA",
    availabilityPill: "Available Immediately",
    portraitCaption: "Bridging Clinical Formulation Science & Commercial Analytics",
    heroDesc:
      "Combining clinical B.Pharmacy formulation science with MBA Marketing & Business Analytics to conceptualize, benchmark, price, and scale dermatological skincare, OTC healthcare, and pharmaceutical brands using Power BI, Tableau, SPSS, Alteryx, and Excel modeling.",
    featuredCaseId: "brandstorm-2027", // Clicking "Play Featured Case Study" opens this project ID
    email: "niharikamurahari@gmail.com",
    phone: "+91 9000377389",
    linkedinUrl: "https://www.linkedin.com/in/niharikamurahari251200p",
    linkedinHandle: "niharikamurahari251200p",
    contactNote:
      "Ready to join head-office Product Management, New Product Development, Category Management, or Market Research teams across India."
  },

  // 3. HERO KPI TILES (4 cards directly below your photo)
  heroKpis: [
    { label: "MBA Analytics", value: "7.90 / 10.0", accent: "white" },
    { label: "B.Pharmacy", value: "7.27 / 10.0", accent: "white" },
    { label: "ICRIEMSD 2025", value: "Best Paper", accent: "green" },
    { label: "Brandstorm 2027", value: "0-to-1 NPD", accent: "teal" }
  ],

  // 4. PROFILE GRAPHICS — CAPABILITY BARS & VERIFIED PROOF POINTS
  telemetry: {
    capabilityBars: [
      { label: "Product Strategy, NPD & Benchmarking", pct: 95 },
      { label: "Power BI, Tableau & Advanced Excel", pct: 92 },
      { label: "Clinical Formulation & CDSCO Basics", pct: 90 },
      { label: "Quantitative Research & SPSS Modeling", pct: 90 },
      { label: "Alteryx Automation, Salesforce & Celonis", pct: 85 }
    ],
    proofPoints: [
      { num: "309", label: "Consumers modeled in SPSS (α = 0.94, Best Paper)" },
      { num: "400+", label: "User profiles mapped in IEEE DEMOcon heatmaps" },
      { num: "9", label: "Industry practicums (Pfizer, BCG, Deloitte, Tata...)" },
      { num: "3", label: "International conference papers & case studies" }
    ]
  },

  // 5. INTERACTIVE PRICING LAB DEFAULTS
  pricingLab: {
    mrp: 599,
    cogs: 135,
    channelPct: 34,
    marketingBudget: 75000,
    refillCogsSavingsPct: 22
  },

  // 6. CASE STUDIES (Add a new object here anytime! Set row: "product" or "analytics")
  // TIP: To use a real screenshot/graphic image for any project, upload the image to GitHub
  // and set image: "my-project.jpg". Leave image: "" to use the built-in SVG graphic.
  caseStudies: [
    {
      id: "brandstorm-2027",
      row: "product",
      title: "L’Oréal Brandstorm 2027: 0-to-1 Derma-Cosmetic Launch",
      timeline: "2026 – Present",
      match: "99% Fit",
      badge: "0-to-1 NPD",
      tags: ["derma", "pmt"],
      tools: ["NPD Strategy", "CDSCO Compliance", "Unit Economics", "GTM"],
      desc: "AI-enabled dermatological skincare concept with mini active shots, QR skin analysis, sustainable refill architecture, and INR pricing tiers.",
      summary:
        "Built a complete 0-to-1 derma-cosmetic skincare launch concept tailored for Indian climate, skin barrier health, and sustainability—pairing low-risk trial mini active shots with QR-code skin assessment and high-margin refill bottles aligned to CDSCO cosmetic guidelines.",
      image: "",
      svg: `<svg viewBox="0 0 640 360" xmlns="http://www.w3.org/2000/svg">
        <defs><linearGradient id="bg1" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#0b132b"/><stop offset="100%" stop-color="#0f5132"/></linearGradient></defs>
        <rect width="640" height="360" fill="url(#bg1)"/>
        <circle cx="530" cy="80" r="115" fill="#14b8a6" fill-opacity="0.16"/>
        <rect x="34" y="34" width="150" height="26" rx="5" fill="#e50914"/>
        <text x="48" y="51" fill="#ffffff" font-family="sans-serif" font-size="11" font-weight="800">L’ORÉAL BRANDSTORM</text>
        <text x="34" y="96" fill="#ffffff" font-family="sans-serif" font-size="25" font-weight="800">0-to-1 Derma-Cosmetic</text>
        <text x="34" y="124" fill="#99f6e4" font-family="sans-serif" font-size="15" font-weight="600">Mini Active Shots &bull; QR Skin Scan &bull; Eco Refills</text>
        <g transform="translate(34, 158)">
          <rect width="174" height="150" rx="12" fill="rgba(15,23,42,0.72)" stroke="#14b8a6"/>
          <text x="16" y="28" fill="#5eead4" font-family="monospace" font-size="11" font-weight="700">01 &bull; ACQUIRE</text>
          <text x="16" y="56" fill="#ffffff" font-family="sans-serif" font-size="15" font-weight="700">Trial Mini Pack</text>
          <text x="16" y="80" fill="#cbd5e1" font-family="sans-serif" font-size="12">Low-ticket entry</text>
          <text x="16" y="98" fill="#cbd5e1" font-family="sans-serif" font-size="12">Fresh active potency</text>
          <rect x="16" y="114" width="120" height="22" rx="5" fill="rgba(20,184,166,0.2)"/>
          <text x="24" y="129" fill="#5eead4" font-family="monospace" font-size="11" font-weight="700">High Trial Rate</text>
        </g>
        <g transform="translate(230, 158)">
          <rect width="174" height="150" rx="12" fill="rgba(15,23,42,0.72)" stroke="#38bdf8"/>
          <text x="16" y="28" fill="#7dd3fc" font-family="monospace" font-size="11" font-weight="700">02 &bull; DIAGNOSE</text>
          <text x="16" y="56" fill="#ffffff" font-family="sans-serif" font-size="15" font-weight="700">QR Skin Scan</text>
          <text x="16" y="80" fill="#cbd5e1" font-family="sans-serif" font-size="12">Forest-zone visual AI</text>
          <text x="16" y="98" fill="#cbd5e1" font-family="sans-serif" font-size="12">Matched active SKU</text>
          <rect x="16" y="114" width="126" height="22" rx="5" fill="rgba(56,189,248,0.2)"/>
          <text x="24" y="129" fill="#7dd3fc" font-family="monospace" font-size="11" font-weight="700">CDSCO Aligned</text>
        </g>
        <g transform="translate(426, 158)">
          <rect width="180" height="150" rx="12" fill="rgba(15,23,42,0.72)" stroke="#e50914"/>
          <text x="16" y="28" fill="#fda4af" font-family="monospace" font-size="11" font-weight="700">03 &bull; RETAIN</text>
          <text x="16" y="56" fill="#ffffff" font-family="sans-serif" font-size="15" font-weight="700">Large Refill Bottle</text>
          <text x="16" y="80" fill="#cbd5e1" font-family="sans-serif" font-size="12">Lower pack COGS</text>
          <text x="16" y="98" fill="#cbd5e1" font-family="sans-serif" font-size="12">Higher LTV repeat</text>
          <rect x="16" y="114" width="132" height="22" rx="5" fill="rgba(229,9,20,0.24)"/>
          <text x="24" y="129" fill="#fda4af" font-family="monospace" font-size="11" font-weight="700">Margin Uplift +</text>
        </g>
      </svg>`,
      episodes: [
        {
          num: "EP 01",
          name: "Consumer Insight",
          heading: "Solving Indian active-skincare trial anxiety & plastic waste",
          points: [
            "Urban Indian consumers hesitate to spend ₹700+ upfront on full-size clinical serums without knowing dermal tolerance.",
            "Humid tropical conditions and pollution accelerate barrier disruption, requiring fresh-potency active dosing.",
            "Standard single-use serum droppers create packaging waste with weak repeat-purchase lock-in."
          ],
          metrics: ["Audience: Urban Indian Skincare Buyers", "Focus: Barrier Health & Tolerance", "Format: Discovery + Refill"]
        },
        {
          num: "EP 02",
          name: "Clinical & CDSCO",
          heading: "Formulation safety and CDSCO cosmetic regulatory alignment",
          points: [
            "Positioned active concentrations strictly within CDSCO cosmetic guidelines to enable rapid retail scaling without drug-license bottlenecks.",
            "Designed sealed mini active shots to protect oxidation-sensitive actives before first use.",
            "Structured transparent clinical claim communication rooted in B.Pharmacy pharmacology knowledge."
          ],
          metrics: ["Framework: CDSCO Cosmetic Rules", "Packaging: Potency-Sealed Mini Shots", "Credibility: Derm-Aligned Claims"]
        },
        {
          num: "EP 03",
          name: "Refill Economics",
          heading: "INR pricing tiers and refill contribution margin modeling",
          points: [
            "Modeled an accessible trial gift-pack tier to lower customer acquisition cost and drive QR scan engagement.",
            "Built INR unit-economics scenarios in Excel comparing first-purchase starter kits against recurring large refill bottles.",
            "Demonstrated how reducing secondary packaging on refills lifts repeat gross margin while lowering consumer cost per ml."
          ],
          metrics: ["Model: Trial-to-Refill Funnel", "Tool: MS Excel P&L Modeling", "KPI: Repeat LTV & Gross Margin"]
        },
        {
          num: "EP 04",
          name: "GTM & Jury KPIs",
          heading: "Commercial KPI dashboard and competitive benchmarks",
          points: [
            "Benchmarked Indian derma-cosmetic competitors across active %, INR/ml pricing, and pack sustainability.",
            "Defined launch scorecard tracking QR Scan Completion, Trial-to-Refill Conversion %, and Contribution Margin.",
            "Structured end-to-end commercial pitch for L’Oréal Brandstorm 2027 national jury evaluation."
          ],
          metrics: ["Competition: Brandstorm 2027", "Primary KPI: Trial-to-Refill %", "Role: Product & Commercial Lead"]
        }
      ]
    },
    {
      id: "haircare-benchmarking",
      row: "product",
      title: "Haircare Formulation Benchmarking & Consumer Recommendation",
      timeline: "2024 • B.Pharmacy Lead",
      match: "97% Fit",
      badge: "Clinical NPD",
      tags: ["derma", "pmt"],
      tools: ["Formulation Lab", "pH & Tolerance", "MS Excel", "Positioning"],
      desc: "Multi-variable benchmark comparing Chemical, Herbal, and Ayurvedic haircare formulations across pH balance, efficacy, and dermal tolerance.",
      summary:
        "Led experimental laboratory benchmarking during B.Pharmacy comparing Chemical, Herbal, and Ayurvedic haircare formulations on scalp pH compatibility, cleansing efficacy, and irritation tolerance—translating lab evidence into a commercial consumer positioning framework.",
      image: "",
      svg: `<svg viewBox="0 0 640 360" xmlns="http://www.w3.org/2000/svg">
        <defs><linearGradient id="bg2" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#1e1b4b"/><stop offset="100%" stop-color="#115e59"/></linearGradient></defs>
        <rect width="640" height="360" fill="url(#bg2)"/>
        <text x="38" y="54" fill="#5eead4" font-family="monospace" font-size="13" font-weight="700">B.PHARMACY LAB BENCHMARKING</text>
        <text x="38" y="88" fill="#ffffff" font-family="sans-serif" font-size="24" font-weight="800">Chemical vs. Herbal vs. Ayurvedic</text>
        <g transform="translate(38, 120)">
          <rect width="564" height="196" rx="14" fill="rgba(15,23,42,0.75)" stroke="rgba(255,255,255,0.14)"/>
          <text x="24" y="34" fill="#cbd5e1" font-family="sans-serif" font-size="12" font-weight="700">BIOLOGICAL COMPATIBILITY &amp; SCALP pH SCORE (LAB MATRIX)</text>
          <text x="24" y="76" fill="#fda4af" font-family="sans-serif" font-size="13" font-weight="700">Chemical</text>
          <rect x="120" y="62" width="230" height="18" rx="6" fill="#e50914"/>
          <text x="362" y="76" fill="#fda4af" font-family="monospace" font-size="12" font-weight="700">High Foam / Dryness Risk</text>
          <text x="24" y="122" fill="#5eead4" font-family="sans-serif" font-size="13" font-weight="700">Herbal</text>
          <rect x="120" y="108" width="320" height="18" rx="6" fill="#14b8a6"/>
          <text x="452" y="122" fill="#5eead4" font-family="monospace" font-size="12" font-weight="700">Optimal pH</text>
          <text x="24" y="168" fill="#fde68a" font-family="sans-serif" font-size="13" font-weight="700">Ayurvedic</text>
          <rect x="120" y="154" width="275" height="18" rx="6" fill="#f59e0b"/>
          <text x="406" y="168" fill="#fde68a" font-family="monospace" font-size="12" font-weight="700">High Tolerance</text>
        </g>
      </svg>`,
      episodes: [
        {
          num: "EP 01",
          name: "Market Problem",
          heading: "Bridging natural-label demand with measurable haircare efficacy",
          points: [
            "Indian haircare shoppers increasingly prefer herbal/Ayurvedic claims but switch back if cleansing or texture falls short.",
            "Structured a head-to-head comparative evaluation across Chemical, Herbal, and Ayurvedic product categories.",
            "Selected critical lab parameters directly linked to scalp health and consumer repeat usage."
          ],
          metrics: ["Categories Benchmarked: 3", "Focus: Scalp Health & Cleansing", "Role: Lead Pharmacy Analyst"]
        },
        {
          num: "EP 02",
          name: "Lab Parameters",
          heading: "Evaluating pH balance, cleansing efficacy, and ingredient tolerance",
          points: [
            "Tested formulation pH stability relative to physiological scalp pH (4.5–5.5) to measure cuticle and barrier safety.",
            "Evaluated mildness, foaming/cleansing performance, and dermal irritation tolerance.",
            "Compiled multi-variable experimental lab logs into structured Excel evaluation matrices."
          ],
          metrics: ["Parameter 1: Scalp pH Balance", "Parameter 2: Efficacy Score", "Parameter 3: Ingredient Tolerance"]
        },
        {
          num: "EP 03",
          name: "Quality Analysis",
          heading: "Isolating optimal biological compatibility profiles",
          points: [
            "Herbal-standardized formulations achieved the strongest balance of mild pH stability and reliable everyday cleansing.",
            "Chemical baselines showed aggressive cleansing but higher risk of cumulative dryness on sensitive scalps.",
            "Ayurvedic extracts showed strong gentle tolerance while highlighting sensory/texture optimization opportunities."
          ],
          metrics: ["Top Profile: Herbal-Active Balance", "Insight: Sensory + Safety Synergy", "Method: Multi-Variable Matrix"]
        },
        {
          num: "EP 04",
          name: "NPD Strategy",
          heading: "Commercial consumer recommendation & claim positioning framework",
          points: [
            "Mapped specific consumer scalp profiles to optimal formulation segments for targeted retail communication.",
            "Validated market viability for natural-active formulations backed by quantitative pH and tolerance proof.",
            "Showcased direct readiness for Derma-Cosmetic NPD and Product Management briefs."
          ],
          metrics: ["Output: Consumer Selection Matrix", "Value: Claim Validation", "Category: Haircare & Scalp OTC"]
        }
      ]
    },
    {
      id: "pfizer-bcg-commercial",
      row: "product",
      title: "Pfizer Molecule-to-Market & BCG Market Penetration Simulations",
      timeline: "2025 – 2026 • Practicums",
      match: "96% Fit",
      badge: "Commercial GTM",
      tags: ["pmt"],
      tools: ["Molecule-to-Market", "BCG Strategy", "Alteryx", "Salesforce CRM"],
      desc: "End-to-end drug commercialization roadmap, market penetration modeling, and enterprise workflow automation across 9 industry simulations.",
      summary:
        "Completed domain-focused commercial simulations with Pfizer (Molecule-to-Market Drug Commercialization) and BCG (Strategy & Market Penetration), backed by Siemens, Citi, AIG, Tata Group, Deloitte (Forage), Salesforce (ExcelR), and Alteryx (EduSkills).",
      image: "",
      svg: `<svg viewBox="0 0 640 360" xmlns="http://www.w3.org/2000/svg">
        <defs><linearGradient id="bg3" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#091526"/><stop offset="100%" stop-color="#134e4a"/></linearGradient></defs>
        <rect width="640" height="360" fill="url(#bg3)"/>
        <text x="38" y="54" fill="#5eead4" font-family="monospace" font-size="13" font-weight="700">PFIZER &bull; BCG &bull; ENTERPRISE PRACTICUMS</text>
        <text x="38" y="88" fill="#ffffff" font-family="sans-serif" font-size="24" font-weight="800">Molecule-to-Market Commercialization</text>
        <g transform="translate(38, 122)">
          <polygon points="0,0 130,0 156,58 130,116 0,116" fill="rgba(20,184,166,0.28)" stroke="#14b8a6"/>
          <text x="18" y="42" fill="#5eead4" font-family="monospace" font-size="11" font-weight="700">STAGE 1</text>
          <text x="18" y="66" fill="#ffffff" font-family="sans-serif" font-size="14" font-weight="700">Clinical Value</text>
          <text x="18" y="86" fill="#cbd5e1" font-family="sans-serif" font-size="11">HCP Differentiation</text>
          <polygon points="144,0 282,0 308,58 282,116 144,116 170,58" fill="rgba(56,189,248,0.24)" stroke="#38bdf8"/>
          <text x="180" y="42" fill="#7dd3fc" font-family="monospace" font-size="11" font-weight="700">STAGE 2</text>
          <text x="180" y="66" fill="#ffffff" font-family="sans-serif" font-size="14" font-weight="700">Market Sizing</text>
          <text x="180" y="86" fill="#cbd5e1" font-family="sans-serif" font-size="11">BCG Penetration</text>
          <polygon points="296,0 434,0 460,58 434,116 296,116 322,58" fill="rgba(229,9,20,0.24)" stroke="#e50914"/>
          <text x="332" y="42" fill="#fda4af" font-family="monospace" font-size="11" font-weight="700">STAGE 3</text>
          <text x="332" y="66" fill="#ffffff" font-family="sans-serif" font-size="14" font-weight="700">Pricing &amp; GTM</text>
          <text x="332" y="86" fill="#cbd5e1" font-family="sans-serif" font-size="11">Pfizer Launch Plan</text>
          <polygon points="448,0 564,0 564,116 448,116 474,58" fill="rgba(70,211,105,0.2)" stroke="#46d369"/>
          <text x="484" y="42" fill="#46d369" font-family="monospace" font-size="11" font-weight="700">STAGE 4</text>
          <text x="484" y="66" fill="#ffffff" font-family="sans-serif" font-size="14" font-weight="700">CRM &amp; BI</text>
          <text x="484" y="86" fill="#cbd5e1" font-family="sans-serif" font-size="11">Alteryx / Sales</text>
        </g>
        <text x="38" y="290" fill="#cbd5e1" font-family="sans-serif" font-size="13">Also Completed: Deloitte Data Profiling &bull; Tata GenAI Visualisation &bull; Siemens &bull; Citi &bull; AIG</text>
      </svg>`,
      episodes: [
        {
          num: "EP 01",
          name: "Pfizer Launch",
          heading: "Molecule-to-Market therapeutic positioning and launch roadmap",
          points: [
            "Translated clinical product profiles into structured commercial positioning for physicians and healthcare stakeholders.",
            "Sequenced pre-launch evidence communication, market access priorities, and launch uptake milestones.",
            "Applied pharmacy literacy to align scientific messaging with brand differentiation."
          ],
          metrics: ["Practicum: Pfizer (Forage)", "Scope: Drug Commercialization", "Target: Pharma PMT"]
        },
        {
          num: "EP 02",
          name: "BCG Strategy",
          heading: "Market penetration modeling and competitive entry analysis",
          points: [
            "Built structured market-entry and penetration scenarios evaluating customer segments and adoption velocity.",
            "Assessed competitive whitespace and pricing sensitivity to identify high-ROI growth levers.",
            "Synthesized quantitative scenarios into crisp executive recommendations."
          ],
          metrics: ["Practicum: BCG Consulting", "Focus: Market Penetration", "Deliverable: Growth Model"]
        },
        {
          num: "EP 03",
          name: "Alteryx & CRM",
          heading: "Workflow automation and CRM reporting readiness",
          points: [
            "Earned Alteryx Designer Core Micro-Credential and completed EduSkills Data Analytics automation simulation (cleaning, parsing, BI prep).",
            "Completed Salesforce Business Analyst Simulation (ExcelR) configuring CRM workflows, custom fields, and admin KPIs.",
            "Completed Tata Group (Data Visualisation & GenAI) and Deloitte (Data Profiling) case practicums."
          ],
          metrics: ["Automation: Alteryx Core", "CRM: Salesforce BA", "BI: Tata & Deloitte"]
        },
        {
          num: "EP 04",
          name: "Risk & Ops",
          heading: "Commercial project management and transaction risk discipline",
          points: [
            "Completed Siemens (Commercial Project Management), Citi (Corporate Transaction Risk), and AIG (Underwriting Data) simulations.",
            "Strengthened budgeting accuracy, stakeholder governance, and risk-adjusted forecasting.",
            "Equipped for cross-functional coordination across R&D, Regulatory, Sales, and Finance."
          ],
          metrics: ["Total Practicums: 9", "Strength: Cross-Functional Execution", "Status: Certified"]
        }
      ]
    },
    {
      id: "icriemsd-brand-trust",
      row: "analytics",
      title: "Consumer Behavior & Brand Trust Analytics — Best Paper Award",
      timeline: "2025 • ICRIEMSD 1st Author",
      match: "99% Fit",
      badge: "Best Paper Award",
      tags: ["analytics", "publications", "derma"],
      tools: ["SPSS Regression", "Power BI", "Tableau", "VADER Sentiment"],
      desc: "Quantitative study across 309 consumers (Cronbach’s Alpha = 0.94) combining SPSS regression with VADER sentiment dashboards in Power BI & Tableau.",
      summary:
        "1st Author & Best Paper Award winner (Paper ID 65) at ICRIEMSD 2025 hosted by O.P. Jindal University. Modeled marketing communication and sustainable brand trust across 309 respondents in SPSS (Cronbach’s Alpha = 0.94) and deployed VADER sentiment tracking in Power BI & Tableau.",
      image: "",
      svg: `<svg viewBox="0 0 640 360" xmlns="http://www.w3.org/2000/svg">
        <defs><linearGradient id="bg4" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#180c14"/><stop offset="100%" stop-color="#7f1d1d"/></linearGradient></defs>
        <rect width="640" height="360" fill="url(#bg4)"/>
        <rect x="38" y="34" width="182" height="26" rx="5" fill="#46d369"/>
        <text x="50" y="51" fill="#0f172a" font-family="sans-serif" font-size="11" font-weight="800">BEST PAPER AWARD &bull; ID 65</text>
        <text x="38" y="96" fill="#ffffff" font-family="sans-serif" font-size="25" font-weight="800">Brand Trust &amp; Sentiment BI</text>
        <text x="38" y="124" fill="#fecdd3" font-family="monospace" font-size="14" font-weight="700">N = 309 Consumers &bull; Cronbach’s Alpha = 0.94</text>
        <g transform="translate(38, 152)">
          <rect width="320" height="164" rx="12" fill="rgba(15,23,42,0.78)" stroke="rgba(255,255,255,0.16)"/>
          <text x="18" y="28" fill="#94a3b8" font-family="monospace" font-size="11" font-weight="700">SPSS REGRESSION IMPACT WEIGHTS</text>
          <rect x="26" y="95" width="42" height="48" rx="5" fill="#64748b"/>
          <rect x="88" y="75" width="42" height="68" rx="5" fill="#38bdf8"/>
          <rect x="150" y="54" width="42" height="89" rx="5" fill="#14b8a6"/>
          <rect x="212" y="38" width="42" height="105" rx="5" fill="#e50914"/>
          <text x="27" y="156" fill="#cbd5e1" font-size="10" font-family="sans-serif">Price</text>
          <text x="88" y="156" fill="#cbd5e1" font-size="10" font-family="sans-serif">Reach</text>
          <text x="148" y="156" fill="#cbd5e1" font-size="10" font-family="sans-serif">Claims</text>
          <text x="212" y="156" fill="#ffffff" font-size="10" font-weight="700" font-family="sans-serif">Trust</text>
        </g>
        <g transform="translate(380, 152)">
          <rect width="222" height="164" rx="12" fill="rgba(15,23,42,0.78)" stroke="#14b8a6"/>
          <text x="18" y="28" fill="#5eead4" font-family="monospace" font-size="11" font-weight="700">VADER + BI PIPELINE</text>
          <circle cx="110" cy="96" r="42" fill="none" stroke="rgba(255,255,255,0.12)" stroke-width="11"/>
          <circle cx="110" cy="96" r="42" fill="none" stroke="#46d369" stroke-width="11" stroke-dasharray="218 264" transform="rotate(-90 110 96)"/>
          <text x="110" y="100" text-anchor="middle" fill="#ffffff" font-family="monospace" font-size="16" font-weight="800">0.94</text>
          <text x="110" y="152" text-anchor="middle" fill="#cbd5e1" font-family="sans-serif" font-size="11">Power BI &amp; Tableau Live View</text>
        </g>
      </svg>`,
      episodes: [
        {
          num: "EP 01",
          name: "Survey Design",
          heading: "Building a statistically validated 309-consumer research instrument",
          points: [
            "Designed a multi-construct survey measuring marketing communication clarity, sustainability credibility, and brand purchase trust.",
            "Gathered and validated 309 primary consumer responses with clean demographic segmentation.",
            "Verified internal reliability in IBM SPSS achieving Cronbach’s Alpha = 0.94."
          ],
          metrics: ["Sample: N = 309 Consumers", "Reliability: Alpha = 0.94", "Author: 1st Author"]
        },
        {
          num: "EP 02",
          name: "SPSS Modeling",
          heading: "Multi-variable regression isolating trust-driving brand claims",
          points: [
            "Ran multi-variable regression analysis in SPSS to separate credible product transparency from generic promotional noise.",
            "Quantified how transparent positioning directly lowers consumer skepticism and lifts purchase intent.",
            "Delivered an evidence-based messaging hierarchy for consumer brands."
          ],
          metrics: ["Software: IBM SPSS", "Technique: Multi-Variable Regression", "Focus: Consumer Perception"]
        },
        {
          num: "EP 03",
          name: "VADER & BI",
          heading: "Real-time sentiment dashboards in Power BI & Tableau",
          points: [
            "Processed qualitative consumer responses through VADER sentiment analysis to quantify positive vs. friction themes.",
            "Built interactive executive brand-trust dashboards in Power BI and Tableau for dynamic segment slicing.",
            "Bridged academic statistical rigor with commercial brand-monitoring workflows."
          ],
          metrics: ["NLP: VADER Sentiment", "Dashboards: Power BI & Tableau", "Use Case: Brand Health Tracking"]
        },
        {
          num: "EP 04",
          name: "Award Impact",
          heading: "Best Paper Award at ICRIEMSD 2025 International Conference",
          points: [
            "Awarded Best Paper (Paper ID 65) at O.P. Jindal University’s 6th International Conference in November 2025.",
            "Recognized by academic and industry jurors for translating statistical modeling into practical brand strategy.",
            "Directly applicable to consumer trust audits in derma-cosmetics and OTC pharma."
          ],
          metrics: ["Award: Best Paper (ICRIEMSD 2025)", "Venue: O.P. Jindal University", "Category: Brand Analytics"]
        }
      ]
    },
    {
      id: "apsrtc-iot-impact",
      row: "analytics",
      title: "Pre- vs. Post-IoT Implementation Impact Analysis (MBA Project)",
      timeline: "2025 – 2026 • Lead Analyst",
      match: "95% Fit",
      badge: "MBA Capstone",
      tags: ["analytics"],
      tools: ["SPSS", "MS Excel", "Statistical Validation", "Retention Ops"],
      desc: "Before-vs.-after statistical impact study measuring commuter convenience, digital ticketing uptake, and retention across APSRTC IoT rollouts.",
      summary:
        "Engineered a rigorous pre- vs. post-IoT impact evaluation using SPSS and MS Excel to quantify commuter satisfaction shifts, operational convenience, and service adoption following live GPS and digital ticketing deployments across APSRTC.",
      image: "",
      svg: `<svg viewBox="0 0 640 360" xmlns="http://www.w3.org/2000/svg">
        <defs><linearGradient id="bg5" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#0f172a"/><stop offset="100%" stop-color="#1e3a8a"/></linearGradient></defs>
        <rect width="640" height="360" fill="url(#bg5)"/>
        <text x="38" y="54" fill="#93c5fd" font-family="monospace" font-size="13" font-weight="700">MBA ANALYTICS PROJECT &bull; APSRTC NETWORK</text>
        <text x="38" y="88" fill="#ffffff" font-family="sans-serif" font-size="24" font-weight="800">Pre- vs. Post-IoT Adoption Impact</text>
        <g transform="translate(38, 120)">
          <rect width="564" height="196" rx="14" fill="rgba(15,23,42,0.78)" stroke="rgba(147,197,253,0.3)"/>
          <line x1="250" y1="24" x2="250" y2="165" stroke="#e50914" stroke-dasharray="5 5" stroke-width="2"/>
          <text x="260" y="38" fill="#fda4af" font-family="monospace" font-size="11" font-weight="700">IOT ROLLOUT (GPS + E-TICKET)</text>
          <polyline fill="none" stroke="#64748b" stroke-width="3.5" points="35,144 105,138 175,140 245,134"/>
          <polyline fill="none" stroke="#14b8a6" stroke-width="4.5" points="250,132 325,94 405,66 485,46 534,36"/>
          <circle cx="250" cy="132" r="5" fill="#e50914"/>
          <circle cx="405" cy="66" r="6" fill="#14b8a6"/>
          <circle cx="534" cy="36" r="7" fill="#46d369"/>
          <text x="35" y="180" fill="#94a3b8" font-family="sans-serif" font-size="12">Pre-IoT Baseline</text>
          <text x="360" y="180" fill="#5eead4" font-family="sans-serif" font-size="12" font-weight="700">Post-IoT Satisfaction &amp; Digital Retention Lift</text>
        </g>
      </svg>`,
      episodes: [
        {
          num: "EP 01",
          name: "Intervention Scope",
          heading: "Evaluating real-world digital transformation in public transit",
          points: [
            "Defined a structured before-vs.-after framework measuring how live GPS vehicle tracking and digital ticketing altered rider experience.",
            "Captured operational friction variables including wait-time uncertainty, boarding speed, and payment trust.",
            "Designed clean structured survey datasets for comparative testing."
          ],
          metrics: ["System: APSRTC Network", "Design: Pre- vs. Post-Study", "Role: Lead Data Analyst"]
        },
        {
          num: "EP 02",
          name: "SPSS Testing",
          heading: "Statistical validation of satisfaction and convenience shifts",
          points: [
            "Executed comparative statistical validation in IBM SPSS and MS Excel across pre- and post-implementation cohorts.",
            "Isolated statistically meaningful gains in predictability and digital ticketing convenience.",
            "Segmented adoption barriers among first-time vs. frequent commuters."
          ],
          metrics: ["Tools: IBM SPSS & MS Excel", "Method: Comparative Hypothesis Testing", "Focus: Service Adoption"]
        },
        {
          num: "EP 03",
          name: "Retention Drivers",
          heading: "Identifying what keeps users engaged after initial rollout",
          points: [
            "Found that real-time ETA accuracy and rapid ticket confirmation were the strongest drivers of repeat digital usage.",
            "Flagged communication gaps that caused riders to revert to cash/manual ticketing.",
            "Mapped user drop-off points into a clear operational action plan."
          ],
          metrics: ["Core Driver: Live ETA Accuracy", "Insight: Frictionless Onboarding", "Skill: User Retention Analytics"]
        },
        {
          num: "EP 04",
          name: "Ops Strategy",
          heading: "Translating analytics into scheduling & commuter engagement",
          points: [
            "Delivered strategic recommendations to optimize digital vehicle scheduling and real-time rider notifications.",
            "Demonstrated ability to convert raw survey statistics into clear product and operational roadmaps.",
            "Directly transferable to consumer app retention and omnichannel customer experience tracking."
          ],
          metrics: ["Deliverable: MBA Capstone Report", "Impact: Operational Intelligence", "Skill: Executive Storytelling"]
        }
      ]
    },
    {
      id: "ieee-crest-research",
      row: "analytics",
      title: "Immersive Tech Heatmaps & AI Sustainability (IEEE & Crest 2025)",
      timeline: "2025 • Co-Author & Researcher",
      match: "94% Fit",
      badge: "IEEE + Crest 2025",
      tags: ["analytics", "publications"],
      tools: ["Power BI Heatmaps", "Python & Excel", "Pearson Correlation", "Benchmarks"],
      desc: "Analyzed 400+ user adoption profiles (IEEE DEMOcon 2025) with Power BI heatmaps plus Google & Tata Motors AI sustainability benchmarking.",
      summary:
        "Co-authored IEEE DEMOcon 2025 research modeling 400+ user technology adoption profiles using Pearson correlation matrices (Python & Excel) and automated Power BI heatmaps, alongside Crest Academy 2025 enterprise AI sustainability benchmarking (Google, Tata Motors).",
      image: "",
      svg: `<svg viewBox="0 0 640 360" xmlns="http://www.w3.org/2000/svg">
        <defs><linearGradient id="bg6" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#111827"/><stop offset="100%" stop-color="#312e81"/></linearGradient></defs>
        <rect width="640" height="360" fill="url(#bg6)"/>
        <text x="38" y="54" fill="#a5b4fc" font-family="monospace" font-size="13" font-weight="700">IEEE DEMOCON 2025 &bull; CREST ACADEMY 2025</text>
        <text x="38" y="88" fill="#ffffff" font-family="sans-serif" font-size="24" font-weight="800">400+ User Heatmaps &amp; AI Benchmarks</text>
        <g transform="translate(38, 122)">
          <rect width="275" height="192" rx="12" fill="rgba(15,23,42,0.8)" stroke="#6366f1"/>
          <text x="16" y="28" fill="#a5b4fc" font-family="monospace" font-size="11" font-weight="700">POWER BI CORRELATION MATRIX</text>
          <rect x="20" y="44" width="44" height="32" rx="4" fill="#14b8a6"/><rect x="70" y="44" width="44" height="32" rx="4" fill="#0d9488"/><rect x="120" y="44" width="44" height="32" rx="4" fill="#1e293b"/><rect x="170" y="44" width="44" height="32" rx="4" fill="#e50914"/>
          <rect x="20" y="82" width="44" height="32" rx="4" fill="#0d9488"/><rect x="70" y="82" width="44" height="32" rx="4" fill="#14b8a6"/><rect x="120" y="82" width="44" height="32" rx="4" fill="#38bdf8"/><rect x="170" y="82" width="44" height="32" rx="4" fill="#1e293b"/>
          <rect x="20" y="120" width="44" height="32" rx="4" fill="#1e293b"/><rect x="70" y="120" width="44" height="32" rx="4" fill="#38bdf8"/><rect x="120" y="120" width="44" height="32" rx="4" fill="#14b8a6"/><rect x="170" y="120" width="44" height="32" rx="4" fill="#46d369"/>
          <text x="20" y="176" fill="#cbd5e1" font-family="sans-serif" font-size="11">400+ User Adoption Profiles</text>
        </g>
        <g transform="translate(334, 122)">
          <rect width="268" height="192" rx="12" fill="rgba(15,23,42,0.8)" stroke="#14b8a6"/>
          <text x="18" y="28" fill="#5eead4" font-family="monospace" font-size="11" font-weight="700">ENTERPRISE SUSTAINABILITY</text>
          <text x="18" y="64" fill="#ffffff" font-family="sans-serif" font-size="16" font-weight="700">Google &amp; Tata Motors</text>
          <text x="18" y="92" fill="#cbd5e1" font-family="sans-serif" font-size="12.5">&bull; Predictive AI infrastructure</text>
          <text x="18" y="116" fill="#cbd5e1" font-family="sans-serif" font-size="12.5">&bull; Energy cost reduction map</text>
          <text x="18" y="140" fill="#cbd5e1" font-family="sans-serif" font-size="12.5">&bull; Competitive ESG intel</text>
          <rect x="18" y="156" width="160" height="22" rx="5" fill="rgba(20,184,166,0.2)"/>
          <text x="26" y="171" fill="#5eead4" font-family="monospace" font-size="11" font-weight="700">Crest Academy 2025</text>
        </g>
      </svg>`,
      episodes: [
        {
          num: "EP 01",
          name: "User Dataset",
          heading: "Evaluating 400+ user profiles in immersive tech adoption",
          points: [
            "Analyzed behavioral adoption variables across 400+ user profiles for IEEE DEMOcon 2025.",
            "Structured multi-attribute datasets capturing usability, perceived usefulness, and integration barriers.",
            "Prepared clean analytical tables for correlation and cluster review."
          ],
          metrics: ["Publication: IEEE DEMOcon 2025", "Sample: 400+ User Profiles", "Role: Co-Author"]
        },
        {
          num: "EP 02",
          name: "Correlation Lab",
          heading: "Pearson correlation matrices in Python and MS Excel",
          points: [
            "Computed Pearson correlation matrices across behavioral and demographic predictors.",
            "Identified the highest-leverage adoption drivers accelerating user onboarding.",
            "Validated consistency between Excel models and Python correlation outputs."
          ],
          metrics: ["Method: Pearson Correlation", "Tools: Python & MS Excel", "Focus: Behavioral Clusters"]
        },
        {
          num: "EP 03",
          name: "Power BI Heatmaps",
          heading: "Automated performance heatmaps for executive visibility",
          points: [
            "Built automated Power BI heatmaps visualizing adoption intensity across user segments.",
            "Enabled rapid identification of underperforming segments needing product intervention.",
            "Demonstrated executive-ready dashboard storytelling."
          ],
          metrics: ["BI Tool: Microsoft Power BI", "Visual: Automated Heatmaps", "Audience: Product & Strategy Leads"]
        },
        {
          num: "EP 04",
          name: "AI Sustainability",
          heading: "Competitive intelligence benchmarking at Crest Academy 2025",
          points: [
            "Benchmarked enterprise AI sustainability initiatives across global leaders including Google and Tata Motors.",
            "Mapped predictive analytics infrastructure directly to operational energy cost savings.",
            "Reinforced research rigor across both consumer and enterprise competitive intelligence."
          ],
          metrics: ["Conference: Crest Academy 2025", "Firms: Google & Tata Motors", "Skill: Competitive Intelligence"]
        }
      ]
    }
  ],

  // 7. SKILLS & COMPETENCIES
  skillGroups: [
    {
      title: "Product & Brand Management",
      items: [
        "Product Management (PMT)",
        "New Product Development (NPD)",
        "Molecule-to-Market Commercialization",
        "Go-To-Market (GTM) Strategy",
        "Product Benchmarking",
        "Pricing & Margin Analysis",
        "Category Management",
        "CDSCO Cosmetic vs. Drug Basics"
      ]
    },
    {
      title: "Analytics, BI & Enterprise Platforms",
      items: [
        "Power BI",
        "Tableau",
        "IBM SPSS",
        "Alteryx (Process Automation)",
        "MS Excel (Pivot Tables, XLOOKUP, Modeling)",
        "Salesforce CRM",
        "Celonis Business Process Mining",
        "Tally ERP"
      ]
    },
    {
      title: "Clinical Research & Professional Skills",
      items: [
        "Pharmacology & Active Ingredients",
        "Clinical Claim Validation",
        "Quantitative Survey Design",
        "Consumer Insights Modeling",
        "Competitive Intelligence",
        "Executive Storytelling"
      ]
    },
    {
      title: "Languages",
      items: ["English (Fluent)", "Telugu (Native)", "Hindi (Fluent)"]
    }
  ],

  // 8. EDUCATION
  education: [
    {
      degree: "MBA — Marketing & Business Analytics",
      school: "G. Pullaiah College of Engineering & Technology, Kurnool",
      years: "2024 – 2026",
      cgpa: "7.90"
    },
    {
      degree: "Bachelor of Pharmacy (B.Pharmacy)",
      school: "Sri Krishnadevaraya University College of Pharmaceutical Sciences, Anantapur",
      years: "2020 – 2024",
      cgpa: "7.27"
    }
  ],

  // 9. INDUSTRY SIMULATIONS & CERTIFICATIONS
  simulations: [
    {
      label: "Commercial & Strategy (Forage):",
      text: "Pfizer (Molecule-to-Market), BCG (Market Penetration), Siemens (Commercial PM), Citi (Risk Modeling), AIG (Underwriting Data)."
    },
    {
      label: "BI & Data Practicums (Forage):",
      text: "Tata Group (Data Visualisation & GenAI Analytics), Deloitte (Data Profiling & Case Analysis)."
    },
    {
      label: "Enterprise Automation & CRM:",
      text: "Alteryx Designer Core Micro-Credential & EduSkills Virtual Simulation; Salesforce Business Analyst Simulation (ExcelR)."
    }
  ]
};
