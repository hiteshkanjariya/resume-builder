'use client';

import React, { useState } from 'react';
import { useResumeStore } from '@/store/useResumeStore';
import { Plus, Trash2, ArrowUp, ArrowDown, ChevronDown, ChevronUp, GripVertical } from 'lucide-react';
import { useToast } from '@/hooks/useToast';

export default function ExperienceForm() {
  const { resumeData, addWorkExperience, updateWorkExperience, deleteWorkExperience, reorderWorkExperience } = useResumeStore();
  const { workExperience } = resumeData;
  const { success, warning } = useToast();

  const [expandedId, setExpandedId] = useState<string | null>(
    workExperience.length > 0 ? workExperience[0].id : null
  );

  const [draggedIndex, setDraggedIndex] = useState<number | null>(null);

  const handleDragStart = (e: React.DragEvent, index: number) => {
    setDraggedIndex(index);
    e.dataTransfer.effectAllowed = 'move';
  };

  const handleDrop = (e: React.DragEvent, index: number) => {
    e.preventDefault();
    if (draggedIndex !== null && draggedIndex !== index) {
      reorderWorkExperience(draggedIndex, index);
      success('Reordered experience entries.');
    }
    setDraggedIndex(null);
  };

  const handleMoveUp = (index: number, e: React.MouseEvent) => {
    e.stopPropagation();
    if (index > 0) {
      reorderWorkExperience(index, index - 1);
    }
  };

  const handleMoveDown = (index: number, e: React.MouseEvent) => {
    e.stopPropagation();
    if (index < workExperience.length - 1) {
      reorderWorkExperience(index, index + 1);
    }
  };

  const handleAdd = () => {
    addWorkExperience();
    // Expand the newly added experience. It will be the last item.
    setTimeout(() => {
      const storeState = useResumeStore.getState();
      const items = storeState.resumeData.workExperience;
      if (items.length > 0) {
        setExpandedId(items[items.length - 1].id);
      }
    }, 50);
    success('Added new work experience.');
  };

  const handleDelete = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    deleteWorkExperience(id);
    warning('Deleted work experience entry.');
  };

  const toggleExpand = (id: string) => {
    setExpandedId(expandedId === id ? null : id);
  };

  return (
    <div className="flex flex-col gap-4">
      <div className="flex justify-between items-start flex-wrap gap-2">
        <div>
          <h2 className="text-lg font-bold text-slate-800">Work Experience</h2>
          <p className="text-xs text-slate-500">
            List your relevant career history, starting with the most recent role.
          </p>
        </div>
        <button
          onClick={handleAdd}
          className="flex items-center gap-1 px-3 py-2 text-xs font-semibold bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl transition-all shadow-md shadow-indigo-600/10"
        >
          <Plus className="w-3.5 h-3.5" />
          Add Experience
        </button>
      </div>

      {workExperience.length === 0 ? (
        <div className="text-center py-8 border-2 border-dashed border-slate-200 rounded-2xl bg-slate-50/50">
          <p className="text-sm text-slate-450 font-medium">No work experience added yet.</p>
          <button
            onClick={handleAdd}
            className="text-xs text-indigo-600 font-bold hover:underline mt-1"
          >
            Create your first entry
          </button>
        </div>
      ) : (
        <div className="flex flex-col gap-3.5">
          {workExperience.map((exp, idx) => {
            const isExpanded = expandedId === exp.id;
            return (
              <div
                key={exp.id}
                draggable
                onDragStart={(e) => handleDragStart(e, idx)}
                onDragOver={(e) => e.preventDefault()}
                onDrop={(e) => handleDrop(e, idx)}
                className={`border rounded-2xl bg-white shadow-sm transition-all overflow-hidden ${
                  draggedIndex === idx ? 'opacity-40 border-indigo-400' : 'border-slate-200'
                } ${isExpanded ? 'ring-1 ring-indigo-500/10 border-indigo-300' : 'hover:border-slate-300'}`}
              >
                {/* Accordion Header */}
                <div
                  onClick={() => toggleExpand(exp.id)}
                  className="flex items-center justify-between p-3.5 cursor-pointer select-none bg-slate-50/30 hover:bg-slate-50/70 transition-colors"
                >
                  <div className="flex items-center gap-2.5 min-w-0">
                    <div className="cursor-grab active:cursor-grabbing text-slate-400 p-0.5 hover:text-slate-600 shrink-0">
                      <GripVertical className="w-4 h-4" />
                    </div>
                    <div className="min-w-0">
                      <h3 className="text-xs font-bold text-slate-800 truncate">
                        {exp.position || <span className="text-slate-400 italic">Job Position</span>}
                      </h3>
                      <p className="text-[10px] text-slate-500 font-medium truncate">
                        {exp.company || <span className="text-slate-400 italic">Company Name</span>}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-1 shrink-0">
                    <button
                      onClick={(e) => handleMoveUp(idx, e)}
                      disabled={idx === 0}
                      className="p-1 text-slate-400 hover:text-slate-700 disabled:opacity-30 rounded-lg hover:bg-white transition-colors"
                      title="Move Up"
                    >
                      <ArrowUp className="w-3.5 h-3.5" />
                    </button>
                    <button
                      onClick={(e) => handleMoveDown(idx, e)}
                      disabled={idx === workExperience.length - 1}
                      className="p-1 text-slate-400 hover:text-slate-700 disabled:opacity-30 rounded-lg hover:bg-white transition-colors"
                      title="Move Down"
                    >
                      <ArrowDown className="w-3.5 h-3.5" />
                    </button>
                    <button
                      onClick={(e) => handleDelete(exp.id, e)}
                      className="p-1 text-slate-400 hover:text-rose-600 rounded-lg hover:bg-white transition-colors ml-1"
                      title="Delete"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                    <div className="text-slate-450 ml-1.5 shrink-0">
                      {isExpanded ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
                    </div>
                  </div>
                </div>

                {/* Accordion Body */}
                {isExpanded && (
                  <div className="p-4 border-t border-slate-100 flex flex-col gap-4 animate-fade-in text-slate-800">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div className="flex flex-col gap-1">
                        <label className="text-[10px] font-bold uppercase tracking-wider text-slate-500">Job Title / Position</label>
                        <input
                          type="text"
                          value={exp.position}
                          onChange={(e) => updateWorkExperience(exp.id, { position: e.target.value })}
                          placeholder="e.g. Senior Software Engineer"
                          className="px-3.5 py-2 text-sm rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-600 transition-all bg-white"
                        />
                      </div>
                      <div className="flex flex-col gap-1">
                        <label className="text-[10px] font-bold uppercase tracking-wider text-slate-500">Company / Employer</label>
                        <input
                          type="text"
                          value={exp.company}
                          onChange={(e) => updateWorkExperience(exp.id, { company: e.target.value })}
                          placeholder="e.g. Google Inc."
                          className="px-3.5 py-2 text-sm rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-600 transition-all bg-white"
                        />
                      </div>
                      <div className="flex flex-col gap-1">
                        <label className="text-[10px] font-bold uppercase tracking-wider text-slate-500">Location</label>
                        <input
                          type="text"
                          value={exp.location}
                          onChange={(e) => updateWorkExperience(exp.id, { location: e.target.value })}
                          placeholder="e.g. New York, NY (Remote)"
                          className="px-3.5 py-2 text-sm rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-600 transition-all bg-white"
                        />
                      </div>
                      <div className="grid grid-cols-2 gap-2">
                        <div className="flex flex-col gap-1">
                          <label className="text-[10px] font-bold uppercase tracking-wider text-slate-500">Start Date</label>
                          <input
                            type="text"
                            value={exp.startDate}
                            onChange={(e) => updateWorkExperience(exp.id, { startDate: e.target.value })}
                            placeholder="e.g. 2021-08"
                            className="px-3.5 py-2 text-sm rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-600 transition-all bg-white"
                          />
                        </div>
                        <div className="flex flex-col gap-1">
                          <label className="text-[10px] font-bold uppercase tracking-wider text-slate-500">End Date</label>
                          <input
                            type="text"
                            value={exp.endDate}
                            onChange={(e) => updateWorkExperience(exp.id, { endDate: e.target.value })}
                            disabled={exp.current}
                            placeholder={exp.current ? 'Present' : 'e.g. 2023-05'}
                            className="px-3.5 py-2 text-sm rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-600 transition-all bg-white disabled:bg-slate-100 disabled:text-slate-450"
                          />
                        </div>
                      </div>
                    </div>

                    <div className="flex items-center gap-2">
                      <input
                        type="checkbox"
                        id={`current-${exp.id}`}
                        checked={exp.current}
                        onChange={(e) =>
                          updateWorkExperience(exp.id, {
                            current: e.target.checked,
                            endDate: e.target.checked ? 'Present' : '',
                          })
                        }
                        className="rounded text-indigo-600 focus:ring-indigo-500 h-4 w-4"
                      />
                      <label htmlFor={`current-${exp.id}`} className="text-xs font-semibold text-slate-700 cursor-pointer">
                        I am currently working in this role
                      </label>
                    </div>

                    <div className="flex flex-col gap-1">
                      <label className="text-[10px] font-bold uppercase tracking-wider text-slate-500">Description / Responsibilities</label>
                      <textarea
                        rows={4}
                        value={exp.description}
                        onChange={(e) => updateWorkExperience(exp.id, { description: e.target.value })}
                        placeholder="• Architected core web API...&#10;• Streamlined frontend render times by 20%..."
                        className="w-full px-3.5 py-2 text-sm rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-600 transition-all bg-white font-sans"
                      />
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
