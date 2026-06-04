'use client';

import React, { useState } from 'react';
import { useResumeStore } from '@/store/useResumeStore';
import { Plus, Trash2, ArrowUp, ArrowDown, GripVertical } from 'lucide-react';
import { useToast } from '@/hooks/useToast';

export default function SkillsForm() {
  const { resumeData, addSkill, updateSkill, deleteSkill, reorderSkills } = useResumeStore();
  const { skills } = resumeData;
  const { success, warning } = useToast();

  const [draggedIndex, setDraggedIndex] = useState<number | null>(null);

  const handleDragStart = (e: React.DragEvent, index: number) => {
    setDraggedIndex(index);
    e.dataTransfer.effectAllowed = 'move';
  };

  const handleDrop = (e: React.DragEvent, index: number) => {
    e.preventDefault();
    if (draggedIndex !== null && draggedIndex !== index) {
      reorderSkills(draggedIndex, index);
      success('Reordered skills list.');
    }
    setDraggedIndex(null);
  };

  const handleMoveUp = (index: number) => {
    if (index > 0) reorderSkills(index, index - 1);
  };

  const handleMoveDown = (index: number) => {
    if (index < skills.length - 1) reorderSkills(index, index + 1);
  };

  return (
    <div className="flex flex-col gap-4">
      <div className="flex justify-between items-start flex-wrap gap-2">
        <div>
          <h2 className="text-lg font-bold text-slate-800">Skills</h2>
          <p className="text-xs text-slate-500">
            List your technical strengths and rate your proficiency from 1 to 5.
          </p>
        </div>
        <button
          onClick={() => {
            addSkill();
            success('Added new skill.');
          }}
          className="flex items-center gap-1 px-3 py-2 text-xs font-semibold bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl transition-all shadow-md shadow-indigo-600/10"
        >
          <Plus className="w-3.5 h-3.5" />
          Add Skill
        </button>
      </div>

      {skills.length === 0 ? (
        <div className="text-center py-8 border-2 border-dashed border-slate-200 rounded-2xl bg-slate-50/50">
          <p className="text-sm text-slate-450 font-medium">No skills added yet.</p>
          <button
            onClick={() => {
              addSkill();
              success('Added new skill.');
            }}
            className="text-xs text-indigo-600 font-bold hover:underline mt-1"
          >
            Create your first entry
          </button>
        </div>
      ) : (
        <div className="flex flex-col gap-2 mt-1">
          {skills.map((skill, idx) => (
            <div
              key={skill.id}
              draggable
              onDragStart={(e) => handleDragStart(e, idx)}
              onDragOver={(e) => e.preventDefault()}
              onDrop={(e) => handleDrop(e, idx)}
              className={`flex items-center gap-3 p-3 bg-white border border-slate-200 rounded-2xl shadow-sm transition-all ${
                draggedIndex === idx ? 'opacity-40 border-indigo-400' : 'hover:border-slate-250'
              }`}
            >
              <div className="cursor-grab active:cursor-grabbing text-slate-400 p-0.5 hover:text-slate-600 shrink-0">
                <GripVertical className="w-4 h-4" />
              </div>

              <div className="flex-1 min-w-0 grid grid-cols-1 sm:grid-cols-2 gap-3 items-center">
                <input
                  type="text"
                  value={skill.name}
                  onChange={(e) => updateSkill(skill.id, { name: e.target.value })}
                  placeholder="e.g. React.js"
                  className="w-full px-3 py-1.5 text-sm rounded-lg border border-slate-250 bg-white"
                />

                <div className="flex items-center gap-3">
                  <span className="text-[10px] font-bold text-slate-500 uppercase shrink-0">Level</span>
                  <input
                    type="range"
                    min="1"
                    max="5"
                    value={skill.level}
                    onChange={(e) => updateSkill(skill.id, { level: Number(e.target.value) })}
                    className="w-full h-1.5 bg-slate-100 rounded-lg appearance-none cursor-pointer accent-indigo-600"
                  />
                  <span className="text-xs font-bold text-slate-700 w-8 text-center bg-slate-50 border border-slate-200 rounded-md py-0.5">
                    {skill.level}/5
                  </span>
                </div>
              </div>

              <div className="flex items-center gap-0.5 shrink-0">
                <button
                  onClick={() => handleMoveUp(idx)}
                  disabled={idx === 0}
                  className="p-1.5 text-slate-400 hover:text-slate-700 disabled:opacity-30 rounded-lg hover:bg-slate-50 transition-colors"
                  title="Move Up"
                >
                  <ArrowUp className="w-3.5 h-3.5" />
                </button>
                <button
                  onClick={() => handleMoveDown(idx)}
                  disabled={idx === skills.length - 1}
                  className="p-1.5 text-slate-400 hover:text-slate-700 disabled:opacity-30 rounded-lg hover:bg-slate-50 transition-colors"
                  title="Move Down"
                >
                  <ArrowDown className="w-3.5 h-3.5" />
                </button>
                <button
                  onClick={() => {
                    deleteSkill(skill.id);
                    warning('Deleted skill entry.');
                  }}
                  className="p-1.5 text-slate-400 hover:text-rose-600 rounded-lg hover:bg-slate-50 transition-colors ml-0.5"
                  title="Delete"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
