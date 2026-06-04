'use client';

import React, { useState } from 'react';
import { useResumeStore } from '@/store/useResumeStore';
import { generateSummarySuggestions } from '@/lib/summarySuggestions';
import { useToast } from '@/hooks/useToast';
import { Sparkles, Check, RefreshCw } from 'lucide-react';

export default function SummaryForm() {
  const { resumeData, updateSummary } = useResumeStore();
  const { summary, personalInfo, skills } = resumeData;
  const { success } = useToast();

  // Assistant state
  const [showAssistant, setShowAssistant] = useState(false);
  const [jobTitle, setJobTitle] = useState(personalInfo.title || '');
  const [yearsOfExperience, setYearsOfExperience] = useState(5);
  const [industry, setIndustry] = useState('');
  const [skillsInput, setSkillsInput] = useState(
    skills.map((s) => s.name).join(', ')
  );
  const [suggestions, setSuggestions] = useState<string[]>([]);

  const handleGenerate = () => {
    const skillsArray = skillsInput
      .split(',')
      .map((s) => s.trim())
      .filter(Boolean);

    const generated = generateSummarySuggestions({
      jobTitle,
      yearsOfExperience,
      skills: skillsArray,
      industry,
    });
    setSuggestions(generated);
  };

  const handleInsert = (text: string) => {
    updateSummary(text);
    success('Professional summary updated!');
    setShowAssistant(false);
  };

  return (
    <div className="flex flex-col gap-4">
      <div className="flex justify-between items-start flex-wrap gap-2">
        <div>
          <h2 className="text-lg font-bold text-slate-800">Professional Summary</h2>
          <p className="text-xs text-slate-500">
            Write a short and impactful summary of your career and skills.
          </p>
        </div>
        <button
          onClick={() => {
            setShowAssistant(!showAssistant);
            // Pre-fill fields from current state if assistant is opened
            if (!showAssistant) {
              setJobTitle(personalInfo.title || '');
              setSkillsInput(skills.map((s) => s.name).join(', '));
            }
          }}
          className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold bg-indigo-50 text-indigo-600 rounded-xl hover:bg-indigo-100 transition-colors border border-indigo-100"
        >
          <Sparkles className="w-3.5 h-3.5" />
          {showAssistant ? 'Hide Assistant' : 'Summary Assistant'}
        </button>
      </div>

      {showAssistant && (
        <div className="bg-slate-50 border border-slate-200/80 rounded-2xl p-4 flex flex-col gap-3.5 animate-fade-in">
          <div className="flex items-center gap-1.5">
            <Sparkles className="w-4 h-4 text-indigo-500" />
            <h3 className="text-xs font-bold uppercase tracking-wider text-slate-700">
              Professional Summary Assistant
            </h3>
          </div>
          <p className="text-[11px] text-slate-500">
            Provide details below to generate professional summaries styled for your background.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mt-1">
            <div className="flex flex-col gap-1">
              <label className="text-[10px] font-bold text-slate-500 uppercase">Job Title</label>
              <input
                type="text"
                value={jobTitle}
                onChange={(e) => setJobTitle(e.target.value)}
                placeholder="e.g. Senior Software Engineer"
                className="px-3 py-1.5 text-xs rounded-lg border border-slate-250 bg-white"
              />
            </div>
            <div className="flex flex-col gap-1">
              <label className="text-[10px] font-bold text-slate-500 uppercase">Years of Experience</label>
              <input
                type="number"
                value={yearsOfExperience}
                onChange={(e) => setYearsOfExperience(Number(e.target.value))}
                min="0"
                placeholder="e.g. 5"
                className="px-3 py-1.5 text-xs rounded-lg border border-slate-250 bg-white"
              />
            </div>
            <div className="flex flex-col gap-1">
              <label className="text-[10px] font-bold text-slate-500 uppercase">Industry</label>
              <input
                type="text"
                value={industry}
                onChange={(e) => setIndustry(e.target.value)}
                placeholder="e.g. FinTech, E-commerce"
                className="px-3 py-1.5 text-xs rounded-lg border border-slate-250 bg-white"
              />
            </div>
            <div className="flex flex-col gap-1">
              <label className="text-[10px] font-bold text-slate-500 uppercase">Key Skills (comma separated)</label>
              <input
                type="text"
                value={skillsInput}
                onChange={(e) => setSkillsInput(e.target.value)}
                placeholder="e.g. React, Next.js, Cloud Architectures"
                className="px-3 py-1.5 text-xs rounded-lg border border-slate-250 bg-white"
              />
            </div>
          </div>

          <button
            onClick={handleGenerate}
            className="flex justify-center items-center gap-1.5 w-full py-2 bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold rounded-xl transition-all shadow-md shadow-indigo-600/10"
          >
            <RefreshCw className="w-3.5 h-3.5" />
            Generate Suggestions
          </button>

          {suggestions.length > 0 && (
            <div className="flex flex-col gap-3 mt-2 border-t border-slate-200/60 pt-3">
              <p className="text-[10px] font-bold uppercase tracking-wider text-slate-500">Suggestions:</p>
              {suggestions.map((text, idx) => {
                const labels = ['Executive / Professional Style', 'Results-Driven / Technical Style', 'Creative / Collaborative Style'];
                return (
                  <div
                    key={idx}
                    className="border border-slate-200 bg-white p-3 rounded-xl flex flex-col gap-2 shadow-sm hover:border-slate-350 transition-all"
                  >
                    <div className="flex justify-between items-center">
                      <span className="text-[10px] font-extrabold text-indigo-600 uppercase tracking-wide">
                        {labels[idx]}
                      </span>
                      <button
                        onClick={() => handleInsert(text)}
                        className="flex items-center gap-1 text-[10px] font-bold text-emerald-600 hover:text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-lg border border-emerald-100"
                      >
                        <Check className="w-3 h-3" />
                        Use This
                      </button>
                    </div>
                    <p className="text-xs text-slate-600 italic leading-relaxed">{text}</p>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      )}

      <div className="flex flex-col gap-1.5 mt-2">
        <label className="text-xs font-semibold text-slate-600">Professional Summary Text</label>
        <textarea
          rows={6}
          value={summary || ''}
          onChange={(e) => updateSummary(e.target.value)}
          placeholder="Write summary here..."
          className="w-full px-3.5 py-2.5 text-sm rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-600 transition-all bg-white text-slate-850 resize-y leading-relaxed"
        />
      </div>
    </div>
  );
}
