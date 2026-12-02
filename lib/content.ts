// ─────────────────────────────────────────────────────────────
//  Edit everything about your portfolio here.
// ─────────────────────────────────────────────────────────────

// Images live in /public — replace a file there (or change a path) to update it.

export const site = {
  first: "Shahryar",
  last: "Minhas",
  initials: "SM",
  // Second line of the hero heading — rotates through these.
  roles: ["Product Designer", "UI Designer", "UX Designer", "AI & SaaS"],
  intro: "Lead product designer helping AI & SaaS teams turn rough MVPs into sleek, investor-ready products.",
  availability: "Open to in-house roles & projects",
  email: "graphy918@gmail.com",
  whatsapp: "+92 310 4734347",
  whatsappHref: "https://wa.me/923104734347",
  portrait: "/profile.jpg",
  socials: [
    { label: "LinkedIn", short: "Ln", href: "https://www.linkedin.com/in/shahryarminhas/" },
    { label: "Dribbble", short: "Dr", href: "https://dribbble.com/shahryart" },
    { label: "Behance", short: "Be", href: "https://www.behance.net/shahryar-minhas" },
    { label: "Instagram", short: "Ig", href: "https://www.instagram.com/shahryarminhas" },
    { label: "GitHub", short: "Gh", href: "https://github.com/Muhammadshahryarminhas/" },
  ],

  manifesto: [
    {
      title: "Beyond generic AI",
      kicker: "Sleek, investor-ready",
      body: "Tired of generic AI designs? I turn rough MVPs into polished products that prove your execution and help you raise with confidence.",
    },
    {
      title: "No agency delays",
      kicker: "Accelerate your startup",
      body: "A senior designer on a direct line. Fast prototypes with Claude, Cursor and Figma, so we explore more options before locking a direction.",
    },
    {
      title: "Start to finish",
      kicker: "Research to dev handoff",
      body: "Branding, flows, dashboards, design systems and clean dev-ready files. The whole product, not just the screens.",
    },
  ],

  // Three marquee rows: the middle one renders as italic outline.
  marquee: [
    ["Research", "Design", "Prototype", "Ship"],
    ["Aramco", "Engro", "Network International", "Dentsco", "Ministry of Culture", "Travel & Leisure"],
    ["Figma", "Framer", "Spline", "ProtoPie", "Claude", "Cursor"],
  ],

  statement: ["From junior screens", "to leading product", "design."],
  about: [
    "I started as a junior graphic and UI designer in 2020. Today I lead UI/UX design at Solutionloft — setting direction, mentoring designers, and building products that work for real users and real business goals.",
    "Along the way I've worked across SaaS, fintech, e-commerce, Web3 and enterprise, from branding and interfaces to research, prototypes, and shipping alongside engineers.",
  ],
  stats: [
    { value: "6+", label: "Years designing" },
    { value: "20+", label: "Brands trusted me" },
    { value: "70K+", label: "Employees onboarded" },
  ],
  experience: [
    { company: "Solutionloft", role: "Lead UI/UX Designer", years: "2023 — Now" },
    { company: "Abacus", role: "UI/UX Consultant", years: "2022 — 2023" },
    { company: "OpenMenu", role: "Sr. UI/UX & Brand Designer", years: "2022 — 2023" },
    { company: "Rich Technologies", role: "Sr. UI/UX & Brand Designer", years: "2021 — 2023" },
    { company: "MavenUp", role: "Jr. Graphic & UI Designer", years: "2020 — 2021" },
  ],

  projects: [
    {
      title: "BrandPulse",
      category: "SaaS · AI · Web App",
      summary: "An AI platform to validate ad creatives before media spend.",
      hue: 250,
      image: "/work/brandpulse.png",
      href: "/work/brandpulse",
    },
    {
      title: "Palm Beaches",
      category: "Travel & Hospitality · iOS & Android",
      summary: "Took booking off the phone and made discovery personal.",
      hue: 190,
      image: "/work/palm-beaches.png",
      href: "/work/palm-beaches",
    },
    {
      title: "Dents.co",
      category: "Automotive · AI · iOS App",
      summary: "Scan a dent with your phone, get an AI repair estimate in seconds.",
      hue: 0,
      image: "/work/dentsco.png",
      href: "/work/dentsco",
    },
  ],

  // "Selected Snaps" cloth gallery — files live in /public/gallery
  gallery: ["1", "2", "3", "2b", "4", "5", "6", "5b", "7", "8", "9", "10", "11", "12"].map(
    (n) => `/gallery/snap-${n}.jpg`
  ),

  // Shown on /pricing
  // Pricing stays locked (buttons, menu and /pricing page) until this moment, then opens by itself.
  // Saturday 5 December 2026, 12:00 AM Pakistan time.
  pricingOpensAt: "2026-12-05T00:00:00+05:00",

  pricing: [
    {
      name: "Launch-Ready MVP",
      tag: "One-time · fixed price",
      price: "$1,499",
      unit: "USD · flat",
      timeline: "0–8 week sprint",
      blurb:
        "Turn your rough MVP into a polished, launch-ready product users instantly understand and investors take seriously.",
      features: [
        "Complete high-fidelity UI/UX redesign in Figma",
        "Optimized core flows — onboarding, value prop & key actions",
        "Users understand your product in under 30–60 seconds",
        "Dashboard & data-visualization polish",
        "Scalable design-system foundations (2× faster iterations)",
        "Full dev-ready handover — clean files, specs & assets",
      ],
      extras: [
        "100% refund if not delivered in 8 weeks",
        "Unlimited revisions until you're 100% satisfied",
        "Free bonus: 48-hour recorded UX teardown + roadmap (worth $997)",
      ],
      cta: "Book a free 30-min call",
      featured: false,
    },
    {
      name: "Monthly Design Retainer",
      tag: "Most popular",
      price: "$800",
      unit: "USD · month",
      timeline: "Dedicated product design partner",
      blurb: "Consistent design momentum without hiring a full-time designer.",
      features: [
        "40 hours of dedicated design work every month",
        "Feature design, flows & onboarding improvements",
        "Dashboard & product polish that moves metrics",
        "Design-system maintenance & updates",
        "2 strategy calls + priority Slack support",
        "Fast priority turnaround (48–72 hours)",
      ],
      extras: [
        "Unlimited revisions within monthly hours",
        "Weekly progress updates",
        "Up to 20% unused hours roll over",
        "Pause or cancel with 30 days' notice",
      ],
      cta: "Book a free 30-min call",
      featured: true,
    },
    {
      name: "Full-Time / In-House",
      tag: "Long-term partnership",
      price: "Let's talk",
      unit: "Scoped individually",
      timeline: "Embedded in your team",
      blurb: "Direct integration into your product organization for long-term growth and high-impact scaling.",
      features: [
        "Dedicated full-time commitment",
        "Embedded in your team and culture",
        "Long-term product ownership and consistency",
        "Priority access to all design & strategy skills",
        "Seamless onboarding and handoff support",
        "Direct access via Slack & daily standups",
      ],
      extras: [],
      cta: "Schedule an interview",
      featured: false,
    },
  ],
};
