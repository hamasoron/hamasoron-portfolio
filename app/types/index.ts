export interface SkillItem {
  name: string;
  level: number;
  icon?: string;
}

export interface Skill {
  category: string;
  items: SkillItem[];
  icon?: string;
}

export interface Project {
  id: string;
  title: string;
  period: string;
  role: string;
  description: string;
  responsibilities: string[];
  achievements: string[];
  tags: string[];
  image?: string;
}

export interface Experience {
  company: string;
  period: string;
  position: string;
  description: string;
  projects: Project[];
}

export interface Certification {
  name: string;
  category: string;
  provider?: string;
}

export interface ProfileData {
  name: string;
  title: string;
  summary: string;
  skills: Skill[];
  certifications: Certification[];
  experience: Experience[];
}

