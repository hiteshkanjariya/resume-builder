'use client';

import React from 'react';
import { useResumeStore } from '@/store/useResumeStore';
import {
  User,
  FileText,
  Briefcase,
  GraduationCap,
  Code,
  FolderGit,
  Award,
  Languages as LangIcon,
  PlusCircle,
  Move,
} from 'lucide-react';

import PersonalInfoForm from './PersonalInfoForm';
import SummaryForm from './SummaryForm';
import ExperienceForm from './ExperienceForm';
import EducationForm from './EducationForm';
import SkillsForm from './SkillsForm';
import ProjectsForm from './ProjectsForm';
import CertificationsForm from './CertificationsForm';
import LanguagesForm from './LanguagesForm';
import CustomSectionsForm from './CustomSectionsForm';
import SectionOrderForm from './SectionOrderForm';

interface SidebarTab {
  id: string;
  label: string;
  icon: React.ComponentType<any>;
}

const tabs: SidebarTab[] = [
  { id: 'personalInfo', label: 'Contact Details', icon: User },
  { id: 'summary', label: 'Profile Summary', icon: FileText },
  { id: 'workExperience', label: 'Work Experience', icon: Briefcase },
  { id: 'education', label: 'Education', icon: GraduationCap },
  { id: 'skills', label: 'Skills Inventory', icon: Code },
  { id: 'projects', label: 'Key Projects', icon: FolderGit },
  { id: 'certifications', label: 'Certifications', icon: Award },
  { id: 'languages', label: 'Languages', icon: LangIcon },
  { id: 'customSections', label: 'Custom Sections', icon: PlusCircle },
  { id: 'sectionOrder', label: 'Section Layout', icon: Move },
];

export default function EditorSidebar() {
  const { selectedSection, setSelectedSection } = useResumeStore();

  const renderActiveForm = () => {
    switch (selectedSection) {
      case 'personalInfo':
        return <PersonalInfoForm />;
      case 'summary':
        return <SummaryForm />;
      case 'workExperience':
        return <ExperienceForm />;
      case 'education':
        return <EducationForm />;
      case 'skills':
        return <SkillsForm />;
      case 'projects':
        return <ProjectsForm />;
      case 'certifications':
        return <CertificationsForm />;
      case 'languages':
        return <LanguagesForm />;
      case 'customSections':
        return <CustomSectionsForm />;
      case 'sectionOrder':
        return <SectionOrderForm />;
      default:
        return <PersonalInfoForm />;
    }
  };

  return (
    <div className="flex flex-col lg:flex-row gap-6 w-full h-full text-slate-800">
      {/* Sidebar Navigation */}
      <div className="w-full lg:w-64 shrink-0 flex lg:flex-col gap-1 overflow-x-auto lg:overflow-x-visible pb-2 lg:pb-0 border-b lg:border-b-0 lg:border-r border-slate-200/80 pr-0 lg:pr-4 scrollbar-thin">
        {tabs.map((tab) => {
          const Icon = tab.icon;
          const isActive = selectedSection === tab.id;

          return (
            <button
              key={tab.id}
              onClick={() => setSelectedSection(tab.id)}
              className={`flex items-center gap-2.5 px-3.5 py-2.5 rounded-xl text-xs font-bold whitespace-nowrap transition-all duration-200 ${
                isActive
                  ? 'bg-indigo-600 text-white shadow-md shadow-indigo-600/10'
                  : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100/80'
              }`}
            >
              <Icon className={`w-4 h-4 shrink-0 ${isActive ? 'text-white' : 'text-slate-450'}`} />
              <span>{tab.label}</span>
            </button>
          );
        })}
      </div>

      {/* Form Content */}
      <div className="flex-1 bg-white border border-slate-200 rounded-3xl p-5 md:p-6 shadow-sm min-h-[500px] overflow-y-auto max-h-[calc(100vh-190px)] scrollbar-thin">
        <div className="animate-fade-in">{renderActiveForm()}</div>
      </div>
    </div>
  );
}
