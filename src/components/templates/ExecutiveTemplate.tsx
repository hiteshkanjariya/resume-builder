import React from 'react';
import { ResumeData } from '@/types/resume';

interface TemplateProps {
  data: ResumeData;
  sectionOrder: string[];
}

export default function ExecutiveTemplate({ data, sectionOrder }: TemplateProps) {
  const { personalInfo, summary, workExperience, education, skills, projects, certifications, languages, customSections } = data;

  const contactItems = [
    personalInfo.email,
    personalInfo.phone,
    personalInfo.location,
    personalInfo.website,
    personalInfo.github,
    personalInfo.linkedin,
  ].filter(Boolean);

  return (
    <div className="w-full bg-white text-slate-800 p-10 shadow-sm flex flex-col gap-6 min-h-[1056px] text-xs leading-relaxed font-serif" id="resume-print-area">
      {/* Centered Header */}
      <div className="flex flex-col items-center text-center gap-1.5 border-b-2 border-slate-900 pb-4">
        {personalInfo.fullName && (
          <h1 className="text-3xl font-bold tracking-wide text-slate-900">{personalInfo.fullName}</h1>
        )}
        {personalInfo.title && (
          <p className="text-xs font-semibold uppercase tracking-widest text-slate-600 italic">{personalInfo.title}</p>
        )}
        {contactItems.length > 0 && (
          <div className="flex flex-wrap justify-center gap-x-3 gap-y-1 text-[11px] text-slate-500 mt-1 max-w-2xl font-sans">
            {contactItems.map((item, idx) => (
              <span key={idx} className="flex items-center gap-1.5">
                {idx > 0 && <span className="text-slate-300">•</span>}
                <span>{item}</span>
              </span>
            ))}
          </div>
        )}
      </div>

      {/* Dynamic Sections Based on SectionOrder */}
      {sectionOrder ? sectionOrder.map((sectionId) => {
        switch (sectionId) {
          case 'summary':
            return summary ? (
              <div key="summary" className="flex flex-col gap-2">
                <h2 className="text-xs font-bold text-slate-900 uppercase tracking-widest border-b border-slate-300 pb-0.5">Professional Summary</h2>
                <p className="text-[11.5px] text-slate-600 whitespace-pre-wrap leading-normal italic">{summary}</p>
              </div>
            ) : null;

          case 'workExperience':
            return workExperience.length > 0 ? (
              <div key="workExperience" className="flex flex-col gap-3">
                <h2 className="text-xs font-bold text-slate-900 uppercase tracking-widest border-b border-slate-300 pb-0.5">Professional Experience</h2>
                <div className="flex flex-col gap-4">
                  {workExperience.map((exp) => (
                    <div key={exp.id} className="flex flex-col gap-1">
                      <div className="flex justify-between items-baseline font-sans">
                        <h3 className="font-bold text-[12px] text-slate-900 font-serif">{exp.position}</h3>
                        <span className="text-[10px] text-slate-500 italic">
                          {exp.startDate} – {exp.current ? 'Present' : exp.endDate}
                        </span>
                      </div>
                      <div className="flex justify-between items-baseline text-[11px] text-slate-600 italic">
                        <span>{exp.company}</span>
                        {exp.location && <span>{exp.location}</span>}
                      </div>
                      {exp.description && (
                        <p className="text-[11px] text-slate-600 whitespace-pre-wrap mt-1 leading-normal pl-3 border-l border-slate-100">{exp.description}</p>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            ) : null;

          case 'education':
            return education.length > 0 ? (
              <div key="education" className="flex flex-col gap-3">
                <h2 className="text-xs font-bold text-slate-900 uppercase tracking-widest border-b border-slate-300 pb-0.5">Education</h2>
                <div className="flex flex-col gap-3">
                  {education.map((edu) => (
                    <div key={edu.id} className="flex flex-col gap-1">
                      <div className="flex justify-between items-baseline font-sans">
                        <h3 className="font-bold text-[12px] text-slate-900 font-serif">{edu.degree} in {edu.fieldOfStudy}</h3>
                        <span className="text-[10px] text-slate-500 italic">
                          {edu.startDate} – {edu.current ? 'Present' : edu.endDate}
                        </span>
                      </div>
                      <div className="flex justify-between items-baseline text-[11px] text-slate-600 italic">
                        <span>{edu.school}</span>
                        {edu.location && <span>{edu.location}</span>}
                      </div>
                      {edu.description && (
                        <p className="text-[11px] text-slate-600 whitespace-pre-wrap mt-0.5 leading-normal pl-3 border-l border-slate-100">{edu.description}</p>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            ) : null;

          case 'skills':
            return skills.length > 0 ? (
              <div key="skills" className="flex flex-col gap-2">
                <h2 className="text-xs font-bold text-slate-900 uppercase tracking-widest border-b border-slate-300 pb-0.5">Areas of Expertise</h2>
                <div className="flex flex-wrap gap-x-4 gap-y-1.5 text-[11.5px] text-slate-600 mt-1">
                  {skills.map((skill) => (
                    <span key={skill.id} className="flex items-center gap-1">
                      <span className="text-slate-400 font-sans">•</span>
                      <strong>{skill.name}</strong> <span className="text-slate-400 text-[10px]">(Level {skill.level})</span>
                    </span>
                  ))}
                </div>
              </div>
            ) : null;

          case 'projects':
            return projects.length > 0 ? (
              <div key="projects" className="flex flex-col gap-3">
                <h2 className="text-xs font-bold text-slate-900 uppercase tracking-widest border-b border-slate-300 pb-0.5">Key Projects</h2>
                <div className="flex flex-col gap-3">
                  {projects.map((proj) => (
                    <div key={proj.id} className="flex flex-col gap-1">
                      <div className="flex justify-between items-baseline">
                        <h3 className="font-bold text-[12px] text-slate-900">{proj.name}</h3>
                        {(proj.url || proj.github) && (
                          <span className="text-[10px] text-indigo-600 italic font-sans">
                            {[proj.url, proj.github].filter(Boolean).join(' | ')}
                          </span>
                        )}
                      </div>
                      {proj.description && (
                        <p className="text-[11px] text-slate-600 whitespace-pre-wrap leading-normal pl-3 border-l border-slate-100">{proj.description}</p>
                      )}
                      {proj.technologies.length > 0 && (
                        <p className="text-[10.5px] text-slate-500 font-sans mt-0.5">
                          <span className="font-serif italic text-slate-400">Technologies:</span> {proj.technologies.join(', ')}
                        </p>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            ) : null;

          case 'certifications':
            return certifications.length > 0 ? (
              <div key="certifications" className="flex flex-col gap-2">
                <h2 className="text-xs font-bold text-slate-900 uppercase tracking-widest border-b border-slate-300 pb-0.5">Certifications</h2>
                <div className="flex flex-col gap-1.5 text-[11px]">
                  {certifications.map((cert) => (
                    <div key={cert.id} className="flex justify-between items-baseline text-slate-600">
                      <div>
                        <strong className="text-slate-800">{cert.name}</strong>
                        <span className="text-slate-400 font-sans"> – </span>
                        <span className="italic">{cert.issuer}</span>
                      </div>
                      <span className="text-[9.5px] text-slate-400 italic ml-2">{cert.date}</span>
                    </div>
                  ))}
                </div>
              </div>
            ) : null;

          case 'languages':
            return languages.length > 0 ? (
              <div key="languages" className="flex flex-col gap-2">
                <h2 className="text-xs font-bold text-slate-900 uppercase tracking-widest border-b border-slate-300 pb-0.5">Languages</h2>
                <div className="flex flex-col gap-1.5 text-[11px]">
                  {languages.map((lang) => (
                    <div key={lang.id} className="flex justify-between items-baseline text-slate-600">
                      <span className="font-bold text-slate-800">{lang.name}</span>
                      <span className="text-[10px] text-slate-400 italic font-sans">{lang.proficiency}</span>
                    </div>
                  ))}
                </div>
              </div>
            ) : null;

          case 'customSections':
            return customSections.map((sec) => (
              <div key={sec.id} className="flex flex-col gap-3">
                <h2 className="text-xs font-bold text-slate-900 uppercase tracking-widest border-b border-slate-300 pb-0.5">{sec.title}</h2>
                <div className="flex flex-col gap-3">
                  {sec.items.map((item) => (
                    <div key={item.id} className="flex flex-col gap-1">
                      <div className="flex justify-between items-baseline">
                        <div>
                          <h3 className="font-bold text-[12px] text-slate-900">{item.title}</h3>
                          {item.subtitle && <p className="text-[11px] text-slate-500 italic">{item.subtitle}</p>}
                        </div>
                        {item.date && <span className="text-[10px] text-slate-400 italic">{item.date}</span>}
                      </div>
                      {item.description && (
                        <p className="text-[11px] text-slate-600 whitespace-pre-wrap leading-normal pl-3 border-l border-slate-100 mt-0.5">{item.description}</p>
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
