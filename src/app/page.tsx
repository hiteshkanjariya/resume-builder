'use client';

import React, { useRef, useState } from 'react';
import { useResumeStore } from '@/store/useResumeStore';
import { useReactToPrint } from 'react-to-print';
import confetti from 'canvas-confetti';
import { useToast } from '@/hooks/useToast';
import EditorSidebar from '@/components/editor/EditorSidebar';
import PreviewContainer from '@/components/preview/PreviewContainer';
import ToastContainer from '@/components/common/ToastContainer';
import {
  Download,
  Upload,
  RefreshCcw,
  Sparkles,
  FileDown,
  Eye,
  Edit,
  Layout,
} from 'lucide-react';

export default function Home() {
  const { resumeData, activeTemplate, setActiveTemplate, loadSampleData, resetData, importData } = useResumeStore();
  const { success, error, info } = useToast();
  const fileInputRef = useRef<HTMLInputElement>(null);
  const previewRef = useRef<HTMLDivElement>(null);

  // Tab state for mobile view
  const [mobileTab, setMobileTab] = useState<'editor' | 'preview'>('editor');

  // react-to-print helper for PDF trigger
  const handlePrint = useReactToPrint({
    contentRef: previewRef,
    documentTitle: `${resumeData.personalInfo.fullName || 'Resume'}_CV`,
    onAfterPrint: () => {
      confetti({
        particleCount: 150,
        spread: 80,
        origin: { y: 0.6 },
        colors: ['#6366f1', '#10b981', '#3b82f6', '#f43f5e'],
      });
      success('PDF export finished!');
    },
  });

  const handleExportJSON = () => {
    const dataStr = 'data:text/json;charset=utf-8,' + encodeURIComponent(JSON.stringify(resumeData, null, 2));
    const downloadAnchor = document.createElement('a');
    downloadAnchor.setAttribute('href', dataStr);
    downloadAnchor.setAttribute('download', `${resumeData.personalInfo.fullName || 'resume'}_backup.json`);
    document.body.appendChild(downloadAnchor);
    downloadAnchor.click();
    downloadAnchor.remove();
    success('JSON backup downloaded!');
  };

  const handleImportJSON = (e: React.ChangeEvent<HTMLInputElement>) => {
    const fileReader = new FileReader();
    if (e.target.files && e.target.files[0]) {
      fileReader.readAsText(e.target.files[0], 'UTF-8');
      fileReader.onload = (event) => {
        try {
          const parsed = JSON.parse(event.target?.result as string);
          importData(parsed);
          success('Resume backup successfully loaded!');
        } catch (err) {
          error('Invalid JSON file format.');
        }
      };
    }
  };

  const handleReset = () => {
    if (window.confirm('Are you sure you want to reset the editor? All progress will be cleared.')) {
      resetData();
      info('Editor reset to empty.');
    }
  };

  const handleLoadSample = () => {
    loadSampleData();
    success('Loaded sample professional data.');
  };

  return (
    <main className="min-h-screen bg-slate-50 flex flex-col font-sans selection:bg-indigo-150">
      {/* Header Toolbar */}
      <header className="bg-white border-b border-slate-200 py-4 px-6 sticky top-0 z-40 shadow-sm flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="bg-indigo-600 p-2 rounded-2xl text-white shadow-lg shadow-indigo-600/20">
            <Layout className="w-5 h-5" />
          </div>
          <div>
            <h1 className="text-base font-extrabold text-slate-900 tracking-tight flex items-center gap-1.5">
              Antigravity Resume Builder
              <span className="text-[10px] font-bold bg-indigo-50 text-indigo-600 px-2 py-0.5 rounded-full border border-indigo-100">
                v1.0
              </span>
            </h1>
            <p className="text-xs text-slate-500 font-medium">Create a beautiful, ATS-ready resume in minutes</p>
          </div>
        </div>

        {/* Action Controls */}
        <div className="flex flex-wrap items-center gap-2">
          {/* Template Selectors */}
          <div className="flex bg-slate-100 p-1 rounded-xl border border-slate-200">
            {(['modern', 'executive', 'clean', 'creative'] as const).map((t) => (
              <button
                key={t}
                onClick={() => {
                  setActiveTemplate(t);
                  success(`Switched to ${t.charAt(0).toUpperCase() + t.slice(1)} layout`);
                }}
                className={`px-3 py-1.5 rounded-lg text-xs font-bold capitalize transition-all duration-200 ${
                  activeTemplate === t
                    ? 'bg-white text-indigo-600 shadow-sm'
                    : 'text-slate-550 hover:text-slate-900'
                }`}
              >
                {t}
              </button>
            ))}
          </div>

          <div className="h-5 w-px bg-slate-250 mx-1 hidden sm:block" />

          {/* Backup Import/Export */}
          <button
            onClick={() => fileInputRef.current?.click()}
            className="flex items-center gap-1.5 px-3.5 py-2 text-xs font-bold text-slate-600 hover:text-slate-800 bg-white hover:bg-slate-50 border border-slate-200 rounded-xl transition-all"
            title="Import JSON Backup"
          >
            <Upload className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">Import</span>
          </button>
          <input
            type="file"
            ref={fileInputRef}
            onChange={handleImportJSON}
            accept=".json"
            className="hidden"
          />

          <button
            onClick={handleExportJSON}
            className="flex items-center gap-1.5 px-3.5 py-2 text-xs font-bold text-slate-600 hover:text-slate-800 bg-white hover:bg-slate-50 border border-slate-200 rounded-xl transition-all"
            title="Export JSON Backup"
          >
            <Download className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">Export</span>
          </button>

          {/* Load Sample / Reset */}
          <button
            onClick={handleLoadSample}
            className="flex items-center gap-1.5 px-3.5 py-2 text-xs font-bold text-indigo-650 hover:text-indigo-850 bg-indigo-50 hover:bg-indigo-100/70 border border-indigo-100 rounded-xl transition-all"
            title="Load Pre-populated Sample Data"
          >
            <Sparkles className="w-3.5 h-3.5 text-indigo-600" />
            Load Sample
          </button>

          <button
            onClick={handleReset}
            className="flex items-center gap-1.5 px-3.5 py-2 text-xs font-bold text-rose-650 hover:text-rose-850 bg-rose-50 hover:bg-rose-100/70 border border-rose-100 rounded-xl transition-all"
            title="Reset All Editor Content"
          >
            <RefreshCcw className="w-3.5 h-3.5 text-rose-500" />
            Reset
          </button>

          <div className="h-5 w-px bg-slate-250 mx-1 hidden sm:block" />

          {/* Export PDF Button */}
          <button
            onClick={() => handlePrint()}
            className="flex items-center gap-1.5 px-4 py-2 bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold rounded-xl transition-all shadow-md shadow-indigo-600/15"
          >
            <FileDown className="w-3.5 h-3.5" />
            Download PDF
          </button>
        </div>
      </header>

      {/* Main Workspace */}
      <div className="flex-1 p-4 md:p-6 grid grid-cols-1 lg:grid-cols-2 gap-6 max-w-[1700px] w-full mx-auto overflow-hidden">
        {/* Mobile View Tabs */}
        <div className="lg:hidden flex bg-slate-200/60 p-1 rounded-2xl border border-slate-200 w-full mb-1">
          <button
            onClick={() => setMobileTab('editor')}
            className={`flex-1 flex items-center justify-center gap-1.5 py-2.5 rounded-xl text-xs font-bold transition-all ${
              mobileTab === 'editor'
                ? 'bg-white text-indigo-600 shadow-sm border border-slate-200/50'
                : 'text-slate-500'
            }`}
          >
            <Edit className="w-4 h-4" />
            Editor
          </button>
          <button
            onClick={() => setMobileTab('preview')}
            className={`flex-1 flex items-center justify-center gap-1.5 py-2.5 rounded-xl text-xs font-bold transition-all ${
              mobileTab === 'preview'
                ? 'bg-white text-indigo-600 shadow-sm border border-slate-200/50'
                : 'text-slate-500'
            }`}
          >
            <Eye className="w-4 h-4" />
            Live Preview
          </button>
        </div>

        {/* Left Side: Editor */}
        <div className={`h-full flex flex-col ${mobileTab === 'editor' ? 'block' : 'hidden lg:flex'}`}>
          <EditorSidebar />
        </div>

        {/* Right Side: Live Preview */}
        <div className={`h-full flex flex-col ${mobileTab === 'preview' ? 'block' : 'hidden lg:flex'}`}>
          <div className="flex items-center justify-between mb-3 px-1">
            <span className="text-xs font-bold text-slate-500 uppercase tracking-widest flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
              Live Resume Preview
            </span>
            <span className="text-[10px] text-slate-400 font-semibold italic">
              Paper size: A4 • Changes saved automatically
            </span>
          </div>
          <PreviewContainer ref={previewRef} />
        </div>
      </div>

      {/* Global Toast Alerts */}
      <ToastContainer />
    </main>
  );
}
