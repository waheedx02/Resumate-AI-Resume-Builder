'use client';

import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { useTransition } from 'react';
import { Loader2 } from "lucide-react";
import { useResumeStore } from '@/lib/resume-store';
import { resumeTemplates } from '@/lib/templates';
import { BUILDER_STEPS } from '@/lib/steps';
import { countWords, countLines } from '@/lib/text';

export default function BuilderLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();

  const [isPending, startTransition] = useTransition();
  const resumeData = useResumeStore((state) => state.resumeData);

  const currentStepIndex = BUILDER_STEPS.findIndex((step) => step.path === pathname);
  const activeStep = currentStepIndex !== -1 ? currentStepIndex : 0;

  // Validation checks per step — keyed by path rather than index, so
  // reordering BUILDER_STEPS later can't silently point this at the
  // wrong step.
  const isStepValid = (path: string) => {
    switch (path) {
      case '/builder/templates':
        return Boolean(resumeData.templateId);
      case '/builder/personal-info':
        return Boolean(
          resumeData.personalInfo?.firstName &&
          resumeData.personalInfo?.lastName &&
          resumeData.personalInfo?.email
        );
      case '/builder/experience': {
        // Experience itself is optional — freshers/interns may have none.
        // What's still enforced is that any entry that DOES exist stays
        // within the selected template's character and line-count limits
        // (word count alone doesn't stop many short garbage lines).
        const template = resumeTemplates.find((t) => t.id === resumeData.templateId);
        const charLimit = template?.experienceDescriptionCharLimit ?? Infinity;
        const maxLines = template?.experienceDescriptionMaxLines ?? Infinity;
        return (resumeData.experience ?? []).every(
          (exp) =>
            exp.description.length <= charLimit && countLines(exp.description) <= maxLines
        );
      }
      case '/builder/education':
        return true; // education + languages are both optional
      case '/builder/skills':
        return resumeData.skills?.length > 0; // tools (same page) stay optional
      case '/builder/ai-summary': {
        const template = resumeTemplates.find((t) => t.id === resumeData.templateId);
        const summaryWordLimit = template?.summaryWordLimit ?? Infinity;
        return Boolean(resumeData.summary) && countWords(resumeData.summary) <= summaryWordLimit;
      }
      default:
        return true;
    }
  };

  const handleNext = () => {
      if (currentStepIndex < BUILDER_STEPS.length - 1) {
        startTransition(() => {
          router.push(BUILDER_STEPS[currentStepIndex + 1].path);
        });
      }
    };

  const handleBack = () => {
    if (currentStepIndex > 0) {
      router.push(BUILDER_STEPS[currentStepIndex - 1].path);
    }
  };

  const isNextDisabled = !isStepValid(pathname);

  return (
    <div className="min-h-screen bg-[#0B132B] text-white flex flex-col justify-between">
      {/* Header Bar */}
      <header className="border-b border-slate-800 bg-[#0B132B]/90 backdrop-blur sticky top-0 z-50">
        <div className="max-w-6xl mx-auto px-4 py-4 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2">
            <span className="w-8 h-8 rounded-lg bg-teal-400 text-slate-900 font-bold flex items-center justify-center text-lg">
              R
            </span>
            <span className="text-xl font-bold tracking-tight">
              Resu<span className="text-teal-400">Mate</span>
            </span>
          </Link>

          {/* Stepper Navigation */}
          <div className="hidden md:flex items-center gap-2">
            {BUILDER_STEPS.map((step, idx) => {
              const isActive = idx === currentStepIndex;
              const isCompleted = idx < currentStepIndex;

              return (
                <div key={step.id} className="flex items-center gap-2">
                  <div
                    className={`flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-medium border transition ${
                      isActive
                        ? 'bg-teal-400/10 border-teal-400 text-teal-400'
                        : isCompleted
                        ? 'border-slate-700 bg-slate-800/50 text-slate-300'
                        : 'border-slate-800 text-slate-500'
                    }`}
                  >
                    <span
                      className={`w-4 h-4 rounded-full flex items-center justify-center text-[10px] ${
                        isActive
                          ? 'bg-teal-400 text-slate-900 font-bold'
                          : isCompleted
                          ? 'bg-slate-700 text-slate-300'
                          : 'bg-slate-800 text-slate-500'
                      }`}
                    >
                      {step.id}
                    </span>
                    {step.name}
                  </div>
                  {idx < BUILDER_STEPS.length - 1 && <span className="text-slate-700 text-xs">/</span>}
                </div>
              );
            })}
          </div>
        </div>

        {/* Top Progress Line */}
        <div className="w-full bg-slate-800 h-1">
          <div
            className="bg-teal-400 h-1 transition-all duration-300"
            style={{ width: `${((activeStep + 1) / BUILDER_STEPS.length) * 100}%` }}
          />
        </div>
      </header>

      {/* Main Step Page Content */}
      <main className="flex-1 max-w-5xl w-full mx-auto p-6">{children}</main>

      {/* Sticky Bottom Navigation Controls */}
      <footer className="border-t border-slate-800 bg-[#0F172A] py-4 px-6 sticky bottom-0 z-40">
        <div className="max-w-5xl mx-auto flex justify-between items-center">
          <button
            onClick={handleBack}
            disabled={currentStepIndex <= 0}
            className="px-5 py-2.5 rounded-lg border border-slate-700 text-slate-300 hover:bg-slate-800 transition text-sm font-medium disabled:opacity-40 disabled:cursor-not-allowed"
          >
            Back
          </button>

          <span className="text-xs text-slate-400">
            Step {currentStepIndex + 1} of {BUILDER_STEPS.length}
          </span>

          <button
            onClick={handleNext}
            disabled={isNextDisabled || currentStepIndex >= BUILDER_STEPS.length - 1 || isPending}
            className="inline-flex items-center justify-center gap-2 px-6 py-2.5 rounded-lg bg-teal-400 text-slate-950 hover:bg-[#0EA5E9] transition text-sm font-semibold disabled:opacity-40 disabled:cursor-not-allowed"
          >
            {isPending ? (
              <>
                <Loader2 className="h-4 w-4 animate-spin" />
                <span>Loading...</span>
              </>
            ) : (
              <span>Continue →</span>
            )}
          </button>
        </div>
      </footer>
    </div>
  );
}