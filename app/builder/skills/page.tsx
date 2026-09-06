'use client';

import { useState } from 'react';
import { Sparkles, X, Lightbulb, Wrench } from 'lucide-react';
import { useResumeStore } from '@/lib/resume-store';
import { resumeTemplates } from '@/lib/templates';
import { useBuilderStep } from '@/lib/steps';

/* ------------------------------------------------------------------ */
/*  Reusable tag input — used for both Skills and Tools on this page   */
/* ------------------------------------------------------------------ */
function TagInput({
  items,
  onChange,
  placeholder,
  max,
}: {
  items: string[];
  onChange: (next: string[]) => void;
  placeholder: string;
  max?: number;
}) {
  const [input, setInput] = useState('');
  const atMax = max !== undefined && items.length >= max;

  const add = () => {
    const value = input.trim();
    if (!value || atMax) return;
    if (items.some((i) => i.toLowerCase() === value.toLowerCase())) {
      setInput('');
      return;
    }
    onChange([...items, value]);
    setInput('');
  };

  const remove = (item: string) => onChange(items.filter((i) => i !== item));

  return (
    <div className="space-y-3">
      <div className="flex gap-2">
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === 'Enter' || e.key === ',') {
              e.preventDefault();
              add();
            }
          }}
          disabled={atMax}
          placeholder={atMax ? 'Limit reached' : placeholder}
          className={`${inputClasses} disabled:opacity-40 disabled:cursor-not-allowed`}
        />
        <button
          type="button"
          onClick={add}
          disabled={atMax}
          className="px-4 rounded-xl bg-slate-800 text-slate-200 text-sm font-semibold hover:bg-slate-700 transition shrink-0 disabled:opacity-40 disabled:cursor-not-allowed"
        >
          Add
        </button>
      </div>

      {items.length > 0 && (
        <div className="flex flex-wrap gap-2">
          {items.map((item) => (
            <span
              key={item}
              className="inline-flex items-center gap-1.5 rounded-full bg-teal-400/10 border border-teal-400/20 text-teal-300 text-xs font-medium px-3 py-1"
            >
              {item}
              <button
                type="button"
                onClick={() => remove(item)}
                className="hover:text-white transition"
                aria-label={`Remove ${item}`}
              >
                <X size={11} />
              </button>
            </span>
          ))}
        </div>
      )}

      {max !== undefined && (
        <p className={`text-[11px] ${atMax ? 'text-amber-400' : 'text-slate-500'}`}>
          {items.length}/{max} added
        </p>
      )}
    </div>
  );
}

/* ------------------------------------------------------------------ */
/*  Component                                                          */
/* ------------------------------------------------------------------ */

export default function SkillsStep() {
  const resumeData = useResumeStore((state) => state.resumeData);
  const updateSkills = useResumeStore((state) => state.updateSkills);
  const updateTools = useResumeStore((state) => state.updateTools);
  const { index, total } = useBuilderStep();

  const selectedTemplate = resumeTemplates.find((t) => t.id === resumeData.templateId);
  const maxSkills = selectedTemplate?.maxSkills ?? 10;
  const maxTools = selectedTemplate?.maxTools ?? 10;

  const skills = resumeData.skills ?? [];
  const tools = resumeData.tools ?? [];

  return (
    <div className="max-w-2xl mx-auto px-4 pb-12">
      {/* ---------- Header ---------- */}
      <div className="text-center space-y-4 mb-10">
        <span className="inline-flex items-center gap-1.5 px-3 py-1 bg-teal-400/10 text-teal-400 text-xs font-semibold rounded-full border border-teal-400/20">
          <Sparkles size={12} /> Step {index + 1} of {total}
        </span>
        <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-white">
          Skills &amp; tools
        </h1>
        <p className="text-slate-400 text-sm max-w-md mx-auto">
          Add at least one skill. Tools are optional — list the software or platforms you use.
        </p>
      </div>

      {/* ---------- Skills ---------- */}
      <div className="bg-slate-900/60 border border-slate-800 rounded-2xl p-6 sm:p-7 space-y-3 mb-6">
        <label className="flex items-center gap-1.5 text-xs font-semibold text-slate-300">
          <Lightbulb size={13} /> Skills <span className="text-teal-400">*</span>
        </label>
        <TagInput
          items={skills}
          onChange={updateSkills}
          placeholder="Type a skill and press Enter"
          max={maxSkills}
        />
        {skills.length >= maxSkills && (
          <p className="text-[11px] text-slate-500">
            {selectedTemplate?.name ?? 'This template'} fits up to {maxSkills} skills cleanly —
            pick the ones most relevant to the role.
          </p>
        )}
      </div>

      {/* ---------- Tools ---------- */}
      <div className="bg-slate-900/60 border border-slate-800 rounded-2xl p-6 sm:p-7 space-y-3">
        <label className="flex items-center gap-1.5 text-xs font-semibold text-slate-300">
          <Wrench size={13} /> Tools{' '}
          <span className="text-slate-500 font-normal normal-case">(optional)</span>
        </label>
        <TagInput
          items={tools}
          onChange={updateTools}
          placeholder="Type a tool and press Enter"
          max={maxTools}
        />
        {tools.length >= maxTools && (
          <p className="text-[11px] text-slate-500">
            {selectedTemplate?.name ?? 'This template'} fits up to {maxTools} tools cleanly.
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