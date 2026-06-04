'use client';

import React, { forwardRef } from 'react';
import { useResumeStore } from '@/store/useResumeStore';
import ModernTemplate from '../templates/ModernTemplate';
import ExecutiveTemplate from '../templates/ExecutiveTemplate';
import CleanMinimalTemplate from '../templates/CleanMinimalTemplate';
import CreativeTemplate from '../templates/CreativeTemplate';

interface PreviewContainerProps {}

// We wrap the inner preview with forwardRef so react-to-print can print it
const ResumePrintComponent = forwardRef<HTMLDivElement, { activeTemplate: string; resumeData: any; sectionOrder: string[] }>(
  ({ activeTemplate, resumeData, sectionOrder }, ref) => {
    const renderTemplate = () => {
      switch (activeTemplate) {
        case 'modern':
          return <ModernTemplate data={resumeData} sectionOrder={sectionOrder} />;
        case 'executive':
          return <ExecutiveTemplate data={resumeData} sectionOrder={sectionOrder} />;
        case 'clean':
          return <CleanMinimalTemplate data={resumeData} sectionOrder={sectionOrder} />;
        case 'creative':
          return <CreativeTemplate data={resumeData} sectionOrder={sectionOrder} />;
        default:
          return <ModernTemplate data={resumeData} sectionOrder={sectionOrder} />;
      }
    };

    return (
      <div ref={ref} className="w-full bg-white print:shadow-none print:p-0">
        {renderTemplate()}
      </div>
    );
  }
);

ResumePrintComponent.displayName = 'ResumePrintComponent';

export default forwardRef<HTMLDivElement, PreviewContainerProps>((props, ref) => {
  const { resumeData, activeTemplate, sectionOrder } = useResumeStore();

  return (
    <div className="w-full h-full bg-slate-100 rounded-3xl p-4 md:p-6 overflow-y-auto max-h-[calc(100vh-190px)] flex justify-center border border-slate-200/80 shadow-inner scrollbar-thin">
      <div className="w-full max-w-[800px] shadow-2xl rounded-2xl overflow-hidden bg-white border border-slate-200 origin-top scale-100 print:scale-100 print:shadow-none">
        <ResumePrintComponent
          ref={ref}
          activeTemplate={activeTemplate}
          resumeData={resumeData}
          sectionOrder={sectionOrder}
        />
      </div>
    </div>
  );
});
