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
  photo: "/matt-henely.jpg",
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
    about: "Compliance app for contractors",
    requirement:
      "Oregon and Washington lien statutes set deadlines that contractors can’t afford to miss.",
    work: "A rules engine that turns each state’s statute into deadlines a contractor can track.",
    check: "Tested against 6,480 scenarios.",
  },
  {
    project: "BitBuilder",
    about: "Writing app for comedians",
    requirement: "One customer’s private material must never reach another.",
    work: "Every request is limited to a single workspace, through one shared access check.",
    check: "Automated tests that try to read another customer’s data.",
  },
  {
    project: "BitBuilder AI risk assessment",
    about: "Governance review",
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
      "Settles where to eat with a coin flip, a roulette spin or a live group vote. Search " +
      "runs on an open restaurant dataset I host myself, after commercial data became too expensive.",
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
        "Supported training and player development during two ACC Championship seasons (2015 and 2016), and worked with coaches, medical staff and the Director of Operations on logistics and travel.",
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
    related: { slug: "bitbuilder", label: "See how BitBuilder was built" },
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
      "A writing and performance app for stand-up comedians, covering the whole path from a rough idea to a recorded set.",
    url: "https://www.bitbuilderapp.com",
    related: {
      slug: "bitbuilder-ai-risk-assessment",
      label: "Read the AI risk assessment",
    },
    facts: [
      {
        label: "Role",
        value: "Solo developer: design, frontend, backend, infrastructure",
      },
      {
        label: "Stack",
        value: "React, TypeScript, D3, Express, PostgreSQL, Capacitor",
      },
      {
        label: "AI",
        value: "AssemblyAI for transcription, Claude for script matching",
      },
      {
        label: "Status",
        value: "Live on the web; preparing for the App Store",
      },
      { label: "Year", value: "2026" },
    ],
    sections: [
      {
        heading: "The problem",
        body: [
          "Most comedians keep ideas in a notes app, setlists in a spreadsheet and recordings in voice memos. Nothing connects an early idea to the joke it became, or the joke to how it went on stage.",
        ],
      },
      {
        heading: "What I built",
        body: [
          "BitBuilder keeps all of it in one place. Comedians capture ideas, map how they connect, turn them into written jokes and arrange those jokes into timed sets.",
          "On stage, the app shows one joke at a time with a running timer and can record the show. Afterward, the comedian can see where the laughs landed and compare what they wrote with what they said.",
        ],
      },
      {
        heading: "Where AI fits",
        body: [
          "AssemblyAI turns a recording into text. Claude then works out which part of the transcript belongs to which joke, so the comedian can save the version they performed.",
          "I limited what the model is allowed to do. It sees the transcript as numbered lines and answers only with line numbers. The app cuts the words from its own copy, so the model can match the wrong lines but cannot invent a quote. A reply the app can’t use is reported as a failure, not as an empty result.",
          "Each user also has a monthly limit on transcription and matching, set aside before a request is sent, so a retry or a burst of requests can’t run up the bill.",
        ],
      },
      {
        heading: "Two hard problems",
        body: [
          "The idea map has to stay readable while someone drags bubbles around it. New bubbles appear in whichever direction has the most open space, labels wrap to fit their circles, and the map adjusts when the screen changes size.",
          "Jokes also stay linked to the ideas they came from. When a comedian rearranges a map, the server compares the old and new versions, reconnects what still matches and flags anything left without a home.",
        ],
      },
      {
        heading: "What’s next",
        body: [
          "The web app is live. I’m preparing the iPhone and iPad version for the App Store, with Google Play to follow.",
        ],
      },
    ],
  },
  {
    slug: "pick-yum",
    summary:
      "A restaurant app that settles “I don’t know, where do you want to go?” with a coin flip, a roulette spin or a live group vote.",
    url: "https://www.pick-yum.com",
    facts: [
      { label: "Role", value: "Solo developer: full stack and infrastructure" },
      {
        label: "Stack",
        value: "React, TypeScript, Redux, Express, Prisma, PostgreSQL, Redis",
      },
      { label: "Status", value: "Live on the web" },
      { label: "Year", value: "2024–present" },
    ],
    sections: [
      {
        heading: "The problem",
        body: [
          "Choosing a restaurant is hard in a group, because everyone defers and no one decides. Pick-Yum lets people save the places they would actually go, then hands the decision to something neutral.",
        ],
      },
      {
        heading: "What I built",
        body: [
          "People search nearby restaurants, save them to lists and settle the choice with a coin flip or a roulette wheel. Groups can start a session, share a link and vote together, including guests without an account. There is also trip planning, with a vote for each meal.",
        ],
      },
      {
        heading: "Live group voting",
        body: [
          "Everyone in a session sees the tally change as votes come in. Redis passes each vote between servers, and Server-Sent Events carry it to every open screen.",
          "Groups can vote by approval or by ranked choice, with automatic tiebreakers that fall back to a coin flip or a roulette spin.",
        ],
      },
      {
        heading: "Replacing the data source",
        body: [
          "Pick-Yum first relied on commercial restaurant data. As Yelp and Google Places prices rose, every search cost money, and the app became too expensive to grow.",
          "I moved search to Overture Maps, an open dataset. I download it by region, filter it down to places to eat and drink, and store it in my own database: about 440,000 places across 23 U.S. metro areas. In a five-mile test search in Portland, Google, which caps its results, returned 32 places. The new index returned 5,302, with no charge per search.",
          "The open data has no ratings, prices or photos, and keeping it current is now my job. To fill the gap, the app asks Google for those details only when someone opens a restaurant, then saves them so it doesn’t pay for the same lookup each time.",
        ],
      },
    ],
  },
];
