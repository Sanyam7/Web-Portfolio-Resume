import type { LucideIcon } from 'lucide-react';

/** A single social / contact channel. */
export interface SocialLink {
  label: string;
  href: string;
  handle: string;
  icon: LucideIcon;
}

/** Core identity + contact details rendered across the site. */
export interface Profile {
  name: string;
  title: string;
  roles: string[];
  location: string;
  email: string;
  phone: string;
  yearsOfExperience: string;
  summary: string;
  resumeUrl: string;
  socials: SocialLink[];
}

/** A single headline metric shown in the hero / achievements strip. */
export interface Stat {
  value: number;
  suffix?: string;
  prefix?: string;
  label: string;
  icon: LucideIcon;
}

/** One professional-experience entry on the timeline. */
export interface ExperienceItem {
  id: string;
  company: string;
  role: string;
  location: string;
  start: string;
  end: string;
  period: string;
  current: boolean;
  summary: string;
  highlights: string[];
  technologies: string[];
}

/** A featured project card with expanded case-study fields. */
export interface Project {
  id: string;
  name: string;
  tagline: string;
  problem: string;
  solution: string;
  architecture: string[];
  features: string[];
  outcome: string;
  techStack: string[];
  liveUrl?: string;
  repoUrl?: string;
  accent: 'blue' | 'cyan';
}

/** A named skill inside a category, optionally with a tooltip + experience note. */
export interface Skill {
  name: string;
  note?: string;
}

/** A grouped set of skills. */
export interface SkillCategory {
  id: string;
  title: string;
  icon: LucideIcon;
  description: string;
  skills: Skill[];
}

/** An engineering-expertise pillar rendered as an animated capability card. */
export interface Expertise {
  id: string;
  title: string;
  description: string;
  icon: LucideIcon;
}

/** An education entry. */
export interface EducationItem {
  id: string;
  institution: string;
  degree: string;
  field: string;
  score: string;
  location: string;
  period: string;
}

/** A professional certification. */
export interface Certification {
  id: string;
  name: string;
  issuer: string;
  icon: LucideIcon;
}

/** A single navigation target used by the navbar + scroll-spy. */
export interface NavItem {
  id: string;
  label: string;
}
