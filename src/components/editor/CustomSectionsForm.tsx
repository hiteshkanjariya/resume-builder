'use client';

import React, { useState } from 'react';
import { useResumeStore } from '@/store/useResumeStore';
import { Plus, Trash2, ArrowUp, ArrowDown, ChevronDown, ChevronUp, GripVertical, PlusCircle } from 'lucide-react';
import { useToast } from '@/hooks/useToast';

export default function CustomSectionsForm() {
  const {
    resumeData,
    addCustomSection,
    updateCustomSection,
    deleteCustomSection,
    addCustomItem,
    updateCustomItem,
    deleteCustomItem,
    reorderCustomItems,
  } = useResumeStore();
  const { customSections } = resumeData;
  const { success, warning } = useToast();

  const [newSectionTitle, setNewSectionTitle] = useState('');
  const [expandedItemId, setExpandedItemId] = useState<string | null>(null);
  const [draggedItemIndex, setDraggedItemIndex] = useState<number | null>(null);

  const handleCreateSection = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newSectionTitle.trim()) return;
    addCustomSection(newSectionTitle.trim());
    setNewSectionTitle('');
    success('Added custom section!');
  };

  const handleDragStartItem = (e: React.DragEvent, idx: number) => {
    setDraggedItemIndex(idx);
    e.dataTransfer.effectAllowed = 'move';
  };

  const handleDropItem = (e: React.DragEvent, sectionId: string, idx: number) => {
    e.preventDefault();
    if (draggedItemIndex !== null && draggedItemIndex !== idx) {
      reorderCustomItems(sectionId, draggedItemIndex, idx);
      success('Reordered items in custom section.');
    }
    setDraggedItemIndex(null);
  };

  return (
    <div className="flex flex-col gap-5 text-slate-800">
      <div>
        <h2 className="text-lg font-bold text-slate-800">Custom Sections</h2>
        <p className="text-xs text-slate-500">
          Create additional sections such as Interests, Volunteering, or Publications.
        </p>
      </div>

      {/* Add Custom Section Form */}
      <form onSubmit={handleCreateSection} className="flex gap-2">
        <input
          type="text"
          value={newSectionTitle}
          onChange={(e) => setNewSectionTitle(e.target.value)}
          placeholder="e.g. Publications"
          className="flex-1 px-3.5 py-2 text-sm rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-600 transition-all bg-white"
        />
        <button
          type="submit"
          className="flex items-center gap-1.5 px-4 py-2 text-xs font-semibold bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl transition-all shadow-md shadow-indigo-600/10 shrink-0"
        >
          <Plus className="w-4 h-4" />
          Create Section
        </button>
      </form>

      {customSections.length === 0 ? (
        <div className="text-center py-8 border-2 border-dashed border-slate-200 rounded-2xl bg-slate-50/50">
          <p className="text-sm text-slate-450 font-medium">No custom sections created yet.</p>
        </div>
      ) : (
        <div className="flex flex-col gap-6">
          {customSections.map((sec) => (
            <div key={sec.id} className="border border-slate-200 rounded-2xl p-4 bg-slate-50/20 flex flex-col gap-3.5 shadow-sm">
              {/* Section Header */}
              <div className="flex justify-between items-center gap-2 border-b border-slate-200/60 pb-3">
                <input
                  type="text"
                  value={sec.title}
                  onChange={(e) => updateCustomSection(sec.id, e.target.value)}
                  className="font-bold text-base text-slate-800 bg-transparent border-b border-transparent hover:border-slate-350 focus:border-indigo-500 focus:outline-none px-1"
                />
                <div className="flex items-center gap-2">
                  <button
                    onClick={() => {
                      addCustomItem(sec.id);
                      success(`Added item to ${sec.title}.`);
                    }}
                    className="flex items-center gap-1 px-2.5 py-1 text-[11px] font-bold text-indigo-600 hover:bg-indigo-50 rounded-lg border border-indigo-100 transition-colors"
                  >
                    <PlusCircle className="w-3.5 h-3.5" />
                    Add Item
                  </button>
                  <button
                    onClick={() => {
                      deleteCustomSection(sec.id);
                      warning(`Deleted section ${sec.title}.`);
                    }}
                    className="p-1.5 text-slate-400 hover:text-rose-600 rounded-lg hover:bg-slate-50 transition-colors"
                    title="Delete Section"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>

              {/* Items List */}
              {sec.items.length === 0 ? (
                <p className="text-center py-4 text-xs text-slate-400 italic">
                  No items in this section. Click 'Add Item' above to begin.
                </p>
              ) : (
                <div className="flex flex-col gap-3">
                  {sec.items.map((item, idx) => {
                    const isExpanded = expandedItemId === item.id;
                    return (
                      <div
                        key={item.id}
                        draggable
                        onDragStart={(e) => handleDragStartItem(e, idx)}
                        onDragOver={(e) => e.preventDefault()}
                        onDrop={(e) => handleDropItem(e, sec.id, idx)}
                        className={`border rounded-xl bg-white shadow-sm overflow-hidden transition-all ${
                          draggedItemIndex === idx ? 'opacity-40 border-indigo-400' : 'border-slate-200'
                        } ${isExpanded ? 'ring-1 ring-indigo-500/10 border-indigo-300' : 'hover:border-slate-250'}`}
                      >
                        {/* Item Header */}
                        <div
                          onClick={() => setExpandedItemId(isExpanded ? null : item.id)}
                          className="flex items-center justify-between p-3 cursor-pointer select-none bg-slate-50/10 hover:bg-slate-50/40"
                        >
                          <div className="flex items-center gap-2 min-w-0">
                            <div className="cursor-grab active:cursor-grabbing text-slate-400 p-0.5 shrink-0">
                              <GripVertical className="w-3.5 h-3.5" />
                            </div>
                            <h4 className="text-xs font-bold text-slate-700 truncate">
                              {item.title || <span className="text-slate-400 italic">Custom Item Title</span>}
                            </h4>
                          </div>

                          <div className="flex items-center gap-1 shrink-0">
                            <button
                              onClick={(e) => {
                                e.stopPropagation();
                                if (idx > 0) reorderCustomItems(sec.id, idx, idx - 1);
                              }}
                              disabled={idx === 0}
                              className="p-1 text-slate-400 hover:text-slate-700 disabled:opacity-30 rounded-lg hover:bg-slate-50 transition-colors"
                            >
                              <ArrowUp className="w-3.5 h-3.5" />
                            </button>
                            <button
                              onClick={(e) => {
                                e.stopPropagation();
                                if (idx < sec.items.length - 1) reorderCustomItems(sec.id, idx, idx + 1);
                              }}
                              disabled={idx === sec.items.length - 1}
                              className="p-1 text-slate-400 hover:text-slate-700 disabled:opacity-30 rounded-lg hover:bg-slate-50 transition-colors"
                            >
                              <ArrowDown className="w-3.5 h-3.5" />
                            </button>
                            <button
                              onClick={(e) => {
                                e.stopPropagation();
                                deleteCustomItem(sec.id, item.id);
                                warning('Deleted item.');
                              }}
                              className="p-1 text-slate-400 hover:text-rose-600 rounded-lg hover:bg-slate-50 transition-colors ml-0.5"
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                            </button>
                            <div className="text-slate-450 ml-1">
                              {isExpanded ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
                            </div>
                          </div>
                        </div>

                        {/* Item Body */}
                        {isExpanded && (
                          <div className="p-3 border-t border-slate-100 flex flex-col gap-3 text-slate-800 animate-fade-in">
                            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                              <div className="flex flex-col gap-1">
                                <label className="text-[9px] font-bold uppercase tracking-wider text-slate-500">Title</label>
                                <input
                                  type="text"
                                  value={item.title}
                                  onChange={(e) => updateCustomItem(sec.id, item.id, { title: e.target.value })}
                                  placeholder="e.g. Keynote Speaker"
                                  className="px-2.5 py-1.5 text-xs rounded-lg border border-slate-200 bg-white"
                                />
                              </div>
                              <div className="flex flex-col gap-1">
                                <label className="text-[9px] font-bold uppercase tracking-wider text-slate-500">Subtitle</label>
                                <input
                                  type="text"
                                  value={item.subtitle || ''}
                                  onChange={(e) => updateCustomItem(sec.id, item.id, { subtitle: e.target.value })}
                                  placeholder="e.g. JSConf 2023"
                                  className="px-2.5 py-1.5 text-xs rounded-lg border border-slate-200 bg-white"
                                />
                              </div>
                              <div className="flex flex-col gap-1">
                                <label className="text-[9px] font-bold uppercase tracking-wider text-slate-500">Date</label>
                                <input
                                  type="text"
                                  value={item.date || ''}
                                  onChange={(e) => updateCustomItem(sec.id, item.id, { date: e.target.value })}
                                  placeholder="e.g. 2023-09"
                                  className="px-2.5 py-1.5 text-xs rounded-lg border border-slate-200 bg-white"
                                />
                              </div>
                            </div>
                            <div className="flex flex-col gap-1">
                              <label className="text-[9px] font-bold uppercase tracking-wider text-slate-500">Description</label>
                              <textarea
                                rows={3}
                                value={item.description}
                                onChange={(e) => updateCustomItem(sec.id, item.id, { description: e.target.value })}
                                placeholder="Details..."
                                className="w-full px-2.5 py-1.5 text-xs rounded-lg border border-slate-200 bg-white font-sans"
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
          ))}
        </div>
      )}
    </div>
  );
}
