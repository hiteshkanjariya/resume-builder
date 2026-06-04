'use client';

import React, { useState } from 'react';
import { useResumeStore } from '@/store/useResumeStore';
import { GripVertical, ArrowUp, ArrowDown } from 'lucide-react';
import { useToast } from '@/hooks/useToast';

const sectionLabels: Record<string, string> = {
  personalInfo: 'Personal Information (Always at top)',
  summary: 'Professional Summary',
  workExperience: 'Work Experience',
  education: 'Education',
  skills: 'Skills',
  projects: 'Projects',
  certifications: 'Certifications',
  languages: 'Languages',
  customSections: 'Custom Sections',
};

export default function SectionOrderForm() {
  const { sectionOrder, reorderSections } = useResumeStore();
  const { success } = useToast();
  const [draggedIndex, setDraggedIndex] = useState<number | null>(null);

  // We filter out personalInfo since it usually must stay at the top, or keep it in the list but disable dragging.
  // Let's allow rearranging everything except personalInfo, or just let them rearrange everything!
  // Keeping personalInfo at the very top is a standard resume constraint, but let's let them drag anything.
  const handleDragStart = (e: React.DragEvent, index: number) => {
    setDraggedIndex(index);
    e.dataTransfer.effectAllowed = 'move';
  };

  const handleDrop = (e: React.DragEvent, index: number) => {
    e.preventDefault();
    if (draggedIndex !== null && draggedIndex !== index) {
      reorderSections(draggedIndex, index);
      success('Reordered sections layout.');
    }
    setDraggedIndex(null);
  };

  const handleMoveUp = (index: number) => {
    if (index > 0) reorderSections(index, index - 1);
  };

  const handleMoveDown = (index: number) => {
    if (index < sectionOrder.length - 1) reorderSections(index, index + 1);
  };

  return (
    <div className="flex flex-col gap-4">
      <div>
        <h2 className="text-lg font-bold text-slate-800">Section Layout Order</h2>
        <p className="text-xs text-slate-500">
          Drag and drop sections to rearrange the layout order in your PDF / Preview.
        </p>
      </div>

      <div className="flex flex-col gap-2 mt-2">
        {sectionOrder.map((sectionId, idx) => {
          const label = sectionLabels[sectionId] || sectionId;
          const isPersonalInfo = sectionId === 'personalInfo';

          return (
            <div
              key={sectionId}
              draggable={!isPersonalInfo}
              onDragStart={(e) => !isPersonalInfo && handleDragStart(e, idx)}
              onDragOver={(e) => !isPersonalInfo && e.preventDefault()}
              onDrop={(e) => !isPersonalInfo && handleDrop(e, idx)}
              className={`flex items-center justify-between p-3.5 bg-white border border-slate-205 rounded-2xl shadow-sm transition-all ${
                isPersonalInfo ? 'opacity-90 bg-slate-50/50 border-dashed border-slate-200' : 'hover:border-slate-300'
              } ${draggedIndex === idx ? 'opacity-40 border-indigo-400' : ''}`}
            >
              <div className="flex items-center gap-3">
                {!isPersonalInfo ? (
                  <div className="cursor-grab active:cursor-grabbing text-slate-400 p-0.5 hover:text-slate-600 shrink-0">
                    <GripVertical className="w-4 h-4" />
                  </div>
                ) : (
                  <div className="w-5" />
                )}
                <span className={`text-xs font-semibold ${isPersonalInfo ? 'text-slate-500 italic' : 'text-slate-850'}`}>
                  {label}
                </span>
              </div>

              {!isPersonalInfo && (
                <div className="flex items-center gap-0.5 shrink-0">
                  <button
                    onClick={() => handleMoveUp(idx)}
                    disabled={idx <= 1} // Index 0 is personalInfo usually, let's keep personalInfo at 0
                    className="p-1 text-slate-400 hover:text-slate-700 disabled:opacity-30 rounded-lg hover:bg-slate-50 transition-colors"
                  >
                    <ArrowUp className="w-3.5 h-3.5" />
                  </button>
                  <button
                    onClick={() => handleMoveDown(idx)}
                    disabled={idx === sectionOrder.length - 1}
                    className="p-1 text-slate-400 hover:text-slate-700 disabled:opacity-30 rounded-lg hover:bg-slate-50 transition-colors"
                  >
                    <ArrowDown className="w-3.5 h-3.5" />
                  </button>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
