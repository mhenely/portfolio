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
  role: "Software Developer",
  tagline:
    "I build clean, reliable web applications and the tools behind them.",

  // --- About --------------------------------------------------------------
  about: [
    "I’m a developer who enjoys turning ideas into working software. I care about " +
      "readable code, thoughtful UX, and shipping things that actually solve a problem.",
    "Two of the projects below are products I’m actively building out. The third is a " +
      "little different — it’s a store where the “products” are pieces of who I am. Take a look around.",
  ],

  // --- Contact / social ---------------------------------------------------
  // Leave any field '' to hide that link.
  email: "matt.henely8@gmail.com",
  github: "https://github.com/", // TODO: your GitHub profile URL
  linkedin: "", // TODO: e.g. https://linkedin.com/in/yourusername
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
      "A web app I’m building toward a real product. TODO: one or two sentences on what " +
      "it does and the problem it solves.",
    tech: ["React", "Node.js", "PostgreSQL"], // TODO: real stack
    demo: "https://www.bitbuilderapp.com",
    repo: "", // TODO: repo URL if public
    featured: true,
    hasCaseStudy: true,
  },
  {
    slug: "pick-yum",
    title: "Pick-Yum",
    description:
      "Another product-in-progress. TODO: describe what Pick-Yum does and what you built.",
    tech: ["React", "API"], // TODO: real stack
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
    repo: "",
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
      "TODO: a one-line summary of BitBuilder — what it is and who it’s for.",
    url: "https://www.bitbuilderapp.com",
    facts: [
      { label: "Role", value: "TODO: e.g. Solo developer" },
      { label: "Stack", value: "TODO: React, Node, Postgres" },
      { label: "Status", value: "Live — actively iterating" },
      { label: "Year", value: "2026" },
    ],
    sections: [
      {
        heading: "The problem",
        body: [
          "TODO: What problem does BitBuilder solve? Who has this problem and why do " +
            "existing solutions fall short?",
        ],
      },
      {
        heading: "What I built",
        body: [
          "TODO: Describe the core features and the experience. Drop screenshots in " +
            "/public and reference them here later.",
        ],
      },
      {
        heading: "Interesting challenges",
        body: [
          "TODO: A technical problem you solved that you’re proud of — this is the part " +
            "recruiters and engineers actually read.",
        ],
      },
      {
        heading: "What’s next",
        body: ["TODO: Where the product is headed."],
      },
    ],
  },
  {
    slug: "pick-yum",
    summary: "TODO: a one-line summary of Pick-Yum.",
    url: "https://www.pick-yum.com",
    facts: [
      { label: "Role", value: "TODO" },
      { label: "Stack", value: "TODO" },
      { label: "Status", value: "Live — actively iterating" },
      { label: "Year", value: "2026" },
    ],
    sections: [
      {
        heading: "The problem",
        body: ["TODO: the problem Pick-Yum solves."],
      },
      {
        heading: "What I built",
        body: ["TODO: the core features and your role."],
      },
      {
        heading: "Interesting challenges",
        body: ["TODO: a technical highlight."],
      },
      {
        heading: "What’s next",
        body: ["TODO: the roadmap."],
      },
    ],
  },
];
