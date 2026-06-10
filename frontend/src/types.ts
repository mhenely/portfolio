/** Shared content types. The actual content lives in src/data/profile.ts. */

export interface Profile {
  name: string;
  role: string;
  /** short terminal-style lines for the hero visual */
  tagline: string;
  about: string[];
  email: string;
  github: string;
  linkedin: string;
  twitter: string;
  /** path to a PDF placed in /public, e.g. '/resume.pdf' */
  resumeUrl: string;
  /** the live URL of the "me" store; '' renders a coming-soon state */
  storeUrl: string;
}

export interface SkillGroup {
  category: string;
  items: string[];
}

export interface Project {
  /** stable url-safe id; case-study route is /projects/<slug> */
  slug: string;
  title: string;
  description: string;
  tech: string[];
  /** live deployment, '' hides the button */
  demo: string;
  /** source repo, '' hides the button */
  repo: string;
  /** show the larger highlighted card by default */
  featured: boolean;
  /** true => links to a /projects/<slug> case study page */
  hasCaseStudy: boolean;
  /** label override for the primary link (e.g. "Browse the store") */
  demoLabel?: string;
  /** optional screenshot path (in /public); falls back to a placeholder */
  image?: string;
}

export interface CaseStudy {
  slug: string;
  /** one-line summary shown under the title */
  summary: string;
  /** the live site */
  url: string;
  /** rich sections, rendered top to bottom */
  sections: { heading: string; body: string[] }[];
  /** quick facts shown in a sidebar */
  facts: { label: string; value: string }[];
}

export interface ResumeEntry {
  title: string;
  org: string;
  period: string;
  points: string[];
}

export interface ResumeData {
  summary: string;
  experience: ResumeEntry[];
  education: ResumeEntry[];
}
