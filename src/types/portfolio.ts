export interface PortfolioAbout {
  name: string;
  role: string;
  location: string;
  bio: string;
  extendedBio: string;
  status: string;
}

export interface PortfolioSkills {
  languages: string[];
  frameworks: string[];
  tools: string[];
  design: string[];
}

export interface ExperienceItem {
  id: string;
  title: string;
  role: string;
  period: string;
  description: string;
  type: string;
  tech: string[];
  link?: string;
}

export interface DesignCollection {
  id: string;
  title: string;
  description: string;
  tech: string[];
  status: string;
  images: string[];
  link?: string;
}

export interface ProjectItem {
  id: string;
  title: string;
  description: string;
  tech: string[];
  link: string;
  status: string;
  image?: string;
}

export interface PortfolioSocials {
  github: string;
  youtube?: string;
  instagram: string;
  discord: string;
  email: string;
}

export interface PortfolioData {
  about: PortfolioAbout;
  skills: PortfolioSkills;
  experience: ExperienceItem[];
  designs: DesignCollection[];
  projects: ProjectItem[];
  socials: PortfolioSocials;
}

export type ShowcaseMode = "EXPERIENCE" | "PROJECTS" | "DESIGNS";

export interface ShowcaseNode {
  id: string;
  title: string;
  type: "EXPERIENCE" | "PROJECT" | "DESIGN";
  status: string;
  description: string;
  tech: string[];
  role: string;
  link: string | null;
  image?: string | null;
  images?: string[];
  commitHash: string;
}
