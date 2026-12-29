export interface Profile {
  name: string;
  headline: string;
  intro: string;
  about: string[];
  email: string;
  linkedin: string;
  github: string;
  location: string;
}

export type ArtName = "quiz" | "flights" | "library" | "status" | "shop";

export interface Work {
  slug: string;
  title: string;
  /** Who it was for, e.g. an employer or "Personal project" */
  context: string;
  teaser: string;
  brief: string;
  contribution: string[];
  tech: string[];
  art: ArtName;
  tone: "pink" | "plum" | "blue" | "yellow" | "red";
  codeUrl?: string;
}

export interface Role {
  dates: string;
  title: string;
  organisation: string;
}

export interface SkillGroup {
  name: string;
  skills: string[];
}

export interface CvFile {
  format: string;
  description: string;
  path: string;
}
