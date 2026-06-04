import React from 'react';
import { ResumeData } from '@/types/resume';
import { Mail, Phone, MapPin, Globe, Github, Linkedin, Award, Briefcase, GraduationCap, Code, Languages, FileText } from 'lucide-react';

interface TemplateProps {
  data: ResumeData;
  sectionOrder: string[];
}

export default function ModernTemplate({ data, sectionOrder }: TemplateProps) {
  const { personalInfo, summary, workExperience, education, skills, projects, certifications, languages, customSections } = data;

  return (
    <div className="w-full bg-white text-slate-800 p-8 shadow-sm flex flex-col md:flex-row gap-6 min-h-[1056px] text-xs leading-relaxed font-sans" id="resume-print-area">
      {/* Left Sidebar */}
      <div className="w-full md:w-1/3 flex flex-col gap-6 border-b md:border-b-0 md:border-r border-slate-200 pb-6 md:pb-0 md:pr-6">
        {/* Name & Title */}
        <div className="flex flex-col gap-2">
          {personalInfo.fullName && (
            <h1 className="text-2xl font-bold tracking-tight text-slate-900">{personalInfo.fullName}</h1>
          )}
          {personalInfo.title && (
            <p className="text-sm font-semibold text-indigo-600 uppercase tracking-wider">{personalInfo.title}</p>
          )}
        </div>

        {/* Contact Info */}
        <div className="flex flex-col gap-3">
          <h2 className="text-xs font-bold text-slate-900 uppercase border-b border-slate-200 pb-1 tracking-wider">Contact</h2>
          <div className="flex flex-col gap-2 text-[11px] text-slate-600">
            {personalInfo.email && (
              <div className="flex items-center gap-2">
                <Mail className="w-3.5 h-3.5 text-indigo-500 shrink-0" />
                <span className="break-all">{personalInfo.email}</span>
              </div>
            )}
            {personalInfo.phone && (
              <div className="flex items-center gap-2">
                <Phone className="w-3.5 h-3.5 text-indigo-500 shrink-0" />
                <span>{personalInfo.phone}</span>
              </div>
            )}
            {personalInfo.location && (
              <div className="flex items-center gap-2">
                <MapPin className="w-3.5 h-3.5 text-indigo-500 shrink-0" />
                <span>{personalInfo.location}</span>
              </div>
            )}
            {personalInfo.website && (
              <div className="flex items-center gap-2">
                <Globe className="w-3.5 h-3.5 text-indigo-500 shrink-0" />
                <span className="break-all">{personalInfo.website}</span>
              </div>
            )}
            {personalInfo.github && (
              <div className="flex items-center gap-2">
                <Github className="w-3.5 h-3.5 text-indigo-500 shrink-0" />
                <span className="break-all">{personalInfo.github}</span>
              </div>
            )}
            {personalInfo.linkedin && (
              <div className="flex items-center gap-2">
                <Linkedin className="w-3.5 h-3.5 text-indigo-500 shrink-0" />
                <span className="break-all">{personalInfo.linkedin}</span>
              </div>
            )}
          </div>
        </div>

        {/* Skills */}
        {skills.length > 0 && (
          <div className="flex flex-col gap-3">
            <h2 className="text-xs font-bold text-slate-900 uppercase border-b border-slate-200 pb-1 tracking-wider">Skills</h2>
            <div className="flex flex-col gap-2">
              {skills.map((skill) => (
                <div key={skill.id} className="flex flex-col gap-1">
                  <div className="flex justify-between items-center text-[11px]">
                    <span className="font-medium text-slate-700">{skill.name}</span>
                    <span className="text-[10px] text-slate-400">Level {skill.level}/5</span>
                  </div>
                  <div className="w-full bg-slate-100 h-1.5 rounded-full overflow-hidden">
                    <div
                      className="bg-indigo-600 h-full rounded-full"
                      style={{ width: `${(skill.level / 5) * 100}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Languages */}
        {languages.length > 0 && (
          <div className="flex flex-col gap-3">
            <h2 className="text-xs font-bold text-slate-900 uppercase border-b border-slate-200 pb-1 tracking-wider">Languages</h2>
            <div className="flex flex-col gap-1.5 text-[11px] text-slate-600">
              {languages.map((lang) => (
                <div key={lang.id} className="flex justify-between items-center">
                  <span className="font-medium text-slate-700">{lang.name}</span>
                  <span className="text-[10px] text-slate-400 italic">{lang.proficiency}</span>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Right Column */}
      <div className="w-full md:w-2/3 flex flex-col gap-6">
        {sectionOrder ? sectionOrder.map((sectionId) => {
          switch (sectionId) {
            case 'summary':
              return summary ? (
                <div key="summary" className="flex flex-col gap-2">
                  <h2 className="text-sm font-bold text-slate-900 uppercase flex items-center gap-2 border-b border-slate-200 pb-1 tracking-wider">
                    <FileText className="w-4 h-4 text-indigo-600" />
                    Summary
                  </h2>
                  <p className="text-[11.5px] text-slate-600 whitespace-pre-wrap">{summary}</p>
                </div>
              ) : null;

            case 'workExperience':
              return workExperience.length > 0 ? (
                <div key="workExperience" className="flex flex-col gap-3">
                  <h2 className="text-sm font-bold text-slate-900 uppercase flex items-center gap-2 border-b border-slate-200 pb-1 tracking-wider">
                    <Briefcase className="w-4 h-4 text-indigo-600" />
                    Work Experience
                  </h2>
                  <div className="flex flex-col gap-4">
                    {workExperience.map((exp) => (
                      <div key={exp.id} className="flex flex-col gap-1">
                        <div className="flex justify-between items-start flex-wrap gap-1">
                          <div>
                            <h3 className="font-bold text-[12px] text-slate-900">{exp.position}</h3>
                            <p className="text-[11px] font-medium text-slate-600">{exp.company} {exp.location && `| ${exp.location}`}</p>
                          </div>
                          <span className="text-[10px] text-slate-500 font-medium">
                            {exp.startDate} - {exp.current ? 'Present' : exp.endDate}
                          </span>
                        </div>
                        {exp.description && (
                          <p className="text-[11px] text-slate-600 whitespace-pre-wrap mt-1 leading-normal">{exp.description}</p>
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              ) : null;

            case 'education':
              return education.length > 0 ? (
                <div key="education" className="flex flex-col gap-3">
                  <h2 className="text-sm font-bold text-slate-900 uppercase flex items-center gap-2 border-b border-slate-200 pb-1 tracking-wider">
                    <GraduationCap className="w-4 h-4 text-indigo-600" />
                    Education
                  </h2>
                  <div className="flex flex-col gap-3">
                    {education.map((edu) => (
                      <div key={edu.id} className="flex flex-col gap-1">
                        <div className="flex justify-between items-start flex-wrap gap-1">
                          <div>
                            <h3 className="font-bold text-[12px] text-slate-900">{edu.degree} in {edu.fieldOfStudy}</h3>
                            <p className="text-[11px] font-medium text-slate-600">{edu.school} {edu.location && `| ${edu.location}`}</p>
                          </div>
                          <span className="text-[10px] text-slate-500 font-medium">
                            {edu.startDate} - {edu.current ? 'Present' : edu.endDate}
                          </span>
                        </div>
                        {edu.description && (
                          <p className="text-[11px] text-slate-600 whitespace-pre-wrap mt-0.5 leading-normal">{edu.description}</p>
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              ) : null;

            case 'projects':
              return projects.length > 0 ? (
                <div key="projects" className="flex flex-col gap-3">
                  <h2 className="text-sm font-bold text-slate-900 uppercase flex items-center gap-2 border-b border-slate-200 pb-1 tracking-wider">
                    <Code className="w-4 h-4 text-indigo-600" />
                    Projects
                  </h2>
                  <div className="flex flex-col gap-3">
                    {projects.map((proj) => (
                      <div key={proj.id} className="flex flex-col gap-1">
                        <div className="flex justify-between items-start flex-wrap gap-1">
                          <h3 className="font-bold text-[12px] text-slate-900 flex items-center gap-1.5">
                            {proj.name}
                            {(proj.url || proj.github) && (
                              <span className="text-[10px] text-indigo-500 font-normal">
                                ({[proj.url, proj.github].filter(Boolean).join(' | ')})
                              </span>
                            )}
                          </h3>
                        </div>
                        {proj.description && (
                          <p className="text-[11px] text-slate-600 whitespace-pre-wrap leading-normal">{proj.description}</p>
                        )}
                        {proj.technologies.length > 0 && (
                          <div className="flex flex-wrap gap-1 mt-1">
                            {proj.technologies.map((tech, idx) => (
                              <span key={idx} className="bg-slate-100 text-slate-700 px-1.5 py-0.5 rounded text-[9.5px] font-medium border border-slate-200">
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

            case 'certifications':
              return certifications.length > 0 ? (
                <div key="certifications" className="flex flex-col gap-3">
                  <h2 className="text-sm font-bold text-slate-900 uppercase flex items-center gap-2 border-b border-slate-200 pb-1 tracking-wider">
                    <Award className="w-4 h-4 text-indigo-600" />
                    Certifications
                  </h2>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-[11px] text-slate-600">
                    {certifications.map((cert) => (
                      <div key={cert.id} className="flex justify-between items-start border border-slate-100 rounded-lg p-2 bg-slate-50">
                        <div>
                          <p className="font-bold text-slate-800 text-[11.5px]">{cert.name}</p>
                          <p className="text-[10px] text-slate-500">{cert.issuer}</p>
                        </div>
                        <span className="text-[9.5px] text-slate-400 font-medium shrink-0 ml-2">{cert.date}</span>
                      </div>
                    ))}
                  </div>
                </div>
              ) : null;

            case 'customSections':
              return customSections.map((sec) => (
                <div key={sec.id} className="flex flex-col gap-3">
                  <h2 className="text-sm font-bold text-slate-900 uppercase flex items-center gap-2 border-b border-slate-200 pb-1 tracking-wider">
                    <FileText className="w-4 h-4 text-indigo-600" />
                    {sec.title}
                  </h2>
                  <div className="flex flex-col gap-3">
                    {sec.items.map((item) => (
                      <div key={item.id} className="flex flex-col gap-1">
                        <div className="flex justify-between items-start flex-wrap gap-1">
                          <div>
                            <h3 className="font-bold text-[12px] text-slate-900">{item.title}</h3>
                            {item.subtitle && <p className="text-[11px] font-medium text-slate-600">{item.subtitle}</p>}
                          </div>
                          {item.date && <span className="text-[10px] text-slate-500 font-medium">{item.date}</span>}
                        </div>
                        {item.description && (
                          <p className="text-[11px] text-slate-600 whitespace-pre-wrap leading-normal mt-0.5">{item.description}</p>
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              ));

            default:
              return null;
          }
        }) : null}
      </div>
    </div>
  );
}
