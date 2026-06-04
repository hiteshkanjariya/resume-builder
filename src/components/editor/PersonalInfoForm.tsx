'use client';

import React from 'react';
import { useResumeStore } from '@/store/useResumeStore';

export default function PersonalInfoForm() {
  const { resumeData, updatePersonalInfo } = useResumeStore();
  const { personalInfo } = resumeData;

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    updatePersonalInfo({ [name]: value });
  };

  return (
    <div className="flex flex-col gap-4">
      <div>
        <h2 className="text-lg font-bold text-slate-800">Personal Information</h2>
        <p className="text-xs text-slate-500">Provide your basic contact information and job title.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-2">
        <div className="flex flex-col gap-1.5">
          <label className="text-xs font-semibold text-slate-600">Full Name</label>
          <input
            type="text"
            name="fullName"
            value={personalInfo.fullName || ''}
            onChange={handleChange}
            placeholder="e.g. Alex Morgan"
            className="w-full px-3.5 py-2 text-sm rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-600 transition-all bg-white text-slate-850"
          />
        </div>

        <div className="flex flex-col gap-1.5">
          <label className="text-xs font-semibold text-slate-600">Job Title</label>
          <input
            type="text"
            name="title"
            value={personalInfo.title || ''}
            onChange={handleChange}
            placeholder="e.g. Senior Full-Stack Developer"
            className="w-full px-3.5 py-2 text-sm rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-600 transition-all bg-white text-slate-850"
          />
        </div>

        <div className="flex flex-col gap-1.5">
          <label className="text-xs font-semibold text-slate-600">Email Address</label>
          <input
            type="email"
            name="email"
            value={personalInfo.email || ''}
            onChange={handleChange}
            placeholder="e.g. alex.morgan@dev.com"
            className="w-full px-3.5 py-2 text-sm rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-600 transition-all bg-white text-slate-850"
          />
        </div>

        <div className="flex flex-col gap-1.5">
          <label className="text-xs font-semibold text-slate-600">Phone Number</label>
          <input
            type="text"
            name="phone"
            value={personalInfo.phone || ''}
            onChange={handleChange}
            placeholder="e.g. +1 (555) 019-2834"
            className="w-full px-3.5 py-2 text-sm rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-600 transition-all bg-white text-slate-850"
          />
        </div>

        <div className="flex flex-col gap-1.5">
          <label className="text-xs font-semibold text-slate-600">Location</label>
          <input
            type="text"
            name="location"
            value={personalInfo.location || ''}
            onChange={handleChange}
            placeholder="e.g. San Francisco, CA"
            className="w-full px-3.5 py-2 text-sm rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-600 transition-all bg-white text-slate-850"
          />
        </div>

        <div className="flex flex-col gap-1.5">
          <label className="text-xs font-semibold text-slate-600">Website</label>
          <input
            type="text"
            name="website"
            value={personalInfo.website || ''}
            onChange={handleChange}
            placeholder="e.g. alexmorgan.dev"
            className="w-full px-3.5 py-2 text-sm rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-600 transition-all bg-white text-slate-850"
          />
        </div>

        <div className="flex flex-col gap-1.5">
          <label className="text-xs font-semibold text-slate-600">GitHub Profile</label>
          <input
            type="text"
            name="github"
            value={personalInfo.github || ''}
            onChange={handleChange}
            placeholder="e.g. github.com/alexmorgan"
            className="w-full px-3.5 py-2 text-sm rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-600 transition-all bg-white text-slate-850"
          />
        </div>

        <div className="flex flex-col gap-1.5">
          <label className="text-xs font-semibold text-slate-600">LinkedIn Profile</label>
          <input
            type="text"
            name="linkedin"
            value={personalInfo.linkedin || ''}
            onChange={handleChange}
            placeholder="e.g. linkedin.com/in/alexmorgan"
            className="w-full px-3.5 py-2 text-sm rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-600 transition-all bg-white text-slate-850"
          />
        </div>
      </div>
    </div>
  );
}
