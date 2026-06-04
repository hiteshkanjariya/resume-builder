'use client';

import React from 'react';
import { useToastStore } from '@/hooks/useToast';
import { X, CheckCircle2, AlertCircle, Info, AlertTriangle } from 'lucide-react';

export default function ToastContainer() {
  const { toasts, removeToast } = useToastStore();

  if (toasts.length === 0) return null;

  return (
    <div className="fixed bottom-5 right-5 z-50 flex flex-col gap-2 max-w-sm w-full pointer-events-none">
      {toasts.map((toast) => {
        let bgColor = 'bg-slate-900 border-slate-800 text-slate-100';
        let Icon = Info;
        let iconColor = 'text-blue-400';

        switch (toast.type) {
          case 'success':
            bgColor = 'bg-emerald-950 border-emerald-800/50 text-emerald-100';
            Icon = CheckCircle2;
            iconColor = 'text-emerald-400';
            break;
          case 'error':
            bgColor = 'bg-rose-950 border-rose-800/50 text-rose-100';
            Icon = AlertCircle;
            iconColor = 'text-rose-400';
            break;
          case 'warning':
            bgColor = 'bg-amber-950 border-amber-800/50 text-amber-100';
            Icon = AlertTriangle;
            iconColor = 'text-amber-400';
            break;
          case 'info':
            bgColor = 'bg-blue-950 border-blue-800/50 text-blue-100';
            Icon = Info;
            iconColor = 'text-blue-400';
            break;
        }

        return (
          <div
            key={toast.id}
            className={`flex items-center justify-between p-4 rounded-xl border shadow-2xl backdrop-blur-md transition-all duration-300 transform translate-y-0 animate-fade-in pointer-events-auto ${bgColor}`}
          >
            <div className="flex items-center gap-3">
              <Icon className={`w-5 h-5 shrink-0 ${iconColor}`} />
              <p className="text-sm font-medium">{toast.message}</p>
            </div>
            <button
              onClick={() => removeToast(toast.id)}
              className="ml-4 p-1 rounded-lg hover:bg-white/10 text-white/60 hover:text-white transition-colors"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        );
      })}
    </div>
  );
}
