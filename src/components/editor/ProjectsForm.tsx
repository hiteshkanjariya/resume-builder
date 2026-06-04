'use client';

import React, { useState } from 'react';
import { useResumeStore } from '@/store/useResumeStore';
import { Plus, Trash2, ArrowUp, ArrowDown, ChevronDown, ChevronUp, GripVertical } from 'lucide-react';
import { useToast } from '@/hooks/useToast';

export default function ProjectsForm() {
  const { resumeData, addProject, updateProject, deleteProject, reorderProjects } = useResumeStore();
  const { projects } = resumeData;
  const { success, warning } = useToast();

  const [expandedId, setExpandedId] = useState<string | null>(
    projects.length > 0 ? projects[0].id : null
  );

  const [draggedIndex, setDraggedIndex] = useState<number | null>(null);

  const handleDragStart = (e: React.DragEvent, index: number) => {
    setDraggedIndex(index);
    e.dataTransfer.effectAllowed = 'move';
  };

  const handleDrop = (e: React.DragEvent, index: number) => {
    e.preventDefault();
    if (draggedIndex !== null && draggedIndex !== index) {
      reorderProjects(draggedIndex, index);
      success('Reordered projects list.');
    }
    setDraggedIndex(null);
  };

  const handleMoveUp = (index: number, e: React.MouseEvent) => {
    e.stopPropagation();
    if (index > 0) reorderProjects(index, index - 1);
  };

  const handleMoveDown = (index: number, e: React.MouseEvent) => {
    e.stopPropagation();
    if (index < projects.length - 1) reorderProjects(index, index + 1);
  };

  const handleAdd = () => {
    addProject();
    setTimeout(() => {
      const storeState = useResumeStore.getState();
      const items = storeState.resumeData.projects;
      if (items.length > 0) {
        setExpandedId(items[items.length - 1].id);
      }
    }, 50);
    success('Added new project entry.');
  };

  const handleDelete = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    deleteProject(id);
    warning('Deleted project entry.');
  };

  const toggleExpand = (id: string) => {
    setExpandedId(expandedId === id ? null : id);
  };

  return (
    <div className="flex flex-col gap-4">
      <div className="flex justify-between items-start flex-wrap gap-2">
        <div>
          <h2 className="text-lg font-bold text-slate-800">Projects</h2>
          <p className="text-xs text-slate-500">
            Showcase your best personal or open-source projects.
          </p>
        </div>
        <button
          onClick={handleAdd}
          className="flex items-center gap-1 px-3 py-2 text-xs font-semibold bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl transition-all shadow-md shadow-indigo-600/10"
        >
          <Plus className="w-3.5 h-3.5" />
          Add Project
        </button>
      </div>

      {projects.length === 0 ? (
        <div className="text-center py-8 border-2 border-dashed border-slate-200 rounded-2xl bg-slate-50/50">
          <p className="text-sm text-slate-450 font-medium">No projects added yet.</p>
          <button
            onClick={handleAdd}
            className="text-xs text-indigo-600 font-bold hover:underline mt-1"
          >
            Create your first entry
          </button>
        </div>
      ) : (
        <div className="flex flex-col gap-3.5">
          {projects.map((proj, idx) => {
            const isExpanded = expandedId === proj.id;
            return (
              <div
                key={proj.id}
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
                  onClick={() => toggleExpand(proj.id)}
                  className="flex items-center justify-between p-3.5 cursor-pointer select-none bg-slate-50/30 hover:bg-slate-50/70 transition-colors"
                >
                  <div className="flex items-center gap-2.5 min-w-0">
                    <div className="cursor-grab active:cursor-grabbing text-slate-400 p-0.5 hover:text-slate-600 shrink-0">
                      <GripVertical className="w-4 h-4" />
                    </div>
                    <div className="min-w-0">
                      <h3 className="text-xs font-bold text-slate-800 truncate">
                        {proj.name || <span className="text-slate-400 italic">Project Name</span>}
                      </h3>
                      <p className="text-[10px] text-slate-500 font-medium truncate">
                        {proj.technologies.join(', ') || <span className="text-slate-400 italic">Tech Stack</span>}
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
                      disabled={idx === projects.length - 1}
                      className="p-1 text-slate-400 hover:text-slate-700 disabled:opacity-30 rounded-lg hover:bg-white transition-colors"
                      title="Move Down"
                    >
                      <ArrowDown className="w-3.5 h-3.5" />
                    </button>
                    <button
                      onClick={(e) => handleDelete(proj.id, e)}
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
                        <label className="text-[10px] font-bold uppercase tracking-wider text-slate-500">Project Name</label>
                        <input
                          type="text"
                          value={proj.name}
                          onChange={(e) => updateProject(proj.id, { name: e.target.value })}
                          placeholder="e.g. Portfolio Website"
                          className="px-3.5 py-2 text-sm rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-600 transition-all bg-white"
                        />
                      </div>
                      <div className="flex flex-col gap-1">
                        <label className="text-[10px] font-bold uppercase tracking-wider text-slate-500">Technologies (comma separated)</label>
                        <input
                          type="text"
                          value={proj.technologies.join(', ')}
                          onChange={(e) =>
                            updateProject(proj.id, {
                              technologies: e.target.value
                                .split(',')
                                .map((t) => t.trim())
                                .filter(Boolean),
                            })
                          }
                          placeholder="e.g. Next.js, TypeScript, Tailwind CSS"
                          className="px-3.5 py-2 text-sm rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-600 transition-all bg-white"
                        />
                      </div>
                      <div className="flex flex-col gap-1">
                        <label className="text-[10px] font-bold uppercase tracking-wider text-slate-500">Demo URL</label>
                        <input
                          type="url"
                          value={proj.url || ''}
                          onChange={(e) => updateProject(proj.id, { url: e.target.value })}
                          placeholder="e.g. https://myproject.demo"
                          className="px-3.5 py-2 text-sm rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-600 transition-all bg-white"
                        />
                      </div>
                      <div className="flex flex-col gap-1">
                        <label className="text-[10px] font-bold uppercase tracking-wider text-slate-500">GitHub URL</label>
                        <input
                          type="url"
                          value={proj.github || ''}
                          onChange={(e) => updateProject(proj.id, { github: e.target.value })}
                          placeholder="e.g. https://github.com/myusername/myproject"
                          className="px-3.5 py-2 text-sm rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-600 transition-all bg-white"
                        />
                      </div>
                    </div>

                    <div className="flex flex-col gap-1">
                      <label className="text-[10px] font-bold uppercase tracking-wider text-slate-500">Project Description</label>
                      <textarea
                        rows={3}
                        value={proj.description}
                        onChange={(e) => updateProject(proj.id, { description: e.target.value })}
                        placeholder="Describe what you built, key problems solved, and achievements..."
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
