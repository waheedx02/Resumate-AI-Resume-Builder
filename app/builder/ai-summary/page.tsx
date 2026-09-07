'use client';

import { useState } from 'react';
import { Sparkles, RefreshCw, AlertCircle, Wand2 } from 'lucide-react';
import { useResumeStore } from '@/lib/resume-store';
import { resumeTemplates } from '@/lib/templates';
import { useBuilderStep } from '@/lib/steps';
import { countWords } from '@/lib/text';

export default function AiSummaryStep() {
  const resumeData = useResumeStore((state) => state.resumeData);
  const updateSummary = useResumeStore((state) => state.updateSummary);
  const { index, total } = useBuilderStep();

  const selectedTemplate = resumeTemplates.find((t) => t.id === resumeData.templateId);
  const summaryWordLimit = selectedTemplate?.summaryWordLimit ?? 45;

  const [isGenerating, setIsGenerating] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const wordCount = countWords(resumeData.summary);
  const overLimit = wordCount > summaryWordLimit;

  // ASSUMPTION FLAGGED: this payload/response shape is a guess based on
  // the file tree (app/api/generate-summary/route.ts, lib/gemini.ts)
  // existing but not having been reviewed yet. Confirm and adjust the
  // field names / response key ("summary") against the real route.
  const generateSummary = async () => {
    setIsGenerating(true);
    setError(null);
    try {
      const res = await fetch('/api/generate-summary', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          title: resumeData.personalInfo?.title,
          experienceLevel: resumeData.experienceLevel,
          experience: resumeData.experience,
          education: resumeData.education,
          skills: resumeData.skills,
          tools: resumeData.tools,
          languages: resumeData.languages,
          wordLimit: summaryWordLimit,
        }),
      });

      if (!res.ok) {
        const errorBody = await res.json().catch(() => null);
        throw new Error(errorBody?.error || `Request failed with status ${res.status}`);
      }

      const data = await res.json();
      const generated: string = data.summary ?? '';
      updateSummary(generated);
    } catch (err) {
      console.error(err);
      const message = err instanceof Error ? err.message : 'Unknown error';
      setError(`Couldn't generate a summary: ${message}. You can write one yourself below.`);
    } finally {
      setIsGenerating(false);
    }
  };

  return (
    <div className="max-w-2xl mx-auto px-4 pb-12">
      {/* ---------- Header ---------- */}
      <div className="text-center space-y-4 mb-10">
        <span className="inline-flex items-center gap-1.5 px-3 py-1 bg-teal-400/10 text-teal-400 text-xs font-semibold rounded-full border border-teal-400/20">
          <Sparkles size={12} /> Step {index + 1} of {total}
        </span>
        <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-white">
          Your professional summary
        </h1>
        <p className="text-slate-400 text-sm max-w-md mx-auto">
          We&rsquo;ll draft this from what you&rsquo;ve entered so far. Edit it however you like
          afterward — it&rsquo;s yours.
        </p>
      </div>

      <div className="bg-slate-900/60 border border-slate-800 rounded-2xl p-6 sm:p-7 space-y-4">
        {!resumeData.summary && !isGenerating && (
          <button
            type="button"
            onClick={generateSummary}
            className="w-full flex items-center justify-center gap-2 py-3 rounded-xl bg-teal-400 text-slate-950 text-sm font-bold hover:bg-teal-300 transition"
          >
            <Wand2 size={15} /> Generate summary with AI
          </button>
        )}

        {isGenerating && (
          <div className="flex items-center justify-center gap-2 py-6 text-slate-400 text-sm">
            <RefreshCw size={15} className="animate-spin" /> Writing your summary…
          </div>
        )}

        {error && (
          <p className="flex items-center gap-1.5 text-xs text-red-400">
            <AlertCircle size={13} /> {error}
          </p>
        )}

        {(resumeData.summary || (!isGenerating && error)) && (
          <>
            <label className="block text-xs font-semibold text-slate-300">
              Summary — edit freely
            </label>
            <textarea
              value={resumeData.summary}
              onChange={(e) => updateSummary(e.target.value)}
              rows={6}
              placeholder="Write a short summary of your professional background…"
              aria-invalid={overLimit}
              className={`w-full bg-slate-950/60 border rounded-xl px-4 py-3 text-sm text-slate-200 placeholder-slate-600 focus:outline-none focus:ring-2 transition resize-none ${
                overLimit
                  ? 'border-red-500/60 focus:border-red-500/60 focus:ring-red-500/20'
                  : 'border-slate-800 focus:border-teal-400/50 focus:ring-teal-400/20'
              }`}
            />
            <div className="flex items-center justify-between">
              {overLimit ? (
                <p className="flex items-center gap-1 text-[11px] text-red-400">
                  <AlertCircle size={12} />
                  {wordCount - summaryWordLimit} words over the limit — trim it to continue.
                </p>
              ) : (
                <span />
              )}
              <p className={`text-[11px] ${overLimit ? 'text-red-400' : 'text-slate-500'}`}>
                {wordCount}/{summaryWordLimit} words
              </p>
            </div>

            <button
              type="button"
              onClick={generateSummary}
              disabled={isGenerating}
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-teal-400 hover:text-teal-300 transition disabled:opacity-40"
            >
              <RefreshCw size={12} /> Regenerate
            </button>
          </>
        )}
      </div>
    </div>
  );
}