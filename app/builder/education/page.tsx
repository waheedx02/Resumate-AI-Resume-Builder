'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Sparkles, Plus, Trash2, GraduationCap, Pencil, Check, X, Languages, Info } from 'lucide-react';
import { useResumeStore } from '@/lib/resume-store';
import { resumeTemplates } from '@/lib/templates';
import { useBuilderStep } from '@/lib/steps';
import type { Education } from '@/types/resume';

function makeEmptyEducation(): Education {
  return {
    id: crypto.randomUUID(),
    degree: '',
    institution: '',
    startDate: '',
    endDate: '',
  };
}

export default function EducationStep() {
  const resumeData = useResumeStore((state) => state.resumeData);
  const addEducation = useResumeStore((state) => state.addEducation);
  const updateEducation = useResumeStore((state) => state.updateEducation);
  const removeEducation = useResumeStore((state) => state.removeEducation);
  const updateLanguages = useResumeStore((state) => state.updateLanguages);
  const { index, total } = useBuilderStep();

  const selectedTemplate = resumeTemplates.find((t) => t.id === resumeData.templateId);
  const singlePageMax = selectedTemplate?.maxEducationEntries ?? 4;
  const supportsMultiPage = selectedTemplate?.supportsMultiPage ?? false;
  const multiPageMax = selectedTemplate?.multiPageMaxEducationEntries ?? singlePageMax;

  const education = resumeData.education ?? [];
  const languages = resumeData.languages ?? [];

  const effectiveMax = supportsMultiPage ? multiPageMax : singlePageMax;
  const atMax = education.length >= effectiveMax;
  const willSpanMultiplePages = supportsMultiPage && education.length >= singlePageMax;

  // Same collapse/edit pattern as the Experience step, for consistency.
  const [editingIds, setEditingIds] = useState<Set<string>>(
    () => new Set(education.filter((e) => !e.degree || !e.institution).map((e) => e.id))
  );
  const [langInput, setLangInput] = useState('');

  const openEdit = (id: string) => setEditingIds((prev) => new Set(prev).add(id));
  const closeEdit = (id: string) =>
    setEditingIds((prev) => {
      const next = new Set(prev);
      next.delete(id);
      return next;
    });

  const handleAdd = () => {
    if (atMax) return;
    const newEdu = makeEmptyEducation();
    addEducation(newEdu);
    openEdit(newEdu.id);
  };

  const handleRemove = (id: string) => {
    removeEducation(id);
    closeEdit(id);
  };

  const addLanguage = () => {
    const value = langInput.trim();
    if (!value) return;
    if (languages.some((l) => l.toLowerCase() === value.toLowerCase())) {
      setLangInput('');
      return;
    }
    updateLanguages([...languages, value]);
    setLangInput('');
  };

  const removeLanguage = (lang: string) => {
    updateLanguages(languages.filter((l) => l !== lang));
  };

  return (
    <div className="max-w-2xl mx-auto px-4 pb-12">
      {/* ---------- Header ---------- */}
      <div className="text-center space-y-4 mb-10">
        <span className="inline-flex items-center gap-1.5 px-3 py-1 bg-teal-400/10 text-teal-400 text-xs font-semibold rounded-full border border-teal-400/20">
          <Sparkles size={12} /> Step {index + 1} of {total}
        </span>
        <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-white">
          Education &amp; languages
        </h1>
        <p className="text-slate-400 text-sm max-w-md mx-auto">
          Both are optional — add what&rsquo;s relevant and skip the rest.
        </p>
      </div>

      {/* ---------- Multi-page notice ---------- */}
      {willSpanMultiplePages && !atMax && (
        <div className="flex items-start gap-2.5 bg-teal-400/5 border border-teal-400/20 rounded-xl px-4 py-3 mb-6">
          <Info size={15} className="text-teal-400 shrink-0 mt-0.5" />
          <p className="text-xs text-slate-300">
            You&rsquo;ve gone past what comfortably fits on one page — your resume will now
            flow onto a second page. {selectedTemplate?.name} is built to handle that cleanly.
          </p>
        </div>
      )}

      {/* ---------- Empty state ---------- */}
      {education.length === 0 && (
        <div className="bg-slate-900/60 border border-dashed border-slate-800 rounded-2xl py-14 text-center text-slate-500 mb-6">
          <GraduationCap className="mx-auto mb-3 text-slate-700" size={28} />
          <p className="text-sm">No education added yet.</p>
        </div>
      )}

      {/* ---------- Education entries ---------- */}
      <div className="space-y-5">
        {education.map((edu, i) => {
          const isEditing = editingIds.has(edu.id);
          const canMarkDone = Boolean(edu.degree && edu.institution);

          /* ---------------- Collapsed summary card ---------------- */
          if (!isEditing) {
            return (
              <div
                key={edu.id}
                className="bg-slate-900/60 border border-slate-800 rounded-2xl p-5 flex items-start justify-between gap-4"
              >
                <div className="min-w-0">
                  <h3 className="font-semibold text-white text-sm">{edu.degree}</h3>
                  <p className="text-xs text-slate-400 mt-0.5">{edu.institution}</p>
                  <p className="text-[11px] text-slate-500 mt-0.5">
                    {edu.startDate} – {edu.endDate}
                  </p>
                </div>
                <div className="flex items-center gap-3 shrink-0">
                  <button
                    type="button"
                    onClick={() => openEdit(edu.id)}
                    className="inline-flex items-center gap-1 text-xs text-teal-400 hover:text-teal-300 transition"
                  >
                    <Pencil size={12} /> Edit
                  </button>
                  <button
                    type="button"
                    onClick={() => handleRemove(edu.id)}
                    className="inline-flex items-center gap-1 text-xs text-slate-500 hover:text-red-400 transition"
                  >
                    <Trash2 size={13} />
                  </button>
                </div>
              </div>
            );
          }

          /* ------------------- Editable form card ------------------- */
          return (
            <div
              key={edu.id}
              className="bg-slate-900/60 border border-slate-800 rounded-2xl p-6 sm:p-7 space-y-4"
            >
              <div className="flex items-center justify-between">
                <span className="text-xs font-semibold text-slate-500 uppercase tracking-wide">
                  Education {i + 1}
                </span>
                <button
                  type="button"
                  onClick={() => handleRemove(edu.id)}
                  className="inline-flex items-center gap-1 text-xs text-slate-500 hover:text-red-400 transition"
                >
                  <Trash2 size={13} /> Remove
                </button>
              </div>

              <Field label="Degree" required>
                <input
                  type="text"
                  value={edu.degree}
                  onChange={(e) => updateEducation(edu.id, { degree: e.target.value })}
                  placeholder="BFA, Interaction Design"
                  className={inputClasses}
                />
              </Field>

              <Field label="Institution" required>
                <input
                  type="text"
                  value={edu.institution}
                  onChange={(e) => updateEducation(edu.id, { institution: e.target.value })}
                  placeholder="Rhode Island School of Design"
                  className={inputClasses}
                />
              </Field>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <Field label="Start Date">
                  <input
                    type="text"
                    value={edu.startDate}
                    onChange={(e) => updateEducation(edu.id, { startDate: e.target.value })}
                    placeholder="2015"
                    className={inputClasses}
                  />
                </Field>
                <Field label="End Date">
                  <input
                    type="text"
                    value={edu.endDate}
                    onChange={(e) => updateEducation(edu.id, { endDate: e.target.value })}
                    placeholder="2019"
                    className={inputClasses}
                  />
                </Field>
              </div>

              <div className="pt-1">
                <button
                  type="button"
                  onClick={() => closeEdit(edu.id)}
                  disabled={!canMarkDone}
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-teal-400 text-slate-950 text-xs font-bold hover:bg-teal-300 transition disabled:opacity-40 disabled:cursor-not-allowed"
                >
                  <Check size={13} /> Done
                </button>
                {!canMarkDone && (
                  <p className="text-[11px] text-slate-500 mt-1.5">
                    Add a degree and institution to mark this done.
                  </p>
                )}
              </div>
            </div>
          );
        })}
      </div>

      {/* ---------- Add education button / cap messaging ---------- */}
      <div className="mt-6 mb-10">
        <button
          type="button"
          onClick={handleAdd}
          disabled={atMax}
          className="w-full flex items-center justify-center gap-2 py-3 rounded-xl border border-dashed border-slate-700 text-slate-300 text-sm font-semibold hover:border-teal-400/50 hover:text-teal-400 transition disabled:opacity-40 disabled:cursor-not-allowed disabled:hover:border-slate-700 disabled:hover:text-slate-300"
        >
          <Plus size={15} /> Add education
        </button>

        {atMax && !supportsMultiPage && (
          <p className="text-[11px] text-slate-500 text-center mt-2">
            {selectedTemplate?.name ?? 'This template'} fits best on a single page, so it&rsquo;s
            capped at {singlePageMax} entries.{' '}
            <Link href="/builder/templates" className="text-teal-400 hover:underline">
              Switch to a multi-page template
            </Link>{' '}
            to add more.
          </p>
        )}

        {atMax && supportsMultiPage && (
          <p className="text-[11px] text-slate-500 text-center mt-2">
            You&rsquo;ve reached the {multiPageMax}-entry limit for this template.
          </p>
        )}
      </div>

      {/* ---------- Languages ---------- */}
      <div className="bg-slate-900/60 border border-slate-800 rounded-2xl p-6 sm:p-7 space-y-3">
        <label className="flex items-center gap-1.5 text-xs font-semibold text-slate-300">
          <Languages size={13} /> Languages
        </label>
        <div className="flex gap-2">
          <input
            type="text"
            value={langInput}
            onChange={(e) => setLangInput(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ',') {
                e.preventDefault();
                addLanguage();
              }
            }}
            placeholder="Type a language and press Enter"
            className={inputClasses}
          />
          <button
            type="button"
            onClick={addLanguage}
            className="px-4 rounded-xl bg-slate-800 text-slate-200 text-sm font-semibold hover:bg-slate-700 transition shrink-0"
          >
            Add
          </button>
        </div>

        {languages.length > 0 && (
          <div className="flex flex-wrap gap-2 pt-1">
            {languages.map((lang) => (
              <span
                key={lang}
                className="inline-flex items-center gap-1.5 rounded-full bg-teal-400/10 border border-teal-400/20 text-teal-300 text-xs font-medium px-3 py-1"
              >
                {lang}
                <button
                  type="button"
                  onClick={() => removeLanguage(lang)}
                  className="hover:text-white transition"
                  aria-label={`Remove ${lang}`}
                >
                  <X size={11} />
                </button>
              </span>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/*  Small local helpers                                                */
/* ------------------------------------------------------------------ */

const inputClasses =
  'w-full bg-slate-950/60 border border-slate-800 rounded-xl px-4 py-2.5 text-sm text-slate-200 placeholder-slate-600 focus:outline-none focus:border-teal-400/50 focus:ring-2 focus:ring-teal-400/20 transition';

function Field({
  label,
  hint,
  required,
  children,
}: {
  label: string;
  hint?: string;
  required?: boolean;
  children: React.ReactNode;
}) {
  return (
    <div>
      <label className="block text-xs font-semibold text-slate-300 mb-1.5">
        {label} {required && <span className="text-teal-400">*</span>}
      </label>
      {children}
      {hint && <p className="text-[11px] text-slate-500 mt-1">{hint}</p>}
    </div>
  );
}