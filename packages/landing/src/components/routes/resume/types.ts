export interface ResumeProfile {
  name: string;
  title: string;
  availability: string;
  email: string;
  location: string;
  website: string;
  github: string;
  linkedin: string;
}

export interface ResumeExperience {
  role: string;
  company: string;
  period: string;
  location: string;
  summary: string;
  highlights: string[];
}

export interface ResumeEducation {
  degree: string;
  school: string;
  period: string;
  location: string;
  highlights: string[];
}

export interface ResumeProject {
  name: string;
  description: string;
  highlights: string[];
  url?: string;
}

export interface ResumeSkillGroup {
  label: string;
  skills: string[];
}
