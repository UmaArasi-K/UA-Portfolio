/** Shapes of every piece of editable content. Change values in site.ts, not here. */

export type NavLink = { label: string; href: `#${string}` };

export type Project = {
  name: string;
  description: string;
  role: string;
  tech: string[];
  result: string;
  /** Optional extra honest note shown under the result. */
  note?: string;
  liveUrl?: string;
  repoUrl?: string;
  /** Path under /public, e.g. "/projects/kso.png". Leave undefined for a placeholder art. */
  screenshot?: { src: string; alt: string; width: number; height: number };
  /** Name of the land this project lives in on the map. */
  realm: string;
};

export type SkillGroup = { title: string; skills: string[] };

export type ProcessStep = { title: string; description: string };

export type SocialLinks = { github: string; linkedin: string; resume?: string };

export type SiteContent = {
  name: string;
  title: string;
  pitch: string;
  bio: string;
  /** Path under /public. Leave undefined to show the illustrated photo slot. */
  photo?: { src: string; alt: string; width: number; height: number };
  location: string;
  availability: string;
  email: string;
  social: SocialLinks;
  nav: NavLink[];
  projects: Project[];
  skillGroups: SkillGroup[];
  processSteps: ProcessStep[];
  processFootnote: string;
  closingLine: string;
  seo: { siteUrl: string; description: string };
};
