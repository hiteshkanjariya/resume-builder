export interface PersonalInfo {
  fullName: string;
  title: string;
  email: string;
  phone: string;
  location: string;
  website: string;
  github: string;
  linkedin: string;
  avatar: string; // Base64 or URL
}

export interface WorkExperience {
  id: string;
  company: string;
  position: string;
  location: string;
  startDate: string;
  endDate: string;
  current: boolean;
  description: string;
}

export interface Education {
  id: string;
  school: string;
  degree: string;
  fieldOfStudy: string;
  location: string;
  startDate: string;
  endDate: string;
  current: boolean;
  description: string;
}

export interface Skill {
  id: string;
  name: string;
  level: number; // 1-5 rating
}

export interface Project {
  id: string;
  name: string;
  description: string;
  technologies: string[];
  url?: string;
  github?: string;
}

export interface Certification {
  id: string;
  name: string;
  issuer: string;
  date: string;
  url?: string;
}

export interface Language {
  id: string;
  name: string;
  proficiency: string; // e.g. Native, Fluent, Intermediate
}

export interface CustomItem {
  id: string;
  title: string;
  subtitle?: string;
  date?: string;
  description: string;
}

export interface CustomSection {
  id: string;
  title: string;
  items: CustomItem[];
}

export interface ResumeData {
  personalInfo: PersonalInfo;
  summary: string;
  workExperience: WorkExperience[];
  education: Education[];
  skills: Skill[];
  projects: Project[];
  certifications: Certification[];
  languages: Language[];
  customSections: CustomSection[];
}

export type ResumeSectionId =
  | 'personalInfo'
  | 'summary'
  | 'workExperience'
  | 'education'
  | 'skills'
  | 'projects'
  | 'certifications'
  | 'languages'
  | 'customSections';

export interface ResumeState {
  resumeData: ResumeData;
  activeTemplate: string; // 'modern' | 'executive' | 'clean' | 'creative'
  selectedSection: string; // ID of active section in the editor sidebar
  sectionOrder: string[]; // Order of the sections to render
  
  // Actions
  updatePersonalInfo: (info: Partial<PersonalInfo>) => void;
  updateSummary: (summary: string) => void;
  
  // Work Experience
  addWorkExperience: () => void;
  updateWorkExperience: (id: string, experience: Partial<WorkExperience>) => void;
  deleteWorkExperience: (id: string) => void;
  reorderWorkExperience: (startIndex: number, endIndex: number) => void;
  
  // Education
  addEducation: () => void;
  updateEducation: (id: string, education: Partial<Education>) => void;
  deleteEducation: (id: string) => void;
  reorderEducation: (startIndex: number, endIndex: number) => void;
  
  // Skills
  addSkill: () => void;
  updateSkill: (id: string, skill: Partial<Skill>) => void;
  deleteSkill: (id: string) => void;
  reorderSkills: (startIndex: number, endIndex: number) => void;
  
  // Projects
  addProject: () => void;
  updateProject: (id: string, project: Partial<Project>) => void;
  deleteProject: (id: string) => void;
  reorderProjects: (startIndex: number, endIndex: number) => void;
  
  // Certifications
  addCertification: () => void;
  updateCertification: (id: string, certification: Partial<Certification>) => void;
  deleteCertification: (id: string) => void;
  reorderCertifications: (startIndex: number, endIndex: number) => void;
  
  // Languages
  addLanguage: () => void;
  updateLanguage: (id: string, language: Partial<Language>) => void;
  deleteLanguage: (id: string) => void;
  reorderLanguages: (startIndex: number, endIndex: number) => void;
  
  // Custom Sections
  addCustomSection: (title: string) => void;
  updateCustomSection: (id: string, title: string) => void;
  deleteCustomSection: (id: string) => void;
  addCustomItem: (sectionId: string) => void;
  updateCustomItem: (sectionId: string, itemId: string, item: Partial<CustomItem>) => void;
  deleteCustomItem: (sectionId: string, itemId: string) => void;
  reorderCustomItems: (sectionId: string, startIndex: number, endIndex: number) => void;
  
  // Template & Navigation
  setActiveTemplate: (template: string) => void;
  setSelectedSection: (sectionId: string) => void;
  reorderSections: (startIndex: number, endIndex: number) => void;
  
  // Bulk Actions
  importData: (data: ResumeData) => void;
  resetData: () => void;
  loadSampleData: () => void;
}
