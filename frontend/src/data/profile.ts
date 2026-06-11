// ============================================================================
//  EDIT THIS FILE TO MAKE THE SITE YOURS.
//  Everything a visitor sees — name, bio, projects, skills, links, case
//  studies — lives here. Change a value, save, and the site updates.
//  Placeholders are marked with TODO.
// ============================================================================

import type {
  Profile,
  Project,
  SkillGroup,
  CaseStudy,
  ResumeData,
} from "../types";

export const profile: Profile = {
  // --- Hero / intro -------------------------------------------------------
  name: "Matt Henely",
  role: "Software Engineer",
  tagline:
    "Licensed attorney turned full-stack engineer — I build and ship real products, end to end.",

  // --- About --------------------------------------------------------------
  about: [
    "I’m a licensed attorney turned software engineer. After law school and time in " +
      "practice, I moved into building software — and found I approach it the same way I " +
      "approached cases: carefully, end to end, and obsessed with the details that matter.",
    "Since then I’ve designed and shipped full-stack products solo, from a stand-up comedy " +
      "workbench to a real-time restaurant decision app. I care about readable code, " +
      "thoughtful UX, and the unglamorous engineering — auth, caching, real-time, tests — " +
      "that makes a product actually hold up.",
    "The legal background isn’t a detour; it’s an edge. I’m especially drawn to problems " +
      "where understanding regulation, contracts, or compliance is half the work.",
  ],

  // --- Contact / social ---------------------------------------------------
  // Leave any field '' to hide that link.
  email: "matt.henely8@gmail.com", // NOTE: your resumes use henely.matt@gmail.com — pick one and standardize
  github: "https://github.com/mhenely",
  linkedin: "https://linkedin.com/in/matt-henely",
  twitter: "", // optional
  resumeUrl: "/resume.pdf", // TODO: drop your resume PDF in /public as resume.pdf
  storeUrl: "", // TODO: the live URL of the "me" store once hosted ('' = coming soon)
};

// --- Skills ---------------------------------------------------------------
export const skills: SkillGroup[] = [
  {
    category: "Languages",
    items: ["JavaScript", "TypeScript", "Python", "HTML", "CSS", "SQL"],
  },
  {
    category: "Frameworks & Libraries",
    items: ["React", "Node.js", "Express", "Vite"],
  },
  {
    category: "Tools & Platforms",
    items: ["Git", "GitHub", "Docker", "PostgreSQL", "Figma"],
  },
];

// --- Projects -------------------------------------------------------------
// `slug` ties a project card to its case-study page at /projects/<slug>.
export const projects: Project[] = [
  {
    slug: "bitbuilder",
    title: "BitBuilder",
    description:
      "Everything a comedian needs to build a bit — from idea to setlist to stage — in one app.",
    tech: ["React", "TypeScript", "D3.js", "Node/Express", "PostgreSQL", "Capacitor"],
    demo: "https://www.bitbuilderapp.com",
    repo: "", // TODO: repo URL if public
    featured: true,
    hasCaseStudy: true,
  },
  {
    slug: "pick-yum",
    title: "Pick-Yum",
    description:
      "Solves the eternal “where should we eat?” — save restaurants and let a coin flip, " +
      "a roulette spin, or a live group vote decide. Includes group voting sessions and " +
      "multi-day trip planning, with a Redis-backed real-time core.",
    tech: ["React", "TypeScript", "Redux Toolkit", "Express/Prisma", "PostgreSQL", "Redis"],
    demo: "https://www.pick-yum.com",
    repo: "",
    featured: false,
    hasCaseStudy: true,
  },
  {
    slug: "me-store",
    title: "The “Me” Store",
    description:
      "An e-commerce site where the products for “sale” are my interests and the things " +
      "that shape who I am. Browse the collection to get to know me.",
    tech: ["React", "Vite"], // TODO: real stack
    demo: "", // TODO: add the live URL once hosted (or it falls back to profile.storeUrl)
    repo: "https://github.com/mhenely/onlineStore",
    featured: false,
    hasCaseStudy: false,
    demoLabel: "Browse the store",
  },
];

// --- Resume (rendered inline on /top-secret) ------------------------------
// Also drop a matching PDF at /public/resume.pdf for the download button.
export const resume: ResumeData = {
  summary:
    "TODO: a 2–3 sentence professional summary — who you are, what you do, and what " +
    "you’re looking for.",
  experience: [
    {
      title: "TODO: Job title",
      org: "TODO: Company",
      period: "TODO: 2024 — Present",
      points: [
        "TODO: an accomplishment with a number or outcome attached.",
        "TODO: another responsibility or win.",
      ],
    },
    {
      title: "TODO: Earlier role",
      org: "TODO: Company",
      period: "TODO: 2022 — 2024",
      points: ["TODO: what you did and the impact."],
    },
  ],
  education: [
    {
      title: "TODO: Degree / program",
      org: "TODO: School",
      period: "TODO: Year",
      points: [],
    },
  ],
};

// --- Case studies ---------------------------------------------------------
// Only projects with hasCaseStudy: true need an entry here (keyed by slug).
export const caseStudies: CaseStudy[] = [
  {
    slug: "bitbuilder",
    summary:
      "A workbench that takes a stand-up comic from a half-formed idea all the way to the stage — premises, jokes, timed sets, and a live performance mode.",
    url: "https://www.bitbuilderapp.com",
    facts: [
      { label: "Role", value: "Solo developer — design, frontend, backend, infra" },
      {
        label: "Stack",
        value: "React, TypeScript, D3, Express, PostgreSQL, Capacitor",
      },
      {
        label: "Status",
        value: "Live on web; preparing Apple App Store submission (iPhone & iPad)",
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
