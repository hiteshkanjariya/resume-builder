'use client';

import React, { useState } from 'react';
import { useResumeStore } from '@/store/useResumeStore';
import { Plus, Trash2, ArrowUp, ArrowDown, ChevronDown, ChevronUp, GripVertical } from 'lucide-react';
import { useToast } from '@/hooks/useToast';

export default function CertificationsForm() {
  const { resumeData, addCertification, updateCertification, deleteCertification, reorderCertifications } = useResumeStore();
  const { certifications } = resumeData;
  const { success, warning } = useToast();

  const [expandedId, setExpandedId] = useState<string | null>(
    certifications.length > 0 ? certifications[0].id : null
  );

  const [draggedIndex, setDraggedIndex] = useState<number | null>(null);

  const handleDragStart = (e: React.DragEvent, index: number) => {
    setDraggedIndex(index);
    e.dataTransfer.effectAllowed = 'move';
  };

  const handleDrop = (e: React.DragEvent, index: number) => {
    e.preventDefault();
    if (draggedIndex !== null && draggedIndex !== index) {
      reorderCertifications(draggedIndex, index);
      success('Reordered certifications list.');
    }
    setDraggedIndex(null);
  };

  const handleMoveUp = (index: number, e: React.MouseEvent) => {
    e.stopPropagation();
    if (index > 0) reorderCertifications(index, index - 1);
  };

  const handleMoveDown = (index: number, e: React.MouseEvent) => {
    e.stopPropagation();
    if (index < certifications.length - 1) reorderCertifications(index, index + 1);
  };

  const handleAdd = () => {
    addCertification();
    setTimeout(() => {
      const storeState = useResumeStore.getState();
      const items = storeState.resumeData.certifications;
      if (items.length > 0) {
        setExpandedId(items[items.length - 1].id);
      }
    }, 50);
    success('Added new certification entry.');
  };

  const handleDelete = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    deleteCertification(id);
    warning('Deleted certification entry.');
  };

  const toggleExpand = (id: string) => {
    setExpandedId(expandedId === id ? null : id);
  };

  return (
    <div className="flex flex-col gap-4">
      <div className="flex justify-between items-start flex-wrap gap-2">
        <div>
          <h2 className="text-lg font-bold text-slate-800">Certifications</h2>
          <p className="text-xs text-slate-500">
            List your professional accomplishments and credentials.
          </p>
        </div>
        <button
          onClick={handleAdd}
          className="flex items-center gap-1 px-3 py-2 text-xs font-semibold bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl transition-all shadow-md shadow-indigo-600/10"
        >
          <Plus className="w-3.5 h-3.5" />
          Add Certification
        </button>
      </div>

      {certifications.length === 0 ? (
        <div className="text-center py-8 border-2 border-dashed border-slate-200 rounded-2xl bg-slate-50/50">
          <p className="text-sm text-slate-450 font-medium">No certifications added yet.</p>
          <button
            onClick={handleAdd}
            className="text-xs text-indigo-600 font-bold hover:underline mt-1"
          >
            Create your first entry
          </button>
        </div>
      ) : (
        <div className="flex flex-col gap-3.5">
          {certifications.map((cert, idx) => {
            const isExpanded = expandedId === cert.id;
            return (
              <div
                key={cert.id}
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
                  onClick={() => toggleExpand(cert.id)}
                  className="flex items-center justify-between p-3.5 cursor-pointer select-none bg-slate-50/30 hover:bg-slate-50/70 transition-colors"
                >
                  <div className="flex items-center gap-2.5 min-w-0">
                    <div className="cursor-grab active:cursor-grabbing text-slate-400 p-0.5 hover:text-slate-600 shrink-0">
                      <GripVertical className="w-4 h-4" />
                    </div>
                    <div className="min-w-0">
                      <h3 className="text-xs font-bold text-slate-800 truncate">
                        {cert.name || <span className="text-slate-400 italic">Certificate Name</span>}
                      </h3>
                      <p className="text-[10px] text-slate-500 font-medium truncate">
                        {cert.issuer || <span className="text-slate-400 italic">Issuer / Organization</span>}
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
                      disabled={idx === certifications.length - 1}
                      className="p-1 text-slate-400 hover:text-slate-700 disabled:opacity-30 rounded-lg hover:bg-white transition-colors"
                      title="Move Down"
                    >
                      <ArrowDown className="w-3.5 h-3.5" />
                    </button>
                    <button
                      onClick={(e) => handleDelete(cert.id, e)}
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
                        <label className="text-[10px] font-bold uppercase tracking-wider text-slate-500">Certification Name</label>
                        <input
                          type="text"
                          value={cert.name}
                          onChange={(e) => updateCertification(cert.id, { name: e.target.value })}
                          placeholder="e.g. AWS Certified Solutions Architect"
                          className="px-3.5 py-2 text-sm rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-600 transition-all bg-white"
                        />
                      </div>
                      <div className="flex flex-col gap-1">
                        <label className="text-[10px] font-bold uppercase tracking-wider text-slate-500">Issuer / Organization</label>
                        <input
                          type="text"
                          value={cert.issuer}
                          onChange={(e) => updateCertification(cert.id, { issuer: e.target.value })}
                          placeholder="e.g. Amazon Web Services"
                          className="px-3.5 py-2 text-sm rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-600 transition-all bg-white"
                        />
                      </div>
                      <div className="flex flex-col gap-1">
                        <label className="text-[10px] font-bold uppercase tracking-wider text-slate-500">Date Issued</label>
                        <input
                          type="text"
                          value={cert.date}
                          onChange={(e) => updateCertification(cert.id, { date: e.target.value })}
                          placeholder="e.g. 2023-08"
                          className="px-3.5 py-2 text-sm rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-600 transition-all bg-white"
                        />
                      </div>
                      <div className="flex flex-col gap-1">
                        <label className="text-[10px] font-bold uppercase tracking-wider text-slate-500">Credential URL</label>
                        <input
                          type="url"
                          value={cert.url || ''}
                          onChange={(e) => updateCertification(cert.id, { url: e.target.value })}
                          placeholder="e.g. https://aws.amazon.com/verify/..."
                          className="px-3.5 py-2 text-sm rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-600 transition-all bg-white"
                        />
                      </div>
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
