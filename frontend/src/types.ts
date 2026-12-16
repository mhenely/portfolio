/** Shared content types. The actual content lives in src/data/profile.ts. */

export interface Profile {
  name: string;
  credentials: string[];
  /** path to a square headshot in /public */
  photo: string;
  intro: string;
  about: string[];
  location: string;
  email: string;
  github: string;
  linkedin: string;
  /** path to a PDF placed in /public, e.g. '/resume.pdf'; '' hides the button */
  resumeUrl: string;
}

/** One requirement followed through to the work it led to and how it's checked. */
export interface TraceRow {
  project: string;
  /** a few words for readers who haven't met the project yet */
  about: string;
  requirement: string;
  work: string;
  check: string;
}

export interface SkillGroup {
  category: string;
  items: string[];
}

export interface ProjectImage {
  /** path in /public */
  src: string;
  alt: string;
}

export interface Project {
  /** stable url-safe id; case-study route is /projects/<slug> */
  slug: string;
  title: string;
  /** which group the entry appears under on the home page */
  kind: "governance" | "software";
  description: string;
  tech: string[];
  /** live deployment, '' hides the link */
  demo: string;
  /** source repo, '' hides the link */
  repo: string;
  /** true => links to a /projects/<slug> case study page */
  hasCaseStudy: boolean;
  /** one wide image, or several phone screenshots */
  images?: ProjectImage[];
}

export interface CaseStudy {
  slug: string;
  /** one-line summary shown under the title */
  summary: string;
  /** the live site, '' hides the button */
  url: string;
  /** a companion case study, linked from the header */
  related?: { slug: string; label: string };
  /** rich sections, rendered top to bottom */
  sections: { heading: string; body: string[] }[];
  /** quick facts shown in a sidebar */
  facts: { label: string; value: string }[];
}

export interface ResumeRole {
  title: string;
  org: string;
  period: string;
  points: string[];
}

export interface ResumeData {
  summary: string;
  experience: ResumeRole[];
  /** shown on /resume only, below the main experience */
  earlier: ResumeRole[];
  education: { title: string; org: string; note?: string }[];
  certifications: string[];
}
