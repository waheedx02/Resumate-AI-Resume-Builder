'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Sparkles, Plus, Trash2, Briefcase, AlertCircle, Pencil, Check, Info } from 'lucide-react';
import { useResumeStore } from '@/lib/resume-store';
import { resumeTemplates } from '@/lib/templates';
import { useBuilderStep } from '@/lib/steps';
import { countLines } from '@/lib/text';
import type { Experience } from '@/types/resume';

function makeEmptyExperience(): Experience {
  return {
    id: crypto.randomUUID(),
    role: '',
    company: '',
    startDate: '',
    endDate: '',
    description: '',
  };
}

export default function ExperienceStep() {
  const resumeData = useResumeStore((state) => state.resumeData);
  const addExperience = useResumeStore((state) => state.addExperience);
  const updateExperience = useResumeStore((state) => state.updateExperience);
  const removeExperience = useResumeStore((state) => state.removeExperience);
  const updateExperienceLevel = useResumeStore((state) => state.updateExperienceLevel);
  const { index, total } = useBuilderStep();

  const selectedTemplate = resumeTemplates.find((t) => t.id === resumeData.templateId);
  const singlePageMax = selectedTemplate?.maxExperienceEntries ?? 4;
  const descriptionCharLimit = selectedTemplate?.experienceDescriptionCharLimit ?? 180;
  const descriptionMaxLines = selectedTemplate?.experienceDescriptionMaxLines ?? 3;
  const supportsMultiPage = selectedTemplate?.supportsMultiPage ?? false;
  const multiPageMax = selectedTemplate?.multiPageMaxExperienceEntries ?? singlePageMax;

  const experience = resumeData.experience ?? [];

  // Single-page-only templates hard-cap at singlePageMax. Multi-page-capable
  // templates allow past that point (with a heads-up) up to multiPageMax.
  const effectiveMax = supportsMultiPage ? multiPageMax : singlePageMax;
  const atMax = experience.length >= effectiveMax;
  const willSpanMultiplePages = supportsMultiPage && experience.length >= singlePageMax;

  // Tracks which entries are currently open for editing. Entries that
  // already have a role + company (e.g. loaded from a previous session)
  // start collapsed; anything incomplete starts open.
  const [editingIds, setEditingIds] = useState<Set<string>>(
    () => new Set(experience.filter((e) => !e.role || !e.company).map((e) => e.id))
  );

  const openEdit = (id: string) => setEditingIds((prev) => new Set(prev).add(id));
  const closeEdit = (id: string) =>
    setEditingIds((prev) => {
      const next = new Set(prev);
      next.delete(id);
      return next;
    });

  const handleAdd = () => {
    if (atMax) return;
    const newExp = makeEmptyExperience();
    addExperience(newExp);
    openEdit(newExp.id);
  };

  const handleRemove = (id: string) => {
    removeExperience(id);
    closeEdit(id);
  };

  return (
    <div className="max-w-2xl mx-auto px-4 pb-12">
      {/* ---------- Header ---------- */}
      <div className="text-center space-y-4 mb-10">
        <span className="inline-flex items-center gap-1.5 px-3 py-1 bg-teal-400/10 text-teal-400 text-xs font-semibold rounded-full border border-teal-400/20">
          <Sparkles size={12} /> Step {index + 1} of {total}
        </span>
        <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-white">
          Your work experience
        </h1>
        <p className="text-slate-400 text-sm max-w-md mx-auto">
          No experience yet? No problem — skip this step. Otherwise, add your roles, most
          recent first.
        </p>
      </div>

      {/* ---------- Total experience level ---------- */}
      <div className="bg-slate-900/60 border border-slate-800 rounded-2xl p-5 mb-6">
        <label className="block text-xs font-semibold text-slate-300 mb-1.5">
          Total experience
        </label>
        <select
          value={resumeData.experienceLevel ?? ''}
          onChange={(e) => updateExperienceLevel(e.target.value)}
          className={inputClasses}
        >
          <option value="">Select one…</option>
          <option value="Fresher">Fresher / new to this field</option>
          <option value="<1 year">Less than 1 year</option>
          <option value="1-2 years">1–2 years</option>
          <option value="3-5 years">3–5 years</option>
          <option value="5-10 years">5–10 years</option>
          <option value="10+ years">10+ years</option>
        </select>
        <p className="text-[11px] text-slate-500 mt-1.5">
          Helps the AI summary reflect your actual seniority — freshers get summaries that
          highlight potential, not fabricated experience.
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
      {experience.length === 0 && (
        <div className="bg-slate-900/60 border border-dashed border-slate-800 rounded-2xl py-14 text-center text-slate-500 mb-6">
          <Briefcase className="mx-auto mb-3 text-slate-700" size={28} />
          <p className="text-sm">No experience added yet — that&rsquo;s okay.</p>
        </div>
      )}

      {/* ---------- Experience entries ---------- */}
      <div className="space-y-5">
        {experience.map((exp, i) => {
          const charCount = exp.description.length;
          const lineCount = countLines(exp.description);
          const overCharLimit = charCount > descriptionCharLimit;
          const overLineLimit = lineCount > descriptionMaxLines;
          const overLimit = overCharLimit || overLineLimit;
          const isEditing = editingIds.has(exp.id);
          const canMarkDone = Boolean(exp.role && exp.company) && !overLimit;

          /* ---------------- Collapsed summary card ---------------- */
          if (!isEditing) {
            return (
              <div
                key={exp.id}
                className="bg-slate-900/60 border border-slate-800 rounded-2xl p-5 flex items-start justify-between gap-4"
              >
                <div className="min-w-0">
                  <h3 className="font-semibold text-white text-sm">
                    {exp.role}{' '}
                    <span className="text-slate-500 font-normal">· {exp.company}</span>
                  </h3>
                  <p className="text-[11px] text-slate-500 mt-0.5">
                    {exp.startDate} – {exp.endDate}
                  </p>
                  {exp.description && (
                    <ul className="mt-2 space-y-0.5 text-xs text-slate-400">
                      {exp.description
                        .split('\n')
                        .filter(Boolean)
                        .map((line, li) => (
                          <li key={li} className="flex gap-1.5">
                            <span className="text-teal-500">•</span>
                            <span>{line}</span>
                          </li>
                        ))}
                    </ul>
                  )}
                </div>
                <div className="flex items-center gap-3 shrink-0">
                  <button
                    type="button"
                    onClick={() => openEdit(exp.id)}
                    className="inline-flex items-center gap-1 text-xs text-teal-400 hover:text-teal-300 transition"
                  >
                    <Pencil size={12} /> Edit
                  </button>
                  <button
                    type="button"
                    onClick={() => handleRemove(exp.id)}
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
              key={exp.id}
              className="bg-slate-900/60 border border-slate-800 rounded-2xl p-6 sm:p-7 space-y-4"
            >
              <div className="flex items-center justify-between">
                <span className="text-xs font-semibold text-slate-500 uppercase tracking-wide">
                  Role {i + 1}
                </span>
                <button
                  type="button"
                  onClick={() => handleRemove(exp.id)}
                  className="inline-flex items-center gap-1 text-xs text-slate-500 hover:text-red-400 transition"
                >
                  <Trash2 size={13} /> Remove
                </button>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <Field label="Job Title" required>
                  <input
                    type="text"
                    value={exp.role}
                    onChange={(e) => updateExperience(exp.id, { role: e.target.value })}
                    placeholder="Senior Product Designer"
                    className={inputClasses}
                  />
                </Field>
                <Field label="Company" required>
                  <input
                    type="text"
                    value={exp.company}
                    onChange={(e) => updateExperience(exp.id, { company: e.target.value })}
                    placeholder="Northwind Labs"
                    className={inputClasses}
                  />
                </Field>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <Field label="Start Date">
                  <input
                    type="text"
                    value={exp.startDate}
                    onChange={(e) => updateExperience(exp.id, { startDate: e.target.value })}
                    placeholder="2022"
                    className={inputClasses}
                  />
                </Field>
                <Field label="End Date" hint="Use “Present” if this is your current role">
                  <input
                    type="text"
                    value={exp.endDate}
                    onChange={(e) => updateExperience(exp.id, { endDate: e.target.value })}
                    placeholder="Present"
                    className={inputClasses}
                  />
                </Field>
              </div>

              <Field
                label="Description"
                hint={`One achievement per line. Bullet points render automatically. Max ${descriptionMaxLines} lines.`}
              >
                <textarea
                  value={exp.description}
                  onChange={(e) => updateExperience(exp.id, { description: e.target.value })}
                  placeholder={'Led design for the core analytics dashboard, cutting time-to-insight by 35%.\nPartnered with engineering to ship a new design system.'}
                  rows={3}
                  aria-invalid={overLimit}
                  className={`${inputClasses} resize-none ${
                    overLimit ? 'border-red-500/60 focus:border-red-500/60 focus:ring-red-500/20' : ''
                  }`}
                />
                <div className="flex items-center justify-between mt-1">
                  {overLimit ? (
                    <p className="flex items-center gap-1 text-[11px] text-red-400">
                      <AlertCircle size={12} />
                      {overLineLimit
                        ? `Too many lines — max ${descriptionMaxLines}, trim to continue.`
                        : `${charCount - descriptionCharLimit} characters over the limit — trim it to continue.`}
                    </p>
                  ) : (
                    <span />
                  )}
                  <p className={`text-[11px] ${overLimit ? 'text-red-400' : 'text-slate-500'}`}>
                    {charCount}/{descriptionCharLimit} chars · {lineCount}/{descriptionMaxLines} lines
                  </p>
                </div>
              </Field>

              <div className="pt-1">
                <button
                  type="button"
                  onClick={() => closeEdit(exp.id)}
                  disabled={!canMarkDone}
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-teal-400 text-slate-950 text-xs font-bold hover:bg-teal-300 transition disabled:opacity-40 disabled:cursor-not-allowed"
                >
                  <Check size={13} /> Done
                </button>
                {!canMarkDone && (
                  <p className="text-[11px] text-slate-500 mt-1.5">
                    {overLimit
                      ? 'Get the description within the character/line limit to mark this done.'
                      : 'Add a job title and company to mark this done.'}
                  </p>
                )}
              </div>
            </div>
          );
        })}
      </div>

      {/* ---------- Add button / cap messaging ---------- */}
      <div className="mt-6">
        <button
          type="button"
          onClick={handleAdd}
          disabled={atMax}
          className="w-full flex items-center justify-center gap-2 py-3 rounded-xl border border-dashed border-slate-700 text-slate-300 text-sm font-semibold hover:border-teal-400/50 hover:text-teal-400 transition disabled:opacity-40 disabled:cursor-not-allowed disabled:hover:border-slate-700 disabled:hover:text-slate-300"
        >
          <Plus size={15} /> Add another role
        </button>

        {atMax && !supportsMultiPage && (
          <p className="text-[11px] text-slate-500 text-center mt-2">
            {selectedTemplate?.name ?? 'This template'} fits best on a single page, so it&rsquo;s
            capped at {singlePageMax} roles.{' '}
            <Link href="/builder/templates" className="text-teal-400 hover:underline">
              Switch to a multi-page template
            </Link>{' '}
            to add more.
          </p>
        )}

        {atMax && supportsMultiPage && (
          <p className="text-[11px] text-slate-500 text-center mt-2">
            You&rsquo;ve reached the {multiPageMax}-role limit for this template.
          </p>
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