'use client';

import React, { useState } from 'react';
import { useResumeStore } from '@/store/useResumeStore';
import { Plus, Trash2, ArrowUp, ArrowDown, GripVertical } from 'lucide-react';
import { useToast } from '@/hooks/useToast';

export default function LanguagesForm() {
  const { resumeData, addLanguage, updateLanguage, deleteLanguage, reorderLanguages } = useResumeStore();
  const { languages } = resumeData;
  const { success, warning } = useToast();

  const [draggedIndex, setDraggedIndex] = useState<number | null>(null);

  const handleDragStart = (e: React.DragEvent, index: number) => {
    setDraggedIndex(index);
    e.dataTransfer.effectAllowed = 'move';
  };

  const handleDrop = (e: React.DragEvent, index: number) => {
    e.preventDefault();
    if (draggedIndex !== null && draggedIndex !== index) {
      reorderLanguages(draggedIndex, index);
      success('Reordered languages list.');
    }
    setDraggedIndex(null);
  };

  const handleMoveUp = (index: number) => {
    if (index > 0) reorderLanguages(index, index - 1);
  };

  const handleMoveDown = (index: number) => {
    if (index < languages.length - 1) reorderLanguages(index, index + 1);
  };

  return (
    <div className="flex flex-col gap-4">
      <div className="flex justify-between items-start flex-wrap gap-2">
        <div>
          <h2 className="text-lg font-bold text-slate-800">Languages</h2>
          <p className="text-xs text-slate-500">
            List languages you speak and your proficiency level.
          </p>
        </div>
        <button
          onClick={() => {
            addLanguage();
            success('Added new language.');
          }}
          className="flex items-center gap-1 px-3 py-2 text-xs font-semibold bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl transition-all shadow-md shadow-indigo-600/10"
        >
          <Plus className="w-3.5 h-3.5" />
          Add Language
        </button>
      </div>

      {languages.length === 0 ? (
        <div className="text-center py-8 border-2 border-dashed border-slate-200 rounded-2xl bg-slate-50/50">
          <p className="text-sm text-slate-450 font-medium">No languages added yet.</p>
          <button
            onClick={() => {
              addLanguage();
              success('Added new language.');
            }}
            className="text-xs text-indigo-600 font-bold hover:underline mt-1"
          >
            Create your first entry
          </button>
        </div>
      ) : (
        <div className="flex flex-col gap-2 mt-1">
          {languages.map((lang, idx) => (
            <div
              key={lang.id}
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
                  value={lang.name}
                  onChange={(e) => updateLanguage(lang.id, { name: e.target.value })}
                  placeholder="e.g. English"
                  className="w-full px-3 py-1.5 text-sm rounded-lg border border-slate-250 bg-white"
                />

                <input
                  type="text"
                  value={lang.proficiency}
                  onChange={(e) => updateLanguage(lang.id, { proficiency: e.target.value })}
                  placeholder="e.g. Native / Full Professional"
                  className="w-full px-3 py-1.5 text-sm rounded-lg border border-slate-250 bg-white"
                />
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
                  disabled={idx === languages.length - 1}
                  className="p-1.5 text-slate-400 hover:text-slate-700 disabled:opacity-30 rounded-lg hover:bg-slate-50 transition-colors"
                  title="Move Down"
                >
                  <ArrowDown className="w-3.5 h-3.5" />
                </button>
                <button
                  onClick={() => {
                    deleteLanguage(lang.id);
                    warning('Deleted language entry.');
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
