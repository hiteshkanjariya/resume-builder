import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { ResumeData, ResumeState } from '../types/resume';

const generateId = () => Math.random().toString(36).substring(2, 11);

const initialPersonalInfo = {
  fullName: '',
  title: '',
  email: '',
  phone: '',
  location: '',
  website: '',
  github: '',
  linkedin: '',
  avatar: '',
};

const emptyResumeData: ResumeData = {
  personalInfo: initialPersonalInfo,
  summary: '',
  workExperience: [],
  education: [],
  skills: [],
  projects: [],
  certifications: [],
  languages: [],
  customSections: [],
};

const sampleResumeData: ResumeData = {
  personalInfo: {
    fullName: 'Alex Morgan',
    title: 'Senior Full-Stack Engineer',
    email: 'alex.morgan@dev.com',
    phone: '+1 (555) 019-2834',
    location: 'San Francisco, CA',
    website: 'alexmorgan.dev',
    github: 'github.com/alexmorgan',
    linkedin: 'linkedin.com/in/alexmorgan',
    avatar: '',
  },
  summary: 'Passionate Senior Full Stack Engineer with 6+ years of experience designing, building, and deploying robust web applications. Expert in React, Next.js, Node.js, and cloud architectures. Dedicated to clean code, performance optimization, and creating intuitive user experiences that solve real-world problems.',
  workExperience: [
    {
      id: 'work-1',
      company: 'TechNova Solutions',
      position: 'Senior Full-Stack Developer',
      location: 'San Francisco, CA (Hybrid)',
      startDate: '2022-03',
      endDate: 'Present',
      current: true,
      description: '• Architected and migrated legacy monolith to a Next.js App Router project, boosting PageSpeed score by 45%.\n• Led a team of 4 frontend engineers to develop a real-time collaborative dashboard using WebSockets and React, improving user retention by 20%.\n• Designed and optimized PostgreSQL database queries, reducing API response latency by 150ms.\n• Implemented automated CI/CD pipelines via GitHub Actions, reducing deployment time from 30 to 8 minutes.',
    },
    {
      id: 'work-2',
      company: 'Innovate Creative Labs',
      position: 'Software Engineer II',
      location: 'Austin, TX',
      startDate: '2020-01',
      endDate: '2022-02',
      current: false,
      description: '• Developed responsive UI components using React, Redux, and Tailwind CSS for an enterprise-level SaaS platform.\n• Maintained 90%+ unit test coverage using Jest and React Testing Library.\n• Built and documented RESTful APIs in Node.js/Express, supporting 50k+ daily active users.',
    }
  ],
  education: [
    {
      id: 'edu-1',
      school: 'University of California, Berkeley',
      degree: 'Bachelor of Science',
      fieldOfStudy: 'Computer Science',
      location: 'Berkeley, CA',
      startDate: '2016-09',
      endDate: '2020-05',
      current: false,
      description: 'Graduated with Honors. Specialized in Software Engineering and Distributed Systems.',
    }
  ],
  skills: [
    { id: 'skill-1', name: 'React / Next.js', level: 5 },
    { id: 'skill-2', name: 'TypeScript', level: 5 },
    { id: 'skill-3', name: 'Node.js / Express', level: 4 },
    { id: 'skill-4', name: 'PostgreSQL / MongoDB', level: 4 },
    { id: 'skill-5', name: 'AWS (S3, EC2, Lambda)', level: 3 },
    { id: 'skill-6', name: 'Tailwind CSS', level: 5 }
  ],
  projects: [
    {
      id: 'proj-1',
      name: 'DevFlow - Developer Portal',
      description: 'A developer portal integrating GitHub APIs, task management, and team chat. Built with Next.js, Zustand, and Tailwind CSS.',
      technologies: ['Next.js', 'Zustand', 'Tailwind CSS', 'GitHub API'],
      url: 'https://devflow.demo',
      github: 'https://github.com/alexmorgan/devflow',
    },
    {
      id: 'proj-2',
      name: 'Pulse - Analytics Dashboard',
      description: 'Real-time user analytics dashboard utilizing WebSockets, D3.js, and Express. Handles up to 1,000 events per second.',
      technologies: ['React', 'Express', 'D3.js', 'WebSockets'],
      url: 'https://pulse.analytics',
      github: 'https://github.com/alexmorgan/pulse',
    }
  ],
  certifications: [
    {
      id: 'cert-1',
      name: 'AWS Certified Solutions Architect - Associate',
      issuer: 'Amazon Web Services',
      date: '2023-08',
    },
    {
      id: 'cert-2',
      name: 'Professional Scrum Master I',
      issuer: 'Scrum.org',
      date: '2021-11',
    }
  ],
  languages: [
    { id: 'lang-1', name: 'English', proficiency: 'Native' },
    { id: 'lang-2', name: 'Spanish', proficiency: 'Conversational' }
  ],
  customSections: [
    {
      id: 'cust-1',
      title: 'Interests & Volunteering',
      items: [
        {
          id: 'cust-item-1',
          title: 'Open Source Contributor',
          subtitle: 'React & Next.js ecosystem',
          date: 'Ongoing',
          description: 'Contribute regularly to open source packages and write technical articles on dev.to.',
        }
      ]
    }
  ],
};

const defaultSectionOrder = [
  'personalInfo',
  'summary',
  'workExperience',
  'education',
  'skills',
  'projects',
  'certifications',
  'languages',
  'customSections'
];

export const useResumeStore = create<ResumeState>()(
  persist(
    (set) => ({
      resumeData: sampleResumeData, // Default to sample data so UI is beautiful on first load
      activeTemplate: 'modern',
      selectedSection: 'personalInfo',
      sectionOrder: defaultSectionOrder,

      // Personal Info
      updatePersonalInfo: (info) =>
        set((state) => ({
          resumeData: {
            ...state.resumeData,
            personalInfo: { ...state.resumeData.personalInfo, ...info },
          },
        })),

      // Summary
      updateSummary: (summary) =>
        set((state) => ({
          resumeData: {
            ...state.resumeData,
            summary,
          },
        })),

      // Work Experience
      addWorkExperience: () =>
        set((state) => ({
          resumeData: {
            ...state.resumeData,
            workExperience: [
              ...state.resumeData.workExperience,
              {
                id: `work-${generateId()}`,
                company: '',
                position: '',
                location: '',
                startDate: '',
                endDate: '',
                current: false,
                description: '',
              },
            ],
          },
        })),

      updateWorkExperience: (id, experience) =>
        set((state) => ({
          resumeData: {
            ...state.resumeData,
            workExperience: state.resumeData.workExperience.map((item) =>
              item.id === id ? { ...item, ...experience } : item
            ),
          },
        })),

      deleteWorkExperience: (id) =>
        set((state) => ({
          resumeData: {
            ...state.resumeData,
            workExperience: state.resumeData.workExperience.filter((item) => item.id !== id),
          },
        })),

      reorderWorkExperience: (startIndex, endIndex) =>
        set((state) => {
          const list = [...state.resumeData.workExperience];
          const [removed] = list.splice(startIndex, 1);
          list.splice(endIndex, 0, removed);
          return {
            resumeData: {
              ...state.resumeData,
              workExperience: list,
            },
          };
        }),

      // Education
      addEducation: () =>
        set((state) => ({
          resumeData: {
            ...state.resumeData,
            education: [
              ...state.resumeData.education,
              {
                id: `edu-${generateId()}`,
                school: '',
                degree: '',
                fieldOfStudy: '',
                location: '',
                startDate: '',
                endDate: '',
                current: false,
                description: '',
              },
            ],
          },
        })),

      updateEducation: (id, education) =>
        set((state) => ({
          resumeData: {
            ...state.resumeData,
            education: state.resumeData.education.map((item) =>
              item.id === id ? { ...item, ...education } : item
            ),
          },
        })),

      deleteEducation: (id) =>
        set((state) => ({
          resumeData: {
            ...state.resumeData,
            education: state.resumeData.education.filter((item) => item.id !== id),
          },
        })),

      reorderEducation: (startIndex, endIndex) =>
        set((state) => {
          const list = [...state.resumeData.education];
          const [removed] = list.splice(startIndex, 1);
          list.splice(endIndex, 0, removed);
          return {
            resumeData: {
              ...state.resumeData,
              education: list,
            },
          };
        }),

      // Skills
      addSkill: () =>
        set((state) => ({
          resumeData: {
            ...state.resumeData,
            skills: [
              ...state.resumeData.skills,
              {
                id: `skill-${generateId()}`,
                name: '',
                level: 3,
              },
            ],
          },
        })),

      updateSkill: (id, skill) =>
        set((state) => ({
          resumeData: {
            ...state.resumeData,
            skills: state.resumeData.skills.map((item) =>
              item.id === id ? { ...item, ...skill } : item
            ),
          },
        })),

      deleteSkill: (id) =>
        set((state) => ({
          resumeData: {
            ...state.resumeData,
            skills: state.resumeData.skills.filter((item) => item.id !== id),
          },
        })),

      reorderSkills: (startIndex, endIndex) =>
        set((state) => {
          const list = [...state.resumeData.skills];
          const [removed] = list.splice(startIndex, 1);
          list.splice(endIndex, 0, removed);
          return {
            resumeData: {
              ...state.resumeData,
              skills: list,
            },
          };
        }),

      // Projects
      addProject: () =>
        set((state) => ({
          resumeData: {
            ...state.resumeData,
            projects: [
              ...state.resumeData.projects,
              {
                id: `proj-${generateId()}`,
                name: '',
                description: '',
                technologies: [],
                url: '',
                github: '',
              },
            ],
          },
        })),

      updateProject: (id, project) =>
        set((state) => ({
          resumeData: {
            ...state.resumeData,
            projects: state.resumeData.projects.map((item) =>
              item.id === id ? { ...item, ...project } : item
            ),
          },
        })),

      deleteProject: (id) =>
        set((state) => ({
          resumeData: {
            ...state.resumeData,
            projects: state.resumeData.projects.filter((item) => item.id !== id),
          },
        })),

      reorderProjects: (startIndex, endIndex) =>
        set((state) => {
          const list = [...state.resumeData.projects];
          const [removed] = list.splice(startIndex, 1);
          list.splice(endIndex, 0, removed);
          return {
            resumeData: {
              ...state.resumeData,
              projects: list,
            },
          };
        }),

      // Certifications
      addCertification: () =>
        set((state) => ({
          resumeData: {
            ...state.resumeData,
            certifications: [
              ...state.resumeData.certifications,
              {
                id: `cert-${generateId()}`,
                name: '',
                issuer: '',
                date: '',
                url: '',
              },
            ],
          },
        })),

      updateCertification: (id, certification) =>
        set((state) => ({
          resumeData: {
            ...state.resumeData,
            certifications: state.resumeData.certifications.map((item) =>
              item.id === id ? { ...item, ...certification } : item
            ),
          },
        })),

      deleteCertification: (id) =>
        set((state) => ({
          resumeData: {
            ...state.resumeData,
            certifications: state.resumeData.certifications.filter((item) => item.id !== id),
          },
        })),

      reorderCertifications: (startIndex, endIndex) =>
        set((state) => {
          const list = [...state.resumeData.certifications];
          const [removed] = list.splice(startIndex, 1);
          list.splice(endIndex, 0, removed);
          return {
            resumeData: {
              ...state.resumeData,
              certifications: list,
            },
          };
        }),

      // Languages
      addLanguage: () =>
        set((state) => ({
          resumeData: {
            ...state.resumeData,
            languages: [
              ...state.resumeData.languages,
              {
                id: `lang-${generateId()}`,
                name: '',
                proficiency: '',
              },
            ],
          },
        })),

      updateLanguage: (id, language) =>
        set((state) => ({
          resumeData: {
            ...state.resumeData,
            languages: state.resumeData.languages.map((item) =>
              item.id === id ? { ...item, ...language } : item
            ),
          },
        })),

      deleteLanguage: (id) =>
        set((state) => ({
          resumeData: {
            ...state.resumeData,
            languages: state.resumeData.languages.filter((item) => item.id !== id),
          },
        })),

      reorderLanguages: (startIndex, endIndex) =>
        set((state) => {
          const list = [...state.resumeData.languages];
          const [removed] = list.splice(startIndex, 1);
          list.splice(endIndex, 0, removed);
          return {
            resumeData: {
              ...state.resumeData,
              languages: list,
            },
          };
        }),

      // Custom Sections
      addCustomSection: (title) =>
        set((state) => ({
          resumeData: {
            ...state.resumeData,
            customSections: [
              ...state.resumeData.customSections,
              {
                id: `cust-${generateId()}`,
                title,
                items: [],
              },
            ],
          },
        })),

      updateCustomSection: (id, title) =>
        set((state) => ({
          resumeData: {
            ...state.resumeData,
            customSections: state.resumeData.customSections.map((sec) =>
              sec.id === id ? { ...sec, title } : sec
            ),
          },
        })),

      deleteCustomSection: (id) =>
        set((state) => ({
          resumeData: {
            ...state.resumeData,
            customSections: state.resumeData.customSections.filter((sec) => sec.id !== id),
          },
        })),

      addCustomItem: (sectionId) =>
        set((state) => ({
          resumeData: {
            ...state.resumeData,
            customSections: state.resumeData.customSections.map((sec) =>
              sec.id === sectionId
                ? {
                    ...sec,
                    items: [
                      ...sec.items,
                      {
                        id: `cust-item-${generateId()}`,
                        title: '',
                        subtitle: '',
                        date: '',
                        description: '',
                      },
                    ],
                  }
                : sec
            ),
          },
        })),

      updateCustomItem: (sectionId, itemId, item) =>
        set((state) => ({
          resumeData: {
            ...state.resumeData,
            customSections: state.resumeData.customSections.map((sec) =>
              sec.id === sectionId
                ? {
                    ...sec,
                    items: sec.items.map((it) =>
                      it.id === itemId ? { ...it, ...item } : it
                    ),
                  }
                : sec
            ),
          },
        })),

      deleteCustomItem: (sectionId, itemId) =>
        set((state) => ({
          resumeData: {
            ...state.resumeData,
            customSections: state.resumeData.customSections.map((sec) =>
              sec.id === sectionId
                ? {
                    ...sec,
                    items: sec.items.filter((it) => it.id !== itemId),
                  }
                : sec
            ),
          },
        })),

      reorderCustomItems: (sectionId, startIndex, endIndex) =>
        set((state) => ({
          resumeData: {
            ...state.resumeData,
            customSections: state.resumeData.customSections.map((sec) => {
              if (sec.id !== sectionId) return sec;
              const list = [...sec.items];
              const [removed] = list.splice(startIndex, 1);
              list.splice(endIndex, 0, removed);
              return { ...sec, items: list };
            }),
          },
        })),

      // Template & Navigation Actions
      setActiveTemplate: (template) => set({ activeTemplate: template }),
      setSelectedSection: (sectionId) => set({ selectedSection: sectionId }),
      
      reorderSections: (startIndex, endIndex) =>
        set((state) => {
          const list = [...state.sectionOrder];
          const [removed] = list.splice(startIndex, 1);
          list.splice(endIndex, 0, removed);
          return { sectionOrder: list };
        }),

      // Bulk Actions
      importData: (data) =>
        set((state) => ({
          resumeData: { ...emptyResumeData, ...data },
        })),

      resetData: () =>
        set(() => ({
          resumeData: emptyResumeData,
        })),

      loadSampleData: () =>
        set(() => ({
          resumeData: sampleResumeData,
        })),
    }),
    {
      name: 'resume-builder-store',
    }
  )
);
