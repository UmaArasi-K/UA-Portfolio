/** Shapes of every piece of editable content. Change values in site.ts, not here. */

export type NavLink = { label: string; href: `#${string}` };

export type Project = {
  name: string;
  description: string;
  role: string;
  tech: string[];
  result: string;
  /** Extra note shown under the result. */
  note?: string;
  liveUrl?: string;
  repoUrl?: string;
  /** Path under /public, e.g. "/projects/kso.png". When omitted, an illustrated scene is shown. */
  screenshot?: { src: string; alt: string; width: number; height: number };
  /** Name of the land this project lives in on the map. */
  realm: string;
};

export type SkillGroup = { title: string; skills: string[] };

export type Certification = { issuer: string; date: string; courses: string[] };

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
  certifications: Certification[];
  journey: JourneyEntry[];
  achievements: Achievement[];
  languages: LanguageSkill[];
  seo: { siteUrl: string; description: string };
};

export type JourneyEntry = {
  period: string;
  title: string;
  organisation: string;
  details: string[];
};

export type Achievement = { title: string; detail: string };

export type LanguageSkill = { language: string; level: string };
