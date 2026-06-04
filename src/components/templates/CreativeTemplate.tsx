import React from 'react';
import { ResumeData } from '@/types/resume';
import { Mail, Phone, MapPin, Globe, Github, Linkedin, Briefcase, GraduationCap, Code, Award, FileText } from 'lucide-react';

interface TemplateProps {
  data: ResumeData;
  sectionOrder: string[];
}

export default function CreativeTemplate({ data, sectionOrder }: TemplateProps) {
  const { personalInfo, summary, workExperience, education, skills, projects, certifications, languages, customSections } = data;

  const leftColumnIds = ['summary', 'workExperience', 'projects'];
  const rightColumnIds = ['skills', 'education', 'certifications', 'languages'];

  return (
    <div className="w-full bg-white text-slate-700 p-8 shadow-sm flex flex-col gap-6 min-h-[1056px] text-xs leading-relaxed font-sans" id="resume-print-area">
      {/* Decorative colored top bar */}
      <div className="h-2 w-full bg-gradient-to-r from-teal-500 via-emerald-500 to-indigo-600 rounded-t-lg" />

      {/* Header Grid */}
      <div className="flex flex-col md:flex-row md:justify-between md:items-center gap-4 pb-4 border-b border-slate-100">
        <div className="flex flex-col gap-1">
          {personalInfo.fullName && (
            <h1 className="text-3xl font-extrabold tracking-tight text-slate-900 bg-gradient-to-r from-teal-600 to-indigo-600 bg-clip-text text-transparent">
              {personalInfo.fullName}
            </h1>
          )}
          {personalInfo.title && (
            <p className="text-xs font-bold uppercase tracking-wider text-teal-600">{personalInfo.title}</p>
          )}
        </div>

        {/* Contact Badges */}
        <div className="flex flex-wrap gap-2 text-[10.5px]">
          {personalInfo.email && (
            <span className="flex items-center gap-1 bg-slate-50 border border-slate-200/60 px-2 py-0.5 rounded-full text-slate-600">
              <Mail className="w-3 h-3 text-teal-500 shrink-0" />
              {personalInfo.email}
            </span>
          )}
          {personalInfo.phone && (
            <span className="flex items-center gap-1 bg-slate-50 border border-slate-200/60 px-2 py-0.5 rounded-full text-slate-600">
              <Phone className="w-3 h-3 text-teal-500 shrink-0" />
              {personalInfo.phone}
            </span>
          )}
          {personalInfo.location && (
            <span className="flex items-center gap-1 bg-slate-50 border border-slate-200/60 px-2 py-0.5 rounded-full text-slate-600">
              <MapPin className="w-3 h-3 text-teal-500 shrink-0" />
              {personalInfo.location}
            </span>
          )}
          {personalInfo.website && (
            <span className="flex items-center gap-1 bg-slate-50 border border-slate-200/60 px-2 py-0.5 rounded-full text-slate-600">
              <Globe className="w-3 h-3 text-teal-500 shrink-0" />
              {personalInfo.website}
            </span>
          )}
          {personalInfo.github && (
            <span className="flex items-center gap-1 bg-slate-50 border border-slate-200/60 px-2 py-0.5 rounded-full text-slate-600">
              <Github className="w-3 h-3 text-teal-500 shrink-0" />
              {personalInfo.github}
            </span>
          )}
          {personalInfo.linkedin && (
            <span className="flex items-center gap-1 bg-slate-50 border border-slate-200/60 px-2 py-0.5 rounded-full text-slate-600">
              <Linkedin className="w-3 h-3 text-teal-500 shrink-0" />
              {personalInfo.linkedin}
            </span>
          )}
        </div>
      </div>

      {/* Main Two Column Content */}
      <div className="flex flex-col md:flex-row gap-6">
        {/* Left Column (Wide) */}
        <div className="w-full md:w-2/3 flex flex-col gap-6">
          {sectionOrder ? sectionOrder.filter(id => leftColumnIds.includes(id)).map((sectionId) => {
            switch (sectionId) {
              case 'summary':
                return summary ? (
                  <div key="summary" className="flex flex-col gap-2">
                    <h2 className="text-xs font-extrabold text-indigo-900 uppercase tracking-widest flex items-center gap-1.5">
                      <span className="w-1.5 h-3 bg-teal-500 rounded" />
                      Profile
                    </h2>
                    <p className="text-[11.5px] text-slate-600 whitespace-pre-wrap">{summary}</p>
                  </div>
                ) : null;

              case 'workExperience':
                return workExperience.length > 0 ? (
                  <div key="workExperience" className="flex flex-col gap-4">
                    <h2 className="text-xs font-extrabold text-indigo-900 uppercase tracking-widest flex items-center gap-1.5">
                      <span className="w-1.5 h-3 bg-teal-500 rounded" />
                      Work Experience
                    </h2>
                    <div className="flex flex-col gap-5">
                      {workExperience.map((exp) => (
                        <div key={exp.id} className="flex flex-col gap-1 relative pl-4 border-l-2 border-slate-100 hover:border-teal-500 transition-colors">
                          <div className="absolute w-2.5 h-2.5 bg-white border-2 border-teal-500 rounded-full -left-[6px] top-[5px]" />
                          <div className="flex justify-between items-start flex-wrap gap-1">
                            <div>
                              <h3 className="font-extrabold text-[12px] text-slate-900">{exp.position}</h3>
                              <p className="text-[11px] font-semibold text-teal-600">{exp.company}</p>
                            </div>
                            <div className="text-[10px] text-slate-500 font-bold bg-slate-100 border border-slate-200/60 rounded px-1.5 py-0.5">
                              {exp.startDate} - {exp.current ? 'Present' : exp.endDate}
                            </div>
                          </div>
                          {exp.description && (
                            <p className="text-[11px] text-slate-600 whitespace-pre-wrap mt-1 leading-normal">{exp.description}</p>
                          )}
                        </div>
                      ))}
                    </div>
                  </div>
                ) : null;

              case 'projects':
                return projects.length > 0 ? (
                  <div key="projects" className="flex flex-col gap-4">
                    <h2 className="text-xs font-extrabold text-indigo-900 uppercase tracking-widest flex items-center gap-1.5">
                      <span className="w-1.5 h-3 bg-teal-500 rounded" />
                      Projects
                    </h2>
                    <div className="flex flex-col gap-4">
                      {projects.map((proj) => (
                        <div key={proj.id} className="flex flex-col gap-1 p-3 rounded-xl bg-slate-50 border border-slate-100">
                          <div className="flex justify-between items-baseline flex-wrap gap-1">
                            <h3 className="font-extrabold text-[12px] text-slate-900">{proj.name}</h3>
                            {(proj.url || proj.github) && (
                              <span className="text-[9.5px] text-indigo-600 font-bold">
                                {[proj.url, proj.github].filter(Boolean).join(' | ')}
                              </span>
                            )}
                          </div>
                          {proj.description && (
                            <p className="text-[11px] text-slate-600 whitespace-pre-wrap leading-normal mt-1">{proj.description}</p>
                          )}
                          {proj.technologies.length > 0 && (
                            <div className="flex flex-wrap gap-1 mt-2">
                              {proj.technologies.map((tech, idx) => (
                                <span key={idx} className="bg-teal-50 text-teal-700 font-bold px-1.5 py-0.5 rounded text-[9.5px]">
                                  {tech}
                                </span>
                              ))}
                            </div>
                          )}
                        </div>
                      ))}
                    </div>
                  </div>
                ) : null;

              default:
                return null;
            }
          }) : null}
        </div>

        {/* Right Column (Narrow) */}
        <div className="w-full md:w-1/3 flex flex-col gap-6">
          {sectionOrder ? sectionOrder.filter(id => rightColumnIds.includes(id)).map((sectionId) => {
            switch (sectionId) {
              case 'skills':
                return skills.length > 0 ? (
                  <div key="skills" className="flex flex-col gap-3">
                    <h2 className="text-xs font-extrabold text-indigo-900 uppercase tracking-widest flex items-center gap-1.5">
                      <span className="w-1.5 h-3 bg-indigo-500 rounded" />
                      Skills
                    </h2>
                    <div className="flex flex-wrap gap-1.5">
                      {skills.map((skill) => (
                        <div
                          key={skill.id}
                          className="flex items-center gap-1 bg-indigo-50 border border-indigo-100 rounded-lg px-2.5 py-1 text-indigo-900 text-[10.5px] font-bold"
                        >
                          <span>{skill.name}</span>
                          <span className="text-[9.5px] text-indigo-400">({skill.level}/5)</span>
                        </div>
                      ))}
                    </div>
                  </div>
                ) : null;

              case 'education':
                return education.length > 0 ? (
                  <div key="education" className="flex flex-col gap-3">
                    <h2 className="text-xs font-extrabold text-indigo-900 uppercase tracking-widest flex items-center gap-1.5">
                      <span className="w-1.5 h-3 bg-indigo-500 rounded" />
                      Education
                    </h2>
                    <div className="flex flex-col gap-3">
                      {education.map((edu) => (
                        <div key={edu.id} className="flex flex-col gap-1 border-l-2 border-indigo-100 pl-3">
                          <h3 className="font-extrabold text-[11px] text-slate-800">{edu.degree}</h3>
                          <p className="text-[10px] text-indigo-600 font-bold">{edu.school}</p>
                          <p className="text-[9.5px] text-slate-400 font-semibold">{edu.startDate} - {edu.endDate}</p>
                        </div>
                      ))}
                    </div>
                  </div>
                ) : null;

              case 'certifications':
                return certifications.length > 0 ? (
                  <div key="certifications" className="flex flex-col gap-3">
                    <h2 className="text-xs font-extrabold text-indigo-900 uppercase tracking-widest flex items-center gap-1.5">
                      <span className="w-1.5 h-3 bg-indigo-500 rounded" />
                      Certifications
                    </h2>
                    <div className="flex flex-col gap-2">
                      {certifications.map((cert) => (
                        <div key={cert.id} className="flex flex-col border border-slate-100 rounded-lg p-2 bg-slate-50/50">
                          <p className="font-bold text-slate-800 text-[11px]">{cert.name}</p>
                          <div className="flex justify-between items-center text-[9.5px] text-slate-400 font-semibold mt-1">
                            <span>{cert.issuer}</span>
                            <span>{cert.date}</span>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                ) : null;

              case 'languages':
                return languages.length > 0 ? (
                  <div key="languages" className="flex flex-col gap-3">
                    <h2 className="text-xs font-extrabold text-indigo-900 uppercase tracking-widest flex items-center gap-1.5">
                      <span className="w-1.5 h-3 bg-indigo-500 rounded" />
                      Languages
                    </h2>
                    <div className="flex flex-col gap-1.5 text-[10.5px]">
                      {languages.map((lang) => (
                        <div key={lang.id} className="flex justify-between items-center bg-slate-50 border border-slate-200/40 rounded-lg px-2 py-1">
                          <span className="font-bold text-slate-800">{lang.name}</span>
                          <span className="text-[9.5px] text-indigo-500 font-bold">{lang.proficiency}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                ) : null;

              default:
                return null;
            }
          }) : null}
        </div>
      </div>

      {/* Custom Sections (Full Width) */}
      {sectionOrder && sectionOrder.includes('customSections') && customSections.map((sec) => (
        <div key={sec.id} className="flex flex-col gap-3 mt-2">
          <h2 className="text-xs font-extrabold text-indigo-900 uppercase tracking-widest flex items-center gap-1.5">
            <span className="w-1.5 h-3 bg-teal-500 rounded" />
            {sec.title}
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {sec.items.map((item) => (
              <div key={item.id} className="flex flex-col gap-1 p-3 border border-slate-100 rounded-xl bg-slate-50/40 hover:bg-slate-50 transition-colors">
                <div className="flex justify-between items-start">
                  <div>
                    <h3 className="font-extrabold text-[12px] text-slate-900">{item.title}</h3>
                    {item.subtitle && <p className="text-[10px] text-teal-600 font-bold">{item.subtitle}</p>}
                  </div>
                  {item.date && <span className="text-[9.5px] text-slate-400 font-bold bg-white border border-slate-200/40 px-1.5 py-0.5 rounded">{item.date}</span>}
                </div>
                {item.description && (
                  <p className="text-[11px] text-slate-600 whitespace-pre-wrap leading-normal mt-1.5">{item.description}</p>
                )}
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}
