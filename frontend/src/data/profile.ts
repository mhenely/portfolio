// ============================================================================
//  All site content lives here. Change a value, save, and the site updates.
// ============================================================================

import type {
  Profile,
  Project,
  SkillGroup,
  CaseStudy,
  ResumeData,
  TraceRow,
} from "../types";

export const profile: Profile = {
  name: "Matt Henely",
  credentials: ["JD", "D.C. Bar", "AIGP", "Software engineer"],
  intro:
    "I assess AI tools, write the policies that govern them, and build software myself. " +
    "That means I can read the regulation and the code it applies to.",
  about: [
    "I trained as a lawyer at Washington University in St. Louis and as a software " +
      "engineer at Codesmith. I have worked in litigation, advised companies on " +
      "executive and financial liability risk, and shipped full-stack products on my own.",
    "AI governance uses all of it. Reviewing an AI tool means reading the vendor’s terms, " +
      "finding out where the data goes, and testing whether the output can be trusted. " +
      "I can do each of those directly.",
  ],
  location: "Portland, Oregon",
  // Leave any field '' to hide that link.
  email: "henely.matt@gmail.com",
  github: "https://github.com/mhenely",
  linkedin: "https://linkedin.com/in/matt-henely",
  // To show a download button, put a PDF in /public and set this to "/resume.pdf".
  resumeUrl: "",
};

// --- From requirement to check (home page) --------------------------------
export const trace: TraceRow[] = [
  {
    project: "PaidRight",
    requirement:
      "Oregon and Washington lien statutes set deadlines that contractors can’t afford to miss.",
    work: "A rules engine that turns each state’s statute into deadlines a contractor can track.",
    check: "Tested against 6,480 scenarios.",
  },
  {
    project: "BitBuilder",
    requirement: "One customer’s private material must never reach another.",
    work: "Every request is limited to a single workspace, through one shared access check.",
    check: "Automated tests that try to read another customer’s data.",
  },
  {
    project: "BitBuilder AI risk assessment",
    requirement:
      "The NIST AI Risk Management Framework calls for AI risks to be mapped, measured and managed.",
    work: "A written assessment of the app’s AI transcription, with rated risks and conditions for continued use.",
    check: "An accuracy and bias test plan is written. Testing comes next.",
  },
];

// --- Skills ---------------------------------------------------------------
export const skills: SkillGroup[] = [
  {
    category: "AI governance",
    items: [
      "NIST AI RMF",
      "ISO/IEC 42001",
      "EU AI Act",
      "AI risk assessment",
      "AI use policies",
      "Vendor due diligence",
    ],
  },
  {
    category: "Generative AI",
    items: [
      "Claude",
      "Claude Code",
      "ChatGPT",
      "Gemini",
      "Copilot",
      "OpenAI API",
      "Prompting and output testing",
    ],
  },
  {
    category: "Engineering",
    items: [
      "TypeScript",
      "JavaScript",
      "React",
      "Next.js",
      "Node.js",
      "PostgreSQL",
      "Prisma",
      "AWS",
      "Kubernetes",
    ],
  },
  {
    category: "Data and productivity",
    items: ["SQL", "Python", "Excel", "SharePoint", "Power BI", "Tableau"],
  },
];

// --- Work -----------------------------------------------------------------
// `slug` ties an entry to its case-study page at /projects/<slug>.
export const projects: Project[] = [
  {
    slug: "bitbuilder-ai-risk-assessment",
    title: "BitBuilder AI risk assessment",
    kind: "governance",
    description:
      "An assessment of the AI transcription in an app I built: where recordings go, what " +
      "the vendors may do with them, and what happens when the AI gets it wrong.",
    tech: ["NIST AI RMF", "ISO/IEC 42001", "Vendor review", "Bias test plan"],
    demo: "",
    repo: "",
    hasCaseStudy: true,
  },
  {
    slug: "law-firm-ai-governance",
    title: "AI governance for small and midsize law firms",
    kind: "governance",
    description:
      "A service I’m launching to review proposed AI tools, vet vendors and draft AI use " +
      "policies that protect client confidentiality. Its framework is aligned with the NIST " +
      "AI RMF and ISO/IEC 42001. This is a consulting service and does not include legal " +
      "advice or representation.",
    tech: ["AI use policies", "Tool intake", "Vendor vetting"],
    demo: "",
    repo: "",
    hasCaseStudy: false,
  },
  {
    slug: "paidright",
    title: "PaidRight",
    kind: "governance",
    description:
      "A contractor compliance app, in development with a collaborator, that tracks licenses " +
      "and lien deadlines by jurisdiction. Its rules engine is built from Oregon and " +
      "Washington lien statutes.",
    tech: ["Statutes as code", "Scenario testing"],
    demo: "",
    repo: "",
    hasCaseStudy: false,
  },
  {
    slug: "bitbuilder",
    title: "BitBuilder",
    kind: "software",
    description:
      "A writing and performance app for stand-up comedians. Map ideas, write jokes, build " +
      "timed sets, then record a show and see what got laughs.",
    tech: ["React", "TypeScript", "D3", "Express", "PostgreSQL", "Capacitor"],
    demo: "https://www.bitbuilderapp.com",
    repo: "",
    hasCaseStudy: true,
    images: [
      {
        src: "/work/bitbuilder-map.jpg",
        alt: "BitBuilder’s idea map, with joke topics branching out from “Airports”",
      },
      {
        src: "/work/bitbuilder-laughs.jpg",
        alt: "BitBuilder’s laugh chart for a recorded set",
      },
      {
        src: "/work/bitbuilder-stage.jpg",
        alt: "BitBuilder’s stage view, showing one joke and a running timer",
      },
    ],
  },
  {
    slug: "pick-yum",
    title: "Pick-Yum",
    kind: "software",
    description:
      "Settles where to eat with a coin flip, a roulette spin or a live group vote. Votes " +
      "update for everyone in real time.",
    tech: ["React", "TypeScript", "Express", "Prisma", "PostgreSQL", "Redis"],
    demo: "https://www.pick-yum.com",
    repo: "",
    hasCaseStudy: true,
    images: [
      {
        src: "/work/pick-yum.jpg",
        alt: "Pick-Yum’s home page with a coin flip between two restaurants",
      },
    ],
  },
  {
    slug: "me-store",
    title: "The “Me” Store",
    kind: "software",
    description: "A small storefront where the products are my interests.",
    tech: ["React", "Vite"],
    demo: "https://mhenely.netlify.app",
    repo: "https://github.com/mhenely/onlineStore",
    hasCaseStudy: false,
  },
];

// --- Resume (/resume) -----------------------------------------------------
export const resume: ResumeData = {
  summary:
    "Attorney with a software engineering background and hands-on experience in AI risk " +
    "assessment, AI use policies and testing legal logic in software.",
  experience: [
    {
      title: "Founder & Principal",
      org: "Independent AI Governance & Legal Technology Practice",
      period: "Dec 2025 – Present",
      points: [
        "Launching an AI governance service for small and midsize law firms, built around reviewing proposed AI tools, vetting vendors and drafting AI use policies that protect client confidentiality.",
        "Aligned the service’s risk-assessment and policy framework with the NIST AI Risk Management Framework and ISO/IEC 42001, translating both into practical controls for human oversight, accuracy and confidentiality.",
        "Co-building PaidRight, a contractor compliance app that tracks licenses and lien deadlines by jurisdiction; turned Oregon and Washington lien statutes into a rules engine tested against 6,480 scenarios.",
        "Provided software, data analytics and product consulting, including scoping a workforce analytics app.",
      ],
    },
    {
      title: "Associate Attorney",
      org: "Wallace, Mann, Capener, Bishop & Debney, P.C.",
      period: "Aug – Sep 2025",
      points: [
        "Summarized healthcare claims after document review; drafted pleadings, discovery and expert letters.",
      ],
    },
    {
      title: "Software Engineer",
      org: "Independent Projects and OSLabs",
      period: "Dec 2022 – Dec 2025",
      points: [
        "Built an AI-powered interface on the OpenAI API that lets users query documents and web content.",
        "Built full-stack applications integrating third-party data, database architecture and interactive decision tools.",
        "At OSLabs, built a cross-platform app for monitoring and deploying cloud workloads on AWS and Kubernetes.",
      ],
    },
    {
      title: "Associate FINEX Broker",
      org: "Willis Towers Watson",
      period: "Nov 2021 – Sep 2022",
      points: [
        "Advised corporate clients on executive and financial liability risk alongside legal and underwriting teams.",
      ],
    },
    {
      title: "Judicial Extern and Intern",
      org: "U.S. District Court, W.D. Mo.; St. Louis County Circuit Court",
      period: "May – Dec 2019",
      points: [
        "Drafted bench memoranda for state and federal judges; observed civil mediations in federal court.",
      ],
    },
  ],
  earlier: [
    {
      title: "Graduate Assistant",
      org: "Florida State University Women’s Soccer",
      period: "Aug 2015 – Dec 2017",
      points: [
        "Handled compliance work for a Division I program, including practice-hour limits and recruiting rules.",
        "Supported training and player development, and worked with coaches, medical staff and the Director of Operations on logistics and travel.",
      ],
    },
    {
      title: "Undergraduate Assistant",
      org: "Florida State University Women’s Soccer",
      period: "Aug 2013 – Aug 2015",
      points: [
        "Assisted the team through two seasons, including its 2014 NCAA National Championship, before moving into the graduate role.",
      ],
    },
    {
      title: "President & Coach",
      org: "Florida State University Men’s Club Soccer",
      period: "Jan 2014 – Jan 2015",
      points: [
        "Led an investigation into the club’s finances that resulted in a change of leadership.",
        "Took the club from probation to the university’s highest standing for student clubs, and tripled its revenue.",
        "Coached the team to a top-16 national finish.",
      ],
    },
  ],
  education: [
    {
      title: "JD",
      org: "Washington University in St. Louis",
      note: "Certificate in Business & Corporate Law; Associate Editor, Journal of Law & Policy; 90% merit scholarship",
    },
    { title: "Software Engineering Immersive", org: "Codesmith" },
    {
      title: "MS, Sport Management; BS, Finance & Management",
      org: "Florida State University",
    },
  ],
  certifications: [
    "District of Columbia Bar (active)",
    "Oregon State Bar (inactive)",
    "IAPP Artificial Intelligence Governance Professional (AIGP)",
    "IAPP Certified Information Privacy Professional/US (CIPP/US): in progress, exam expected January 2027",
  ],
};

// --- Case studies ---------------------------------------------------------
// Only projects with hasCaseStudy: true need an entry here (keyed by slug).
export const caseStudies: CaseStudy[] = [
  {
    slug: "bitbuilder-ai-risk-assessment",
    summary:
      "BitBuilder uses AI to transcribe recorded performances and match them to the written script. I assessed that feature the way I would assess a tool someone else wanted to adopt.",
    url: "",
    facts: [
      { label: "Role", value: "Assessor, and developer of the app" },
      {
        label: "Frameworks",
        value: "NIST AI RMF 1.0, mapped to ISO/IEC 42001 Annex A",
      },
      { label: "Status", value: "Draft complete; working through conditions" },
      { label: "Year", value: "2026" },
    ],
    sections: [
      {
        heading: "Why assess it",
        body: [
          "A recording of a live show can capture an audience as well as the performer. It leaves the app, passes through two outside AI vendors, and comes back as text that people may rely on. That raises questions about consent, data handling and accuracy, even in an app for comedians.",
        ],
      },
      {
        heading: "What I examined",
        body: [
          "I traced a recording from the moment it is made to the moment it is deleted, reading the code that sends it, the vendors’ published terms on storage and training, and the app’s own privacy policy. Then I checked whether the three agreed with one another.",
          "I also looked at how the feature fails, what users are told when it does, how accuracy can differ between speakers, and what the law says about recording conversations.",
        ],
      },
      {
        heading: "What it produced",
        body: [
          "The result is a written recommendation of the kind a review committee could act on: a risk register with ratings and evidence, conditions with deadlines, and a test plan for transcription accuracy and bias.",
          "I’m making the resulting changes to the app now. Specific findings stay private until the fixes are in and retested.",
        ],
      },
      {
        heading: "Limits",
        body: [
          "I built the app I was assessing, so this is a self-assessment and not an independent audit. AI tools helped with the code review and drafting. The accuracy and bias tests are designed but have not been run.",
        ],
      },
    ],
  },
  {
    slug: "bitbuilder",
    summary:
      "A workbench that takes a stand-up comic from a half-formed idea all the way to the stage — premises, jokes, timed sets, and a live performance mode.",
    url: "https://www.bitbuilderapp.com",
    facts: [
      {
        label: "Role",
        value: "Solo developer — design, frontend, backend, infra",
      },
      {
        label: "Stack",
        value: "React, TypeScript, D3, Express, PostgreSQL, Capacitor",
      },
      {
        label: "Status",
        value:
          "Live on web; preparing Apple App Store submission (iPhone & iPad)",
      },
      { label: "Year", value: "2026" },
    ],
    sections: [
      {
        heading: "The problem",
        body: [
          "Writing stand-up is a famously messy process. Most comedians scatter their " +
            "material across a notes app for fragments, a spreadsheet for setlists, voice " +
            "memos from open mics, and memory for what actually landed. Nothing connects an " +
            "early premise to the joke it became, or that joke to how it played on stage.",
          "BitBuilder is a single, purpose-built workspace for the whole pipeline — from the " +
            "first idea to the set you take to the mic.",
        ],
      },
      {
        heading: "What I built",
        body: [
          "BitBuilder is a four-stage funnel. Ideas is a quick-capture inbox for raw " +
            "material. The Premise Builder is an interactive, force-directed bubble chart " +
            "where comics map how ideas connect — each path from a root idea out to a leaf " +
            "becomes a “premise.” The Joke Builder turns those premises into written jokes " +
            "with tags, act-outs, and reusable “bits.” The Set Builder assembles jokes into " +
            "timed sets for a specific show.",
          "The payoff is Stage View: a full-screen performance mode with a swipeable card " +
            "deck, a per-joke stopwatch, optional audio recording with automatic " +
            "transcription, and a memorization mode that hides the text. It’s a full-stack " +
            "TypeScript app — React + Vite + D3 on the front end, Express + PostgreSQL on the " +
            "back — with email and OAuth sign-in, offline read support, a Pro tier with " +
            "in-app purchases, and a single codebase wrapped with Capacitor for iPhone and iPad.",
        ],
      },
      {
        heading: "Interesting challenges",
        body: [
          "The premise mapper is the heart of the app and the hardest part. It’s a D3 " +
            "force-directed simulation that has to stay legible while the user drags bubbles " +
            "around: new bubbles spawn into whatever direction has the most open space (the " +
            "algorithm samples angles around the parent and avoids crowding into neighboring " +
            "clusters), labels wrap and resize to fit inside variable-radius circles, and the " +
            "whole chart re-measures itself on resize so it doesn’t drift on iPad Safari.",
          "Two other problems were satisfying to solve. First, an offline-first read layer: " +
            "GET responses are cached per-user in IndexedDB, reads fall back to that cache " +
            "when the network drops, and the retry logic carefully distinguishes safe-to-retry " +
            "reads from mutations that must never double-write. Second, the data model behind " +
            "premises — jokes link to a path in a bubble chart by soft reference, so when a " +
            "comic edits and re-imports a chart, the server diffs the old and new paths, " +
            "relinks what still matches, and flags anything orphaned instead of silently " +
            "breaking the connection.",
        ],
      },
      {
        heading: "What’s next",
        body: [
          "BitBuilder is live on the web and in final testing ahead of an Apple App Store " +
            "submission for iPhone and iPad, with Google Play to follow. Near-term work is " +
            "polishing the mobile experience and the Pro analytics dashboard.",
        ],
      },
    ],
  },
  {
    slug: "pick-yum",
    summary:
      "A restaurant decision app that turns “I don’t know, where do you want to go?” into a coin flip, a roulette spin, or a live group vote.",
    url: "https://www.pick-yum.com",
    facts: [
      { label: "Role", value: "Solo developer — full-stack + infra" },
      {
        label: "Stack",
        value: "React, TypeScript, Redux, Express, Prisma, PostgreSQL, Redis",
      },
      {
        label: "Status",
        value: "Live on web; fixing known bugs ahead of wider release",
      },
      { label: "Year", value: "2024–present" },
    ],
    sections: [
      {
        heading: "The problem",
        body: [
          "“Where should we eat?” is a deceptively hard question — especially in a group, " +
            "where everyone defers and no one decides. Pick-Yum breaks the deadlock: it lets " +
            "you save the places you’d actually go, then hands the decision to something " +
            "neutral — a coin flip, a roulette wheel, or a live vote among friends.",
        ],
      },
      {
        heading: "What I built",
        body: [
          "Solo, end to end. Users search nearby restaurants through the Google Places API, " +
            "save them into custom lists, and resolve a pick with a coin flip or a spinning " +
            "roulette wheel. Groups get more: create a session, share a link, and everyone — " +
            "including guests with no account — votes in real time, with approval and " +
            "ranked-choice options and automatic tiebreakers. There’s also multi-day trip " +
            "planning with per-meal voting, a personal insights dashboard (favorite cuisines, " +
            "neglected spots, decision trends), and reviews.",
          "The stack is React + TypeScript + Redux Toolkit on the front end and Express + " +
            "Prisma + PostgreSQL on the back, with Redis powering the real-time pieces. Live " +
            "vote updates fan out across server instances over Redis pub/sub and stream to " +
            "clients via Server-Sent Events.",
        ],
      },
      {
        heading: "Interesting challenges",
        body: [
          "The most technically interesting piece is the live group-voting system. A host " +
            "opens a session and shares a link, and anyone — including guests with no " +
            "account — can join and vote in real time. Vote changes fan out across server " +
            "instances over Redis pub/sub and stream to each client over Server-Sent Events, " +
            "so the tally updates live for everyone at once. Voting supports both approval " +
            "and ranked-choice (instant-runoff), with automatic tiebreakers that fall back " +
            "to — fittingly — a coin flip or a roulette spin.",
          "The harder, less glamorous problem is cost. Pick-Yum depends on the Google Places " +
            "API, so I built request caching, deduplication, per-user usage tracking, and " +
            "rate limiting to keep spend measured and bounded rather than guessed. Even so, " +
            "the per-user economics of a Places-dependent product aren’t yet where they’d " +
            "need to be for a wide public launch — bringing them down is the current focus, " +
            "and the honest reason the app isn’t open to everyone yet.",
        ],
      },
      {
        heading: "What’s next",
        body: [
          "Pick-Yum is live, and I’m fixing the last known web and mobile bugs to make it " +
            "fully portfolio-ready. The larger goal is driving the Google Places cost-per-user " +
            "low enough to support a wider release; a possible iOS App Store submission would " +
            "follow.",
        ],
      },
    ],
  },
];
