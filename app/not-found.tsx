'use client';

import { useRouter } from 'next/navigation';
import { Home, ArrowRight, FileQuestion, LayoutTemplate } from 'lucide-react';

export default function NotFound() {
  const router = useRouter();

  return (
    <div className="relative min-h-screen bg-[#0B1220] text-slate-200 font-sans overflow-hidden flex items-center justify-center px-5">
      {/* glow accent */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[350px] bg-teal-500/10 blur-[120px] rounded-full pointer-events-none" />

      <div className="relative text-center space-y-7 max-w-lg mx-auto py-20">
        {/* icon */}
        <div className="mx-auto w-16 h-16 rounded-2xl bg-teal-400/10 border border-teal-400/20 text-teal-300 flex items-center justify-center">
          <FileQuestion size={28} />
        </div>

        {/* big 404 */}
        <h1 className="text-7xl sm:text-8xl font-extrabold tracking-tight leading-none">
          <span className="text-white">4</span>
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-teal-300 to-emerald-400">0</span>
          <span className="text-white">4</span>
        </h1>

        <div className="space-y-3">
          <h2 className="text-xl sm:text-2xl font-bold text-white">This page took a wrong turn</h2>
          <p className="text-slate-400 text-sm leading-relaxed max-w-sm mx-auto">
            The page you&apos;re looking for doesn&apos;t exist or may have moved.
            Your resume progress is safe — pick up right where you left off.
          </p>
        </div>

        {/* actions */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-2">
          <button
            onClick={() => router.push('/')}
            className="group flex items-center gap-2 bg-teal-400 text-slate-950 font-bold px-6 py-3 rounded-xl hover:bg-teal-300 transition-all shadow-lg shadow-teal-400/25 text-sm"
          >
            <Home size={15} /> Back to home
          </button>
          <button
            onClick={() => router.push('/builder/templates')}
            className="flex items-center gap-2 px-6 py-3 rounded-xl text-sm font-semibold text-slate-200 border border-slate-700 bg-slate-900/60 hover:bg-slate-800 hover:border-slate-600 transition-all"
          >
            <LayoutTemplate size={15} /> Start building
            <ArrowRight size={14} />
          </button>
        </div>

        {/* helpful links */}
        <div className="pt-4 flex flex-wrap items-center justify-center gap-x-5 gap-y-2 text-[12.5px] text-slate-500">
          <span>Helpful links:</span>
          <a href="/builder/templates" className="text-slate-400 hover:text-teal-300 transition-colors">Templates</a>
          <a href="/builder/personal-info" className="text-slate-400 hover:text-teal-300 transition-colors">Personal info</a>
          <a href="/builder/experience" className="text-slate-400 hover:text-teal-300 transition-colors">Experience</a>
        </div>
      </div>
    </div>
  );
}