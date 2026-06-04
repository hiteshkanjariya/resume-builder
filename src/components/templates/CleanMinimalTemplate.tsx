import React from 'react';
import { ResumeData } from '@/types/resume';

interface TemplateProps {
  data: ResumeData;
  sectionOrder: string[];
}

export default function CleanMinimalTemplate({ data, sectionOrder }: TemplateProps) {
  const { personalInfo, summary, workExperience, education, skills, projects, certifications, languages, customSections } = data;

  return (
    <div className="w-full bg-white text-zinc-800 p-8 shadow-sm flex flex-col gap-6 min-h-[1056px] text-xs leading-relaxed font-sans" id="resume-print-area">
      {/* Top Header */}
      <div className="flex flex-col md:flex-row md:justify-between md:items-start gap-4 border-b border-zinc-200 pb-5">
        <div className="flex flex-col gap-1">
          {personalInfo.fullName && (
            <h1 className="text-2xl font-bold tracking-tight text-zinc-900">{personalInfo.fullName}</h1>
          )}
          {personalInfo.title && (
            <p className="text-xs font-mono text-zinc-500 uppercase">{personalInfo.title}</p>
          )}
        </div>
        <div className="grid grid-cols-2 gap-x-4 gap-y-1 text-[11px] text-zinc-500 font-mono">
          {personalInfo.email && <p>email: {personalInfo.email}</p>}
          {personalInfo.phone && <p>phone: {personalInfo.phone}</p>}
          {personalInfo.location && <p>loc: {personalInfo.location}</p>}
          {personalInfo.website && <p>web: {personalInfo.website}</p>}
          {personalInfo.github && <p>gh: {personalInfo.github}</p>}
          {personalInfo.linkedin && <p>in: {personalInfo.linkedin}</p>}
        </div>
      </div>

      {/* Dynamic Sections Based on SectionOrder */}
      {sectionOrder ? sectionOrder.map((sectionId) => {
        switch (sectionId) {
          case 'summary':
            return summary ? (
              <div key="summary" className="flex flex-col gap-2">
                <p className="text-[10px] font-mono uppercase tracking-widest text-zinc-400">// profile</p>
                <p className="text-[11px] text-zinc-600 whitespace-pre-wrap">{summary}</p>
              </div>
            ) : null;

          case 'workExperience':
            return workExperience.length > 0 ? (
              <div key="workExperience" className="flex flex-col gap-3">
                <p className="text-[10px] font-mono uppercase tracking-widest text-zinc-400">// experience</p>
                <div className="flex flex-col gap-4">
                  {workExperience.map((exp) => (
                    <div key={exp.id} className="flex flex-col gap-1 border-l border-zinc-100 pl-4 relative">
                      <div className="absolute w-1.5 h-1.5 bg-zinc-300 rounded-full -left-[3.5px] top-[5px]" />
                      <div className="flex justify-between items-baseline flex-wrap">
                        <h3 className="font-bold text-[12px] text-zinc-950">{exp.position}</h3>
                        <span className="text-[10px] font-mono text-zinc-400">
                          {exp.startDate} - {exp.current ? 'Present' : exp.endDate}
                        </span>
                      </div>
                      <p className="text-[11px] font-medium text-zinc-500">
                        {exp.company} {exp.location && `| ${exp.location}`}
                      </p>
                      {exp.description && (
                        <p className="text-[11px] text-zinc-600 whitespace-pre-wrap mt-1 leading-normal">{exp.description}</p>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            ) : null;

          case 'education':
            return education.length > 0 ? (
              <div key="education" className="flex flex-col gap-3">
                <p className="text-[10px] font-mono uppercase tracking-widest text-zinc-400">// education</p>
                <div className="flex flex-col gap-3">
                  {education.map((edu) => (
                    <div key={edu.id} className="flex flex-col gap-1 border-l border-zinc-100 pl-4 relative">
                      <div className="absolute w-1.5 h-1.5 bg-zinc-300 rounded-full -left-[3.5px] top-[5px]" />
                      <div className="flex justify-between items-baseline flex-wrap">
                        <h3 className="font-bold text-[11.5px] text-zinc-955">{edu.degree} in {edu.fieldOfStudy}</h3>
                        <span className="text-[10px] font-mono text-zinc-400">
                          {edu.startDate} - {edu.current ? 'Present' : edu.endDate}
                        </span>
                      </div>
                      <p className="text-[11px] font-medium text-zinc-500">
                        {edu.school} {edu.location && `| ${edu.location}`}
                      </p>
                      {edu.description && (
                        <p className="text-[11px] text-zinc-600 whitespace-pre-wrap mt-0.5 leading-normal">{edu.description}</p>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            ) : null;

          case 'projects':
            return projects.length > 0 ? (
              <div key="projects" className="flex flex-col gap-3">
                <p className="text-[10px] font-mono uppercase tracking-widest text-zinc-400">// projects</p>
                <div className="flex flex-col gap-3">
                  {projects.map((proj) => (
                    <div key={proj.id} className="flex flex-col gap-1">
                      <div className="flex justify-between items-baseline">
                        <h3 className="font-bold text-[12px] text-zinc-955">{proj.name}</h3>
                        {(proj.url || proj.github) && (
                          <span className="text-[10px] font-mono text-zinc-400">
                            {[proj.url, proj.github].filter(Boolean).join(' | ')}
                          </span>
                        )}
                      </div>
                      {proj.description && (
                        <p className="text-[11px] text-zinc-600 whitespace-pre-wrap leading-normal">{proj.description}</p>
                      )}
                      {proj.technologies.length > 0 && (
                        <div className="flex flex-wrap gap-1 mt-1 font-mono">
                          {proj.technologies.map((tech, idx) => (
                            <span key={idx} className="bg-zinc-50 text-zinc-600 px-1.5 py-0.5 border border-zinc-200 rounded text-[9px]">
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

          case 'skills':
            return skills.length > 0 ? (
              <div key="skills" className="flex flex-col gap-2">
                <p className="text-[10px] font-mono uppercase tracking-widest text-zinc-400">// skills</p>
                <div className="flex flex-wrap gap-1.5 mt-1 font-mono">
                  {skills.map((skill) => (
                    <span key={skill.id} className="bg-zinc-100 text-zinc-700 border border-zinc-200/60 px-2 py-0.5 rounded text-[10px]">
                      {skill.name} ({skill.level}/5)
                    </span>
                  ))}
                </div>
              </div>
            ) : null;

          case 'certifications':
            return certifications.length > 0 ? (
              <div key="certifications" className="flex flex-col gap-2">
                <p className="text-[10px] font-mono uppercase tracking-widest text-zinc-400">// certifications</p>
                <div className="flex flex-col gap-1">
                  {certifications.map((cert) => (
                    <div key={cert.id} className="flex justify-between items-baseline text-[11px] text-zinc-600">
                      <span className="font-medium text-zinc-800">{cert.name} ({cert.issuer})</span>
                      <span className="text-[9.5px] font-mono text-zinc-400 shrink-0 ml-2">{cert.date}</span>
                    </div>
                  ))}
                </div>
              </div>
            ) : null;

          case 'languages':
            return languages.length > 0 ? (
              <div key="languages" className="flex flex-col gap-2">
                <p className="text-[10px] font-mono uppercase tracking-widest text-zinc-400">// languages</p>
                <div className="flex flex-col gap-1">
                  {languages.map((lang) => (
                    <div key={lang.id} className="flex justify-between items-baseline text-[11px] text-zinc-600">
                      <span className="font-medium text-zinc-800">{lang.name}</span>
                      <span className="text-[10px] font-mono text-zinc-400">{lang.proficiency}</span>
                    </div>
                  ))}
                </div>
              </div>
            ) : null;

          case 'customSections':
            return customSections.map((sec) => (
              <div key={sec.id} className="flex flex-col gap-3">
                <p className="text-[10px] font-mono uppercase tracking-widest text-zinc-400">// {sec.title.toLowerCase()}</p>
                <div className="flex flex-col gap-3">
                  {sec.items.map((item) => (
                    <div key={item.id} className="flex flex-col gap-1">
                      <div className="flex justify-between items-baseline">
                        <div>
                          <h3 className="font-bold text-[12px] text-zinc-950">{item.title}</h3>
                          {item.subtitle && <p className="text-[11px] text-zinc-500 font-medium">{item.subtitle}</p>}
                        </div>
                        {item.date && <span className="text-[10px] font-mono text-zinc-400">{item.date}</span>}
                      </div>
                      {item.description && (
                        <p className="text-[11px] text-zinc-600 whitespace-pre-wrap leading-normal mt-0.5">{item.description}</p>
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
  );
}
