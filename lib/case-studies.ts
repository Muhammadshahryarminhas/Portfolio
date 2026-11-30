// Case studies for /work/[slug]. Copy ported from the previous site (Portfolio/src/config/case-studies.ts);
// images live in /public/case-studies/<slug>. Add a study here and it gets a page automatically.

export type CaseStudyImage = {
  alt: string;
  src?: string;
  aspect?: "hero" | "wide" | "square" | "portrait";
  fit?: "cover" | "contain";
};

/** Interactive before/after slider */
export type CaseStudyCompare = {
  caption?: string;
  before: { src: string; alt: string; label: string };
  after: { src: string; alt: string; label: string };
};

/** Phone screens shown in a sideways-scrolling strip */
export type CaseStudyStrip = { title?: string; images: { src: string; alt: string }[] };

export type CaseStudyBlock = {
  title: string;
  body?: string[];
  bullets?: string[];
  decision?: string;
  decisionBullets?: string[];
  cards?: { title: string; body: string[] }[];
  images?: CaseStudyImage[];
  compare?: CaseStudyCompare;
  layout?: "stack" | "split" | "boxes" | "outcome";
};

/** Survey questions shown as an interactive bar chart */
export type CaseStudyPoll = {
  note?: string;
  questions: { q: string; answers: { label: string; value: number }[] }[];
};

export type CaseStudySection = {
  id: string;
  title: string;
  quote?: { text: string; name: string; role: string };
  /** Project phases drawn as bars, e.g. { label: "Design", weeks: 3 } */
  timeline?: { label: string; weeks: number }[];
  poll?: CaseStudyPoll;
  /** Colour swatches; click copies the hex */
  palette?: { name: string; hex: string }[];
  body?: string[];
  bullets?: string[];
  items?: { title: string; body: string; bullets?: string[]; image?: CaseStudyImage }[];
  flow?: string[];
  images?: CaseStudyImage[];
  strip?: CaseStudyStrip;
  blocks?: CaseStudyBlock[];
};

export type CaseStudy = {
  id: string;
  brand: string;
  heading: string;
  timeline: string;
  timelineLines?: string[];
  heroAccent: string;
  heroImage: CaseStudyImage;
  tags: string[];
  shortDescription: string;
  intro: string[];
  roleLine: string;
  teamMembers: string[];
  layout?: "product" | "ux";
  sections: CaseStudySection[];
};

export const caseStudies: Record<string, CaseStudy> = {
  brandpulse: {
    id: "brandpulse",
    brand: "BrandPulse",
    heading: "Designing an AI-powered platform that helps marketers validate ad creatives before investing in media spend.",
    timeline: "Phase 1 — 2 Weeks · Phase 2 — 1 Month · Phase 3 — Continuous",
    timelineLines: [
      "Phase 1 — 2 Weeks",
      "Phase 2 — 1 Month",
      "Phase 3 — Continuous",
    ],
    heroAccent: "#1A7FED",
    heroImage: {
      src: "/case-studies/brandpulse/hero-image.png",
      alt: "BrandPulse product hero — analytics dashboard, HTML5 banner testing, and creative upload flow",
      aspect: "hero",
    },
    tags: ["SaaS", "AI", "Web App", "Creative Testing"],
    shortDescription:
      "BrandPulse helps advertisers validate images, videos, text, and HTML5 banners with real audiences before launching campaigns — so marketers get data-backed insights instead of spending on assumptions.",
    intro: [
      "BrandPulse is a creative testing platform that enables advertisers to validate images, videos, text, and HTML5 banners before launching campaigns. Instead of relying on assumptions, marketers receive data-backed insights that help identify which creative is most likely to capture audience attention.",
      "As the sole Product Designer, I led the product design from discovery through multiple iterations, collaborating closely with business stakeholders, developers, QA, and product leadership to transform an MVP into a scalable product.",
    ],
    roleLine: "Product Designer (End-to-End)",
    teamMembers: [
      "Discovery Lead",
      "Business Development",
      "Product Manager",
      "Developers",
      "QA Engineers",
    ],
    sections: [
      {
        id: "impact",
        title: "Impact",
        body: [
          "The iterative design approach helped evolve BrandPulse from an investor-focused MVP into a more mature product.",
        ],
        items: [
          {
            title: "Mobile-first product shift",
            body: "Moved BrandPulse from a desktop-only MVP to a mobile-first experience after analytics showed most users accessed the platform on mobile browsers.",
          },
          {
            title: "Flexible credit pricing",
            body: "Increased adoption of the credit-based subscription model and reduced checkout drop-offs by supporting bundles alongside one-time payments.",
          },
          {
            title: "In-product creative prep",
            body: "Eliminated third-party editing by integrating image cropping, so users could fix dimensions without leaving BrandPulse.",
          },
          {
            title: "Broader creative formats",
            body: "Expanded testing beyond static ads with HTML5 banner support, ZIP/HTML uploads, and a lightweight live code editor.",
          },
          {
            title: "AI-assisted operations",
            body: "Reduced manual campaign processing with AI-assisted workflows and clearer reports that helped marketers decide faster.",
          },
        ],
        images: [
          {
            src: "/case-studies/brandpulse/impact-image.png",
            alt: "BrandPulse impact — mobile HTML upload, credit pricing plans, and in-app image cropping",
            aspect: "wide",
          },
        ],
      },
      {
        id: "context",
        title: "Context",
        body: [
          "Companies spend thousands of dollars every month on Google Ads without knowing which creative will actually perform best.",
          "Traditional research is expensive, time-consuming, and often happens after marketing budgets have already been spent.",
          "The client wanted a platform where advertisers could upload multiple creative variations, test them with real audiences through the Google network, and receive actionable insights before launching campaigns.",
        ],
      },
      {
        id: "problems-solutions",
        title: "Problems & Solutions",
        items: [
          {
            title: "Mobile access vs desktop-first MVP",
            body: "Usage data showed many customers accessed BrandPulse through mobile browsers, even though the product was designed for desktop.",
            bullets: [
              "Redesigned key workflows for smaller screens",
              "Mobile-first layouts and responsive dashboard",
              "Simplified navigation and improved touch interactions",
            ],
          },
          {
            title: "High payment drop-offs at checkout",
            body: "Users hesitated to pay a relatively high one-time fee for testing a single advertisement.",
            bullets: [
              "Introduced a flexible credit system alongside one-time payments",
              "Users could purchase credit bundles and reuse them across campaigns",
              "Aligned pricing with different customer behaviors and encouraged repeat usage",
            ],
          },
          {
            title: "Upload friction from wrong media dimensions",
            body: "Users frequently uploaded media that didn’t match required dimensions and were redirected to an external image editor — many abandoned the flow.",
            bullets: [
              "Designed an integrated image cropping experience inside BrandPulse",
              "Users could prepare creatives without leaving the platform",
            ],
          },
        ],
      },
      {
        id: "users",
        title: "Users & Their Needs",
        items: [
          {
            title: "Startup Marketers",
            body: "Small teams launching their first campaigns who needed confidence before investing in advertising.",
            bullets: [
              "Validate creatives quickly",
              "Reduce wasted budget",
              "Understand which ad would perform better",
            ],
          },
          {
            title: "Enterprise Marketing Teams",
            body: "Organizations managing multiple campaigns simultaneously.",
            bullets: [
              "Compare multiple creative versions",
              "Make data-driven campaign decisions",
              "Standardize creative evaluation",
            ],
          },
        ],
      },
      {
        id: "team-role",
        title: "Team & My Role",
        body: [
          "I was the sole Product Designer, owning the experience end-to-end — from discovery and research through UI, prototyping, handoff, and report design.",
        ],
        bullets: [
          "Product Discovery, UX Research, Competitive Analysis",
          "User Flows, Wireframing, UI Design, Responsive Design",
          "Feature Prioritization, Prototyping, Developer Handoff, Report Design",
        ],
        items: [
          {
            title: "Team",
            body: "Collaborated across a multidisciplinary group.",
            bullets: [
              "Discovery Lead",
              "Business Development",
              "Product Manager",
              "Developers",
              "QA Engineers",
            ],
          },
          {
            title: "Tools",
            body: "Design and exploration toolkit.",
            bullets: ["Figma", "Pen & Paper"],
          },
        ],
      },
      {
        id: "constraints",
        title: "Constraints & Roadblocks",
        items: [
          {
            title: "Investor-driven MVP scope",
            body: "The initial objective was securing investor interest, so scope had to stay tightly focused on a lean MVP instead of a fully featured platform.",
          },
          {
            title: "Desktop-only first release",
            body: "Shipping desktop first delayed mobile readiness even though real usage patterns later showed many customers accessed BrandPulse on mobile browsers.",
          },
          {
            title: "High one-time pricing",
            body: "A relatively high fee for testing a single ad created checkout hesitation before a more flexible credit model existed.",
          },
          {
            title: "External image editor",
            body: "When creatives didn't match required dimensions, users were sent to a third-party editor — breaking flow continuity and causing drop-offs.",
          },
          {
            title: "Manual campaign processing",
            body: "Every campaign was handled manually by the internal team, which limited operational scale as adoption grew.",
          },
          {
            title: "Long multi-step setup",
            body: "Campaign creation required many targeting steps, so users risked losing progress without a drafts experience.",
          },
        ],
      },
      {
        id: "key-decisions",
        title: "Key Decisions",
        items: [
          {
            title: "MVP over feature breadth",
            body: "Limited the first release to desktop users and the core testing workflow so the product vision could be validated without delaying development.",
          },
          {
            title: "Credits instead of one pricing model",
            body: "Replaced a single high one-time fee path with flexible credit bundles while still allowing one-time payments.",
          },
          {
            title: "Mobile-first redesign",
            body: "Rather than squeezing desktop screens onto phones, I redesigned key workflows specifically for smaller screens.",
          },
          {
            title: "In-product cropping",
            body: "Brought creative preparation into BrandPulse instead of sending users to a third-party editor.",
          },
          {
            title: "AI-assisted operations",
            body: "Shifted campaign analysis from fully manual review to AI processing with human validation before report delivery.",
          },
        ],
      },
      {
        id: "design-solution",
        title: "Design Solution",
        body: [
          "After aligning business goals with user needs, we defined a focused experience around the core creative testing journey.",
        ],
        items: [
          {
            title: "HTML5 banner testing",
            body: "Extended the platform beyond image and video with a lightweight code editor, ZIP/HTML uploads, and live banner previews.",
            image: {
              src: "/case-studies/brandpulse/html5.png",
              alt: "BrandPulse HTML5 banner testing — upload HTML step and Write Code editor for live banner preview",
              aspect: "portrait",
              fit: "contain",
            },
          },
          {
            title: "Drafts",
            body: "Users could save incomplete campaigns and continue exactly where they left off.",
            image: {
              src: "/case-studies/brandpulse/draft.png",
              alt: "BrandPulse drafts — draft campaigns list and Life Events targeting saved as draft",
              aspect: "portrait",
              fit: "contain",
            },
          },
          {
            title: "Wallet experience",
            body: "After credits launched, users needed visibility into available credits, history, package details, and upgrade flow.",
            image: {
              src: "/case-studies/brandpulse/wallet.png",
              alt: "BrandPulse wallet — credit balance, selected plan, transaction history, and buy credits flow",
              aspect: "portrait",
              fit: "contain",
            },
          },
        ],
        images: [
          {
            src: "/case-studies/brandpulse/preview-design-file.png",
            alt: "BrandPulse end-to-end UX flow map — dashboard, drafts, notifications, credits, and subscription plans",
            aspect: "wide",
            fit: "cover",
          },
          {
            src: "/case-studies/brandpulse/pricing-wallet.png",
            alt: "BrandPulse pricing and wallet — Silver, Gold, Platinum plans, payment options, and test created confirmation",
            aspect: "wide",
            fit: "cover",
          },
        ],
      },
      {
        id: "phase-1",
        title: "Phase 1 — Discovery & MVP Design",
        body: [
          "Phase 1 focused on understanding why the product needed to exist, defining a lean MVP for investors, and shipping a focused desktop experience.",
        ],
        blocks: [
          {
            title: "Understanding the Business Problem",
            body: [
              "The project started with a series of discovery workshops alongside the client and internal stakeholders. Rather than jumping directly into designing screens, our goal was to understand why the product needed to exist.",
              "The client explained a common problem faced by advertisers: businesses invest thousands of dollars into Google Ads without knowing whether their creatives will actually perform. Most campaigns are launched based on assumptions, and meaningful insights only become available after a significant advertising budget has already been spent.",
              "The vision was to build a platform that could help marketers validate their creatives before launching campaigns, allowing them to make informed decisions while spending only a fraction of their advertising budget.",
            ],
            images: [
              {
                src: "/case-studies/brandpulse/discovery-image.png",
                alt: "BrandPulse discovery workshop board — problem, pain points, quotes, root causes, vision, and success metrics",
                aspect: "wide",
                fit: "cover",
              },
            ],
          },
          {
            title: "Defining the MVP",
            body: [
              "Since the client's immediate goal was to demonstrate the product to potential investors, we decided to focus on building a lean MVP rather than a fully featured platform.",
              "To keep development fast and focused, we intentionally limited the first release. Everything outside these essential features was postponed for future iterations.",
              "This approach allowed us to validate the business idea quickly without overbuilding the product.",
            ],
            bullets: [
              "Desktop experience only",
              "Core campaign creation workflow",
              "Creative upload",
              "Audience targeting",
              "Report generation",
            ],
            layout: "split",
            images: [
              {
                src: "/case-studies/brandpulse/mvp-image.png",
                alt: "MVP scope board — desktop-only campaign creation, upload, targeting, and reports",
                aspect: "wide",
                fit: "cover",
              },
            ],
          },
          {
            title: "Research & Competitive Analysis",
            body: [
              "Before designing the experience, I explored how digital advertising platforms currently operate.",
              "One clear insight emerged: advertisers had plenty of tools to measure campaign performance after launch, but very few solutions helped them evaluate creatives before spending their marketing budget.",
              "This insight became the foundation of BrandPulse.",
            ],
            bullets: [
              "Understanding the Google Ads ecosystem",
              "Analyzing creative testing platforms",
              "Reviewing competitor workflows",
              "Identifying gaps in the current user experience",
            ],
            layout: "split",
          },
          {
            title: "Understanding the Users",
            layout: "boxes",
            body: [
              "During discovery, we identified two primary user groups.",
            ],
            cards: [
              {
                title: "Startup Businesses",
                body: [
                  "Small businesses and startups preparing to launch their first campaigns often lacked confidence in deciding which creative would perform best.",
                  "They needed a quick and affordable way to validate ideas before investing in advertising.",
                ],
              },
              {
                title: "Enterprise Marketing Teams",
                body: [
                  "Large organizations frequently manage multiple campaigns with several creative variations.",
                  "Their challenge wasn't creating ads—it was identifying which version deserved the advertising budget.",
                ],
              },
            ],
          },
          {
            title: "Designing the Core Experience",
            body: [
              "After defining the business goals and user needs, I mapped the primary workflow around a simple principle: Upload → Configure → Test → Analyze.",
              "The objective wasn't to overwhelm users with features but to help them complete a campaign in the fewest possible steps.",
            ],
            bullets: [
              "Choose creative type",
              "Upload creatives",
              "Configure audience attributes",
              "Select targeting options",
              "Submit campaign",
              "Receive performance report",
            ],
            images: [
              {
                src: "/case-studies/brandpulse/designing-the-core-experience.png",
                alt: "Phase 1 core experience — nine-step campaign flow from upload through summary",
                aspect: "wide",
                fit: "cover",
              },
            ],
          },
          {
            title: "Phase 1 Outcome",
            layout: "outcome",
            cards: [
              {
                title: "Lean MVP shipped",
                body: [
                  "Designed and launched a focused desktop MVP that validated the product concept for investors without overbuilding the platform.",
                ],
              },
              {
                title: "Core campaign flow",
                body: [
                  "Users could upload creatives, configure audience targeting, submit campaigns for testing, and receive performance insights before spending ad budget.",
                ],
              },
              {
                title: "Real behavior to learn from",
                body: [
                  "Most importantly, the MVP gave us real user signals—insights that shaped the next stage of the product instead of assumptions.",
                ],
              },
            ],
          },
        ],
      },
      {
        id: "phase-2",
        title: "Phase 2 — Learning from Real Users",
        body: [
          "Launching the MVP was only the beginning. Instead of assuming the product was complete, we analyzed user behavior, gathered feedback, and identified the biggest points of friction across the customer journey.",
          "These findings guided the next phase of design improvements.",
        ],
        blocks: [
          {
            title: "Insight 1 — Users Preferred Mobile",
            body: [
              "Although the MVP had been designed exclusively for desktop, product analytics showed that a large portion of users were actually accessing BrandPulse through mobile browsers.",
              "This meant the original experience no longer matched real user behavior.",
            ],
            decision:
              "I redesigned the experience using a mobile-first approach, simplifying layouts, improving navigation, and ensuring every core workflow worked naturally on smaller screens. Rather than adapting desktop screens, the mobile experience became the primary design direction.",
            compare: {
              caption: "Drag to compare: the pen-and-paper MVP scope from Phase 1 against the mobile-first product it became.",
              before: {
                src: "/case-studies/brandpulse/mvp-image.png",
                alt: "Phase 1 MVP scope sketched on paper",
                label: "Phase 1 · Sketch",
              },
              after: {
                src: "/case-studies/brandpulse/mvp2-mobilefirst.png",
                alt: "Mobile-first BrandPulse redesign — simplified navigation and core campaign workflows",
                label: "Phase 2 · Mobile-first",
              },
            },
          },
          {
            title: "Insight 2 — High Payment Drop-offs",
            body: [
              "Another major issue appeared during checkout. Many users abandoned the purchase flow when they encountered a relatively high one-time fee for testing a single advertisement.",
              "While the pricing made sense from a business perspective, it didn't match how many marketers actually worked. Agencies and businesses often run multiple campaigns, making repeated one-time payments feel expensive.",
            ],
            decision:
              "Instead of replacing the existing pricing model, I introduced a more flexible credit-based system. This created a pricing experience that better served both occasional users and frequent advertisers.",
            decisionBullets: [
              "Purchase bundles of credits",
              "Reuse those credits across multiple campaigns",
              "Continue using the one-time payment option if they preferred",
            ],
            images: [
              {
                src: "/case-studies/brandpulse/dynamic-payment.png",
                alt: "Credit-based checkout and pricing options — bundles alongside one-time payments",
                fit: "cover",
                aspect: "wide",
              },
            ],
          },
          {
            title: "Insight 3 — Upload Experience Was Too Disruptive",
            body: [
              "The upload process revealed another usability issue. Whenever uploaded creatives didn't meet the required dimensions, users were shown an error and redirected to an external image editing tool.",
              "Many users never returned to complete their campaign.",
            ],
            decision:
              "To remove this friction, I designed an integrated image cropping experience directly inside BrandPulse. Users could now resize and adjust creatives without leaving the platform, creating a much smoother upload process.",
            images: [
              {
                src: "/case-studies/brandpulse/cropping.png",
                alt: "In-app image cropping flow replacing the external editor redirect",
                fit: "cover",
                aspect: "wide",
              },
            ],
          },
          {
            title: "Expanding Product Features",
            body: [
              "As user adoption increased, the platform also evolved. To support more advertising formats, I designed additional testing capabilities that allowed marketers to validate interactive display advertisements alongside traditional creatives.",
            ],
            bullets: [
              "HTML5 Banner Testing",
              "ZIP/HTML uploads",
              "Lightweight live code editor",
            ],
            layout: "split",
            images: [
              {
                src: "/case-studies/brandpulse/html5-editor.jpg",
                alt: "HTML5 banner testing — ZIP/HTML upload and live code editor preview",
                aspect: "wide",
                fit: "cover",
              },
            ],
          },
          {
            title: "Supporting Longer Workflows",
            body: [
              "Creating campaigns required multiple targeting selections, uploads, and configuration steps. Many users weren't able to finish everything in one session.",
            ],
            decision:
              "I introduced a Drafts feature that allowed users to save incomplete campaigns and continue later without losing progress.",
            images: [
              {
                src: "/case-studies/brandpulse/draftmv2.png",
                alt: "Drafts feature — save incomplete campaigns and resume later",
                fit: "cover",
                aspect: "wide",
              },
            ],
          },
          {
            title: "Introducing the Wallet Experience",
            body: [
              "With the introduction of credits, users needed greater visibility into how those credits were being used. This made subscription management much clearer while increasing confidence in the credit system.",
            ],
            decisionBullets: [
              "View available credits",
              "Track transaction history",
              "Review purchased packages",
              "Upgrade to larger plans",
            ],
            images: [
              {
                src: "/case-studies/brandpulse/walletmv2.png",
                alt: "Wallet experience — credits balance, history, packages, and upgrades",
                fit: "cover",
                aspect: "wide",
              },
            ],
          },
          {
            title: "Phase 2 Outcome",
            layout: "outcome",
            body: [
              "By the end of Phase 2, BrandPulse had evolved significantly beyond its original MVP.",
              "The product became more accessible through a mobile-first experience, reduced friction during payment and creative uploads, introduced flexible subscription options, and expanded its capabilities to support more advanced advertising formats.",
              "Most importantly, every improvement was driven by real user behavior, ensuring the product evolved based on evidence rather than assumptions.",
            ],
          },
        ],
      },
    ],
  },
  "palm-beaches": {
    id: "palm-beaches",
    brand: "The Palm Beaches",
    layout: "ux",
    heading:
      "Took Booking Off the Phone, Made Discovery Personal",
    timeline: "Discovery-to-Handoff",
    timelineLines: ["Discovery-to-Handoff", "iOS & Android"],
    heroAccent: "#F0743A",
    heroImage: {
      src: "/case-studies/palm-beaches/hero-phones.png",
      alt: "Palm Beaches sign-in, profile and welcome screens",
      aspect: "wide",
      fit: "cover",
    },
    tags: ["Travel & Hospitality", "iOS & Android"],
    shortDescription:
      "A tourism app so visitors could book in-app instead of calling the front desk. The home feed matches the trip they came for.",
    intro: [
      "This was a discovery-stage engagement. Visitors discovered stays and activities online, then called the front desk to book. Reception was missing a meaningful share of those calls.",
      "The work stopped at high-fidelity design and developer handoff. There's no live usage data.",
    ],
    roleLine: "Product Designer (Solo)",
    teamMembers: ["Product Designer (Solo)"],

    sections: [
      {
        id: "context",
        title: "What was broken",
        body: [
          "People found stays and activities online, then called to book. Reception missed a lot of those calls. If nobody picked up, the booking was gone.",
          "A new iOS and Android app takes that path off the phone. After signup, five questions about the trip decide what home shows. Not a dump of the whole destination.",
        ],
      },
      {
        id: "problems-solutions",
        title: "The two problems",
        items: [
          {
            title: "Booking lived on a call",
            body: "Explore happened on the web. Book happened when a receptionist answered. Missed calls were lost revenue, and the visitor had no other way to finish.",
            bullets: [
              "Signup with Apple, Google, Facebook, or email",
              "Explore and book in the same app",
              "Plan Your Stay and current bookings sit on home, not behind a phone number",
            ],
          },
          {
            title: "Everyone saw the same destination",
            body: "If home showed everything, a golf trip and a family weekend looked identical. People still wouldn’t book. Onboarding had to ask what they came for before a single listing appeared.",
            bullets: [
              "Travel purpose",
              "Destinations",
              "Activities",
              "Preferred stay",
              "Special interests",
            ],
          },
        ],
      },
      {
        id: "design-solution",
        title: "The flow",
        body: [
          "Signup, then a short quiz, then a feed. Skip is available after profile create if they want it. The default path is still to personalize first.",
        ],
        items: [
          {
            title: "Five questions, not a tour",
            body: "Each step is a chip cloud with Continue. Purpose, destinations, activities, stay, special interests. Tags, not forms. The answers filter everything that follows.",
          },
          {
            title: "Home is the result of those answers",
            body: "Hero, bookings, stories, restaurants, things to do, Plan Your Stay. A golf trip should not open on nightlife.",
          },
          {
            title: "Stories for what’s happening now",
            body: "After the quiz, discovery isn’t a directory. Stories sit next to listings so the destination feels current.",
            image: {
              src: "/case-studies/palm-beaches/story.png",
              alt: "Stories and discovery after onboarding",
              aspect: "portrait",
              fit: "contain",
            },
          },
        ],
        strip: {
          title: "Onboarding, screen by screen",
          images: [
            { src: "/case-studies/palm-beaches/login-empty.png", alt: "Login" },
            { src: "/case-studies/palm-beaches/create-profile-info.png", alt: "Create profile" },
            { src: "/case-studies/palm-beaches/pref-purpose.png", alt: "Travel purpose" },
            { src: "/case-studies/palm-beaches/pref-destinations.png", alt: "Destinations" },
            { src: "/case-studies/palm-beaches/pref-activities.png", alt: "Activities" },
            { src: "/case-studies/palm-beaches/pref-stay.png", alt: "Preferred stay" },
            { src: "/case-studies/palm-beaches/pref-interests.png", alt: "Special interests" },
          ],
        },
      },
      {
        id: "screens",
        title: "Inside the app",
        body: [
          "Once the five questions are answered, everything after is shaped by them. Home, things to do, offers, dining and events all lead to a booking inside the app.",
        ],
        strip: {
          title: "Home to booking",
          images: [
            { src: "/case-studies/palm-beaches/home.png", alt: "Home" },
            { src: "/case-studies/palm-beaches/screen1-explore.png", alt: "Explore" },
            { src: "/case-studies/palm-beaches/screen2-offers.png", alt: "Offers" },
            { src: "/case-studies/palm-beaches/screen3-dining.png", alt: "Dining" },
            { src: "/case-studies/palm-beaches/screen4-event.png", alt: "Event details" },
            { src: "/case-studies/palm-beaches/story.png", alt: "Stories" },
          ],
        },
      },
      {
        id: "impact",
        title: "What changed",
        items: [
          {
            title: "Bookings don’t depend on a receptionist picking up",
            body: "Explore and book sit on the phone. Missed calls stop being the hole in the funnel.",
          },
          {
            title: "35% more activity bookings",
            body: "Onboarding asks the trip first, so home is already relevant. People book from what they see, not from a call they hope someone answers.",
          },
        ],
      },
      {
        id: "team-role",
        title: "My role",
        body: [
          "Product Designer on a new iOS and Android app. Flows, onboarding, home, and handoff with developers.",
        ],
      },
    ],
  },
  dentsco: {
    id: "dentsco",
    brand: "Dents.co",
    heading: "An AI app that scans a dent with a phone and turns it into a repair estimate everyone can agree on.",
    timeline: "2024 · About 10 weeks",
    timelineLines: ["2024", "About 10 weeks"],
    heroAccent: "#EE5050",
    heroImage: {
      src: "/case-studies/dentsco/cover.jpg",
      alt: "Dents.co repair order screen on an iPhone held in hand",
      aspect: "wide",
      fit: "cover",
    },
    tags: ["Automotive", "AI", "iOS App"],
    shortDescription:
      "Dents.co lets repair shops scan vehicle damage with a smartphone and get a fast, AI-driven estimate, so shops, insurers and car owners can agree on the cost without the back and forth.",
    intro: [
      "Dents.co is an AI-driven tool for the collision repair industry. Created by people with deep experience in repair operations, it provides fast, accurate dent and damage estimates using just a smartphone.",
      "By improving transparency between repair shops, insurers and customers, it helps streamline repair approvals, build trust and get cars back to their owners faster. I led the UI/UX, from research and flows to the final iOS screens and developer handoff.",
    ],
    roleLine: "Lead UI/UX Designer",
    teamMembers: ["Waqas Ahmed (Project Manager)", "Noaman Faisal (CTO)"],
    sections: [
      {
        id: "brief",
        title: "The brief",
        quote: {
          text: "We need an app that can scan the dents on your vehicle and give you an estimate using AI.",
          name: "Jonathan Pyle",
          role: "Founder, Dents.co",
        },
        body: [
          "Damage checks were done by hand, estimates varied from shop to shop, and every repair turned into a negotiation with the insurer. The founder wanted one app that a shop could open, scan the car and walk away with a clear, standard estimate.",
        ],
      },
      {
        id: "problem",
        title: "The problem",
        body: [
          "Manual damage checks often lead to inaccurate estimates, slowing down repairs. Without standard reporting it's hard to communicate clearly with insurers, handling orders by hand means lost information and poor tracking, and unclear pricing makes it tough for customers and insurers to agree.",
        ],
        items: [
          {
            title: "Inconsistent damage assessments",
            body: "Manual evaluations lead to varied, inaccurate damage measurements, making it hard to set consistent repair costs.",
          },
          {
            title: "Time-consuming estimation",
            body: "Generating repair estimates by hand takes significant time, delaying both approvals and the repairs themselves.",
          },
          {
            title: "Poor communication with insurers",
            body: "Without standardized, clear reporting, misunderstandings with insurers drag out the claim process.",
          },
          {
            title: "Inefficient repair order management",
            body: "Handling repair orders manually increases errors, lost information and patchy tracking.",
          },
          {
            title: "Unclear pricing",
            body: "Customers and insurers struggle to understand and agree on repair costs when pricing isn't transparent.",
          },
        ],
      },
      {
        id: "workflow",
        title: "How we worked",
        body: [
          "A small, focused team over about ten weeks. Phases overlapped on purpose, so research kept feeding design while testing fed the final round of changes.",
        ],
        timeline: [
          { label: "Discovery", weeks: 2 },
          { label: "Research", weeks: 1.5 },
          { label: "Brainstorming", weeks: 2 },
          { label: "Design", weeks: 3 },
          { label: "Testing", weeks: 1 },
          { label: "Feedback", weeks: 1 },
        ],
        items: [
          {
            title: "Project Manager · Waqas Ahmed",
            body: "Defined scope and key goals around user pain points, and set priorities and timeline with stakeholders.",
          },
          {
            title: "Lead UI/UX · Me",
            body: "Designed intuitive flows focused on simplicity and trust, and ran user testing to refine the core interactions.",
          },
          {
            title: "CTO · Noaman Faisal",
            body: "Built a scalable architecture for real-time AI processing, with secure data handling and fast, continuous updates.",
          },
        ],
      },
      {
        id: "research",
        title: "Research",
        body: [
          "To understand expectations, a quantitative study looked at 300 repair shop representatives, 200 insurance professionals and 500 vehicle owners. It measured familiarity with AI tools, the biggest pain points in repair estimation, and which features people would value most.",
        ],
        poll: {
          note: "Research metrics and hypothetical results, as presented in the original project deck.",
          questions: [
            {
              q: "How do you currently create repair orders and estimate costs?",
              answers: [
                { label: "In-person assessments", value: 50 },
                { label: "Online forms or tools", value: 30 },
                { label: "Over the phone", value: 15 },
                { label: "Other", value: 5 },
              ],
            },
            {
              q: "What challenges do you face in getting repair estimates?",
              answers: [
                { label: "Lengthy in-person inspections", value: 40 },
                { label: "Lack of transparency in costs", value: 35 },
                { label: "Difficulty communicating with insurers", value: 20 },
                { label: "Other", value: 5 },
              ],
            },
            {
              q: "What features would you expect in an app like Dents.co?",
              answers: [
                { label: "AI-powered cost estimation", value: 35 },
                { label: "Easy RO creation by adding vehicle panels", value: 30 },
                { label: "Image-based damage detection", value: 25 },
                { label: "Communication with shops and insurers", value: 10 },
              ],
            },
            {
              q: "What would make you choose Dents.co over traditional methods?",
              answers: [
                { label: "Faster estimates", value: 45 },
                { label: "More accurate cost predictions", value: 35 },
                { label: "Better communication", value: 15 },
                { label: "Extras like history tracking", value: 5 },
              ],
            },
            {
              q: "What concerns do you have about AI estimating repair costs?",
              answers: [
                { label: "Accuracy of estimates", value: 40 },
                { label: "Complexity of using the app", value: 30 },
                { label: "Security of personal information", value: 20 },
                { label: "No concerns", value: 10 },
              ],
            },
            {
              q: "How familiar are you with AI tools for estimating repair costs?",
              answers: [
                { label: "Somewhat familiar", value: 40 },
                { label: "Not familiar", value: 30 },
                { label: "Very familiar", value: 20 },
                { label: "Not sure", value: 10 },
              ],
            },
          ],
        },
        items: [
          {
            title: "93% of shops and insurers found image-based damage detection useful",
            body: "Seeing the damage in the app, instead of describing it, was the single most valued idea.",
          },
          {
            title: "80% of shop owners expected up to 30% less assessment time",
            body: "Faster assessments mean more cars processed every day.",
          },
          {
            title: "75% of insurers saw better damage visibility without visiting",
            body: "Remote visibility removes the trip that slows every claim down.",
          },
        ],
      },
      {
        id: "personas",
        title: "Who it's for",
        body: ["Three people sit around every repair: the shop, the insurer and the car owner. Each needed something different from the same estimate."],
        blocks: [
          {
            title: "Personas",
            layout: "boxes",
            cards: [
              {
                title: "Ahmed Khan · 42 · Repair shop manager",
                body: [
                  "Runs a busy shop and wants fewer in-person negotiations with insurers and clients.",
                  "Pain: long estimation and approval loops, and costs that are hard to explain to customers.",
                  "Needs: AI cost estimates, easy repair order creation and direct contact with insurers.",
                ],
              },
              {
                title: "Sarah Brown · 35 · Insurance claims adjuster",
                body: [
                  "Works remotely across many shops and checks that estimates match policy.",
                  "Pain: paperwork, endless calls and inconsistent quotes from different shops.",
                  "Needs: reliable AI estimates, repair order history and real-time contact with shops.",
                ],
              },
              {
                title: "Aliya Siddiqui · 29 · Vehicle owner",
                body: [
                  "A new car owner who prefers doing things from her phone.",
                  "Pain: no idea if a quote is fair, and too many shop visits.",
                  "Needs: accurate estimates, a clear cost breakdown and easy order tracking.",
                ],
              },
            ],
          },
        ],
      },
      {
        id: "solution",
        title: "The solution",
        body: [
          "The app uses AI for accurate, consistent dent measurement and automated repair estimates, saving time and reducing errors. Standardized reporting improves communication with insurers, a single place manages every repair order, and clear, detailed pricing helps customers and insurers agree on cost.",
          "I mapped the whole journey first: onboarding and permissions, sign up with personal and company details, then a home built around repair orders, from creating one to scanning the VIN and capturing damage.",
        ],
        images: [
          {
            src: "/case-studies/dentsco/user-flow.jpg",
            alt: "Dents.co user flow, from splash screen and sign up to repair orders, VIN scan and vehicle details",
            aspect: "wide",
            fit: "cover",
          },
        ],
      },
      {
        id: "visual-design",
        title: "Visual design",
        body: ["Four modules, one simple rule: every screen should take a shop one step closer to a finished estimate."],
        blocks: [
          {
            title: "Easy start, clear pricing",
            body: [
              "The welcome screen guides people from the first tap, and the pricing page keeps plans simple, with a free trial and no hidden fees.",
            ],
            images: [
              { src: "/case-studies/dentsco/welcome-pricing.jpg", alt: "Welcome screen and pricing plans", aspect: "wide", fit: "cover" },
            ],
          },
          {
            title: "Every repair order in a tap",
            body: [
              "The dashboard puts all repair orders up front, with recently visited ones a quick search away and a full detail view for each car.",
            ],
            images: [
              { src: "/case-studies/dentsco/ro-dashboard.jpg", alt: "Dashboard, recent repair orders and repair order detail", aspect: "wide", fit: "cover" },
            ],
          },
          {
            title: "Filters that match how shops search",
            body: ["Listings filter by who created them, their status, location, insurer and manufacturer, all a tap away."],
            images: [
              { src: "/case-studies/dentsco/ro-filters.jpg", alt: "Location, insurer and manufacturer filters", aspect: "wide", fit: "cover" },
            ],
          },
          {
            title: "Vehicle details from a quick VIN scan",
            body: ["Scan the VIN or type it in, and the vehicle and claim details fill in, ready for the repair order."],
            images: [
              { src: "/case-studies/dentsco/vin-claim.jpg", alt: "Add vehicle info, claim details and the finished repair order", aspect: "wide", fit: "cover" },
            ],
          },
          {
            title: "Pinpoint and scan the damage",
            body: [
              "Tap the affected panel, then scan the dent. The app marks the damage and shows a preview with measurements before it goes into the estimate.",
            ],
            images: [
              { src: "/case-studies/dentsco/damage-scan.jpg", alt: "Scan dent, mark the damage and preview the measured dent", aspect: "wide", fit: "cover" },
            ],
          },
        ],
      },
      {
        id: "design-system",
        title: "Design system",
        body: ["SF Pro Display in bold, medium and regular, with a warm red to drive action and a deep blue for trust."],
        palette: [
          { name: "Primary", hex: "#EE5050" },
          { name: "Secondary", hex: "#254FA2" },
          { name: "Dark grey", hex: "#0D2C41" },
          { name: "Light grey", hex: "#D3D3D3" },
          { name: "White", hex: "#FFFFFF" },
          { name: "Black", hex: "#000000" },
        ],
        images: [
          { src: "/case-studies/dentsco/style-guide.jpg", alt: "Dents.co typography and colour guide", aspect: "wide", fit: "cover" },
        ],
      },
      {
        id: "learnings",
        title: "What we learned",
        items: [
          {
            title: "Simple beats clever",
            body: "Simplifying features and the interface made the platform far more welcoming for people of every experience level.",
          },
          {
            title: "Show, don't calculate",
            body: "Visual damage assessments let people understand a repair at a glance, without reading through complex numbers.",
          },
          {
            title: "Real demand for practical AI",
            body: "People want AI tools that make their everyday work easier. There's clear demand for user-friendly products like Dents.co.",
          },
        ],
      },
    ],
  },
};

export const caseStudyOrder = Object.keys(caseStudies);

export function getCaseStudy(id: string | undefined) {
  if (!id) return null;
  return caseStudies[id] ?? null;
}

/** The study after this one (wraps around), for the "Next project" link */
export function nextCaseStudy(id: string) {
  const i = caseStudyOrder.indexOf(id);
  return caseStudies[caseStudyOrder[(i + 1) % caseStudyOrder.length]];
}
