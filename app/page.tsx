'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import {
  ArrowRight, Sparkles, FileText, Zap, Eye, Download, CheckCircle2,
  LayoutTemplate, User, Briefcase, GraduationCap, Wand2, ListChecks,
  ShieldCheck, Star, ChevronDown,
} from 'lucide-react';

/* ------------------------------------------------------------------ */
/*  Config                                                             */
/* ------------------------------------------------------------------ */
const START_URL = '/builder/templates';

const FEATURES = [
  {
    icon: <Zap size={20} />,
    title: 'Build in 7 simple steps',
    text: 'A guided flow from template to PDF. No blank-page panic — just fill in each step and keep moving.',
  },
  {
    icon: <Eye size={20} />,
    title: 'Live preview',
    text: 'Watch your resume render in real time as you type. What you see is exactly what recruiters get.',
  },
  {
    icon: <ShieldCheck size={20} />,
    title: 'ATS-friendly by default',
    text: 'Every template uses clean, parseable structure so applicant tracking systems never drop your resume.',
  },
  {
    icon: <Wand2 size={20} />,
    title: 'AI-powered summaries',
    text: 'Turn rough notes into a sharp professional summary with one click. You approve every word.',
  },
  {
    icon: <FileText size={20} />,
    title: 'Fits on one page',
    text: 'Smart layout keeps your experience tight and scannable — the way hiring managers prefer it.',
  },
  {
    icon: <Download size={20} />,
    title: 'Export to PDF, free',
    text: 'Download a crisp, print-ready PDF instantly. No watermarks, no paywall, no email required.',
  },
];

const STEPS = [
  { icon: <LayoutTemplate size={16} />, label: 'Template', desc: 'Pick your layout' },
  { icon: <User size={16} />, label: 'Personal Info', desc: 'Name & contact' },
  { icon: <Briefcase size={16} />, label: 'Experience', desc: 'Roles & impact' },
  { icon: <GraduationCap size={16} />, label: 'Education', desc: 'Degrees & certs' },
  { icon: <ListChecks size={16} />, label: 'Skills', desc: 'Tools & strengths' },
  { icon: <Sparkles size={16} />, label: 'AI Summary', desc: 'Polish your story' },
  { icon: <FileText size={16} />, label: 'Preview', desc: 'Export your PDF' },
];

const FAQS = [
  {
    q: 'Is ResuMate really free?',
    a: 'Yes — every template, every feature, and PDF export are completely free. No credit card, no trial, no hidden paywall.',
  },
  {
    q: 'Will my resume pass ATS screening?',
    a: 'All templates are built with ATS-safe structure: real text (not images), standard section headings, and clean single-column parsing where it matters.',
  },
  {
    q: 'Can I switch templates after I start?',
    a: 'Absolutely. Your content lives independently from the layout, so you can switch templates anytime before you export — nothing is lost.',
  },
  {
    q: 'Do I need to create an account?',
    a: 'No. Start building right away. Your progress is saved in your browser as you go.',
  },
];

/* ------------------------------------------------------------------ */
/*  Page                                                               */
/* ------------------------------------------------------------------ */
export default function LandingPage() {
  const router = useRouter();
  const [showSticky, setShowSticky] = useState(false);
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  useEffect(() => {
    const onScroll = () => setShowSticky(window.scrollY > 420);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const go = () => router.push(START_URL);

  return (
    <div className="min-h-screen bg-[#0B1220] text-slate-200 font-sans overflow-x-hidden">
      {/* ============================ NAV ============================ */}
      <nav className="fixed top-0 inset-x-0 z-40 bg-[#0B1220]/80 backdrop-blur-xl border-b border-slate-800/60">
        <div className="max-w-6xl mx-auto px-5 h-16 flex items-center justify-between">
          <a href="#" className="flex items-center gap-2.5">
            <span className="w-9 h-9 rounded-xl bg-teal-400 flex items-center justify-center text-slate-950 text-lg font-extrabold shadow-lg shadow-teal-400/20">
              R
            </span>
            <span className="text-lg font-bold text-white tracking-tight">
              Resu<span className="text-teal-400">Mate</span>
            </span>
          </a>

          <div className="hidden md:flex items-center gap-8 text-sm text-slate-400">
            <a href="#features" className="hover:text-white transition-colors">Features</a>
            <a href="#how-it-works" className="hover:text-white transition-colors">How it works</a>
            <a href="#templates" className="hover:text-white transition-colors">Templates</a>
            <a href="#faq" className="hover:text-white transition-colors">FAQ</a>
          </div>

          <button
            onClick={go}
            className="flex items-center gap-1.5 bg-teal-400 text-slate-950 text-xs sm:text-sm font-bold px-2.5 sm:px-4 py-1.5 sm:py-2 rounded-lg sm:rounded-xl hover:bg-teal-300 transition-all shadow-md sm:shadow-lg shadow-teal-400/20 whitespace-nowrap"
          >
            Build Your Resume — Free <ArrowRight className="w-3.5 h-3.5 sm:w-4 sm:h-4 shrink-0" />
          </button>
        </div>
      </nav>

      {/* ============================ HERO ============================ */}
      <header className="relative pt-36 pb-24 px-5">
        {/* glow accents */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[700px] h-[400px] bg-teal-500/10 blur-[120px] rounded-full pointer-events-none" />

        <div className="relative max-w-4xl mx-auto text-center space-y-7">
          <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 bg-teal-400/10 text-teal-300 text-xs font-semibold rounded-full border border-teal-400/20">
            <Sparkles size={12} /> 100% free · No sign-up required
          </span>

          <h1 className="text-4xl sm:text-6xl font-extrabold tracking-tight text-white leading-[1.1]">
            Build a resume that
            <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-teal-300 to-emerald-400">
              gets you hired
            </span>
          </h1>

          <p className="text-slate-400 text-base sm:text-lg max-w-xl mx-auto leading-relaxed">
            ResuMate walks you through 7 quick steps — pick a template, add your details, and export a
            polished, ATS-friendly PDF. Free, forever.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-2">
            <button
              onClick={go}
              className="group flex items-center gap-2 bg-teal-400 text-slate-950 font-bold px-7 py-3.5 rounded-xl hover:bg-teal-300 transition-all shadow-xl shadow-teal-400/25 text-base"
            >
              Build Your Resume — Free
              <ArrowRight size={17} className="group-hover:translate-x-0.5 transition-transform" />
            </button>
            <a
              href="#templates"
              className="flex items-center gap-2 px-7 py-3.5 rounded-xl text-sm font-semibold text-slate-200 border border-slate-700 bg-slate-900/60 hover:bg-slate-800 hover:border-slate-600 transition-all"
            >
              <LayoutTemplate size={15} /> See templates
            </a>
          </div>

          {/* trust row */}
          <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2 pt-4 text-[13px] text-slate-500">
            <span className="flex items-center gap-1.5"><CheckCircle2 size={14} className="text-teal-400" /> ATS-friendly templates</span>
            <span className="flex items-center gap-1.5"><CheckCircle2 size={14} className="text-teal-400" /> Free PDF export</span>
            <span className="flex items-center gap-1.5">
              <span className="flex text-teal-400">
                {[...Array(5)].map((_, i) => <Star key={i} size={13} fill="currentColor" />)}
              </span>
              Loved by job seekers
            </span>
          </div>
        </div>

        {/* hero mock */}
        <div className="relative max-w-3xl mx-auto mt-16">
          <div className="absolute inset-0 bg-teal-500/10 blur-[80px] rounded-full pointer-events-none" />
          <div className="relative bg-slate-900/70 border border-slate-700/60 rounded-2xl p-3 shadow-2xl rotate-[-1deg] hover:rotate-0 transition-transform duration-500">
            <div className="flex gap-1.5 pb-2.5 px-1">
              <span className="h-2.5 w-2.5 rounded-full bg-red-400/70" />
              <span className="h-2.5 w-2.5 rounded-full bg-yellow-400/70" />
              <span className="h-2.5 w-2.5 rounded-full bg-green-400/70" />
            </div>
            <div className="bg-white rounded-xl overflow-hidden">
              <div className="grid grid-cols-[34%_66%] min-h-[280px]">
                <div className="bg-slate-800 p-4 space-y-3">
                  <div className="w-14 h-14 rounded-full bg-teal-400 mx-auto flex items-center justify-center text-slate-900 font-extrabold">JM</div>
                  <div className="h-2 w-3/4 mx-auto bg-teal-400/80 rounded" />
                  <div className="pt-2 space-y-1.5">
                    <div className="h-1.5 w-full bg-slate-600 rounded" />
                    <div className="h-1.5 w-5/6 bg-slate-600 rounded" />
                    <div className="h-1.5 w-4/6 bg-slate-600 rounded" />
                  </div>
                  <div className="pt-2 text-[8px] font-bold tracking-widest text-teal-300">SKILLS</div>
                  <div className="space-y-1.5">
                    <div className="h-1.5 w-full bg-slate-600 rounded" />
                    <div className="h-1.5 w-3/4 bg-slate-600 rounded" />
                  </div>
                </div>
                <div className="p-4 space-y-3">
                  <div className="h-3 w-1/2 bg-slate-800 rounded" />
                  <div className="h-2 w-1/3 bg-teal-600/70 rounded" />
                  <div className="pt-1 space-y-1.5">
                    <div className="h-1.5 w-full bg-slate-200 rounded" />
                    <div className="h-1.5 w-11/12 bg-slate-200 rounded" />
                    <div className="h-1.5 w-4/5 bg-slate-200 rounded" />
                  </div>
                  <div className="pt-1 text-[8px] font-bold tracking-widest text-slate-700">EXPERIENCE</div>
                  {[...Array(3)].map((_, i) => (
                    <div key={i} className="border-l-2 border-teal-500/60 pl-2 space-y-1">
                      <div className="h-1.5 w-2/3 bg-slate-700 rounded" />
                      <div className="h-1 w-full bg-slate-200 rounded" />
                      <div className="h-1 w-5/6 bg-slate-200 rounded" />
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* ========================== FEATURES ========================== */}
      <section id="features" className="py-24 px-5">
        <div className="max-w-6xl mx-auto">
          <div className="text-center space-y-3 mb-14">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 bg-teal-400/10 text-teal-300 text-xs font-semibold rounded-full border border-teal-400/20">
              <Zap size={12} /> Why ResuMate
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
              Everything you need. Nothing you don&apos;t.
            </h2>
            <p className="text-slate-400 text-sm max-w-lg mx-auto">
              No bloated editors, no upsells. Just a fast path from your experience to a great-looking resume.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {FEATURES.map((f) => (
              <div
                key={f.title}
                className="group bg-slate-900/60 border border-slate-800 rounded-2xl p-6 hover:border-teal-400/40 hover:bg-slate-900 transition-all duration-300"
              >
                <div className="w-11 h-11 rounded-xl bg-teal-400/10 border border-teal-400/20 text-teal-300 flex items-center justify-center mb-4 group-hover:scale-105 transition-transform">
                  {f.icon}
                </div>
                <h3 className="text-white font-bold mb-1.5">{f.title}</h3>
                <p className="text-slate-400 text-[13.5px] leading-relaxed">{f.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ========================= HOW IT WORKS ======================== */}
      <section id="how-it-works" className="py-24 px-5 bg-slate-900/30 border-y border-slate-800/60">
        <div className="max-w-6xl mx-auto">
          <div className="text-center space-y-3 mb-14">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 bg-teal-400/10 text-teal-300 text-xs font-semibold rounded-full border border-teal-400/20">
              <ListChecks size={12} /> How it works
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
              7 steps. One polished PDF.
            </h2>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-4">
            {STEPS.map((s, i) => (
              <div
                key={s.label}
                className="relative bg-slate-900/70 border border-slate-800 rounded-2xl p-4 text-center hover:border-teal-400/40 transition-colors"
              >
                <span className="absolute -top-2.5 -right-2.5 w-6 h-6 rounded-full bg-teal-400 text-slate-950 text-[11px] font-extrabold flex items-center justify-center">
                  {i + 1}
                </span>
                <div className="w-10 h-10 mx-auto rounded-xl bg-teal-400/10 border border-teal-400/20 text-teal-300 flex items-center justify-center mb-3">
                  {s.icon}
                </div>
                <h3 className="text-white text-[13px] font-bold">{s.label}</h3>
                <p className="text-slate-500 text-[11px] mt-0.5">{s.desc}</p>
              </div>
            ))}
          </div>

          <div className="text-center mt-10">
            <button
              onClick={go}
              className="inline-flex items-center gap-2 bg-teal-400 text-slate-950 font-bold px-7 py-3 rounded-xl hover:bg-teal-300 transition-all shadow-lg shadow-teal-400/20"
            >
              Start step 1 now <ArrowRight size={15} />
            </button>
          </div>
        </div>
      </section>

      {/* ========================== TEMPLATES ========================== */}
      <section id="templates" className="py-24 px-5">
        <div className="max-w-4xl mx-auto">
          <div className="text-center space-y-3 mb-14">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 bg-teal-400/10 text-teal-300 text-xs font-semibold rounded-full border border-teal-400/20">
              <LayoutTemplate size={12} /> Templates
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
              Two layouts. Zero clutter.
            </h2>
            <p className="text-slate-400 text-sm max-w-lg mx-auto">
              We keep it simple: two battle-tested templates that both pass ATS screening. Switch anytime.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 gap-6">
            {[
              { name: 'Modern Professional', tag: 'Bold header · Accent sections', badge: 'Most popular' },
              { name: 'Classic Minimalist', tag: 'Two-column sidebar · Timeless', badge: 'New' },
            ].map((t) => (
              <button
                key={t.name}
                onClick={go}
                className="group text-left bg-slate-900/60 border border-slate-800 rounded-2xl overflow-hidden hover:border-teal-400/50 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-teal-400/5"
              >
                <div className="relative h-44 bg-white">
                  <div className="absolute inset-0 grid grid-cols-[34%_66%] opacity-90 group-hover:opacity-100 transition-opacity">
                    <div className={`p-4 space-y-2 ${t.name === 'Modern Professional' ? 'bg-white' : 'bg-slate-800'}`}>
                      <div className={`w-8 h-8 rounded-full ${t.name === 'Modern Professional' ? 'bg-slate-200' : 'bg-teal-400'}`} />
                      <div className={`h-1.5 w-4/5 rounded ${t.name === 'Modern Professional' ? 'bg-blue-700/70' : 'bg-teal-400/70'}`} />
                      <div className={`h-1 w-full rounded ${t.name === 'Modern Professional' ? 'bg-slate-300' : 'bg-slate-600'}`} />
                      <div className={`h-1 w-3/4 rounded ${t.name === 'Modern Professional' ? 'bg-slate-300' : 'bg-slate-600'}`} />
                    </div>
                    <div className="bg-white p-4 space-y-2">
                      <div className={`h-2.5 w-1/2 rounded ${t.name === 'Modern Professional' ? 'bg-slate-800' : 'bg-slate-900'}`} />
                      <div className={`h-1.5 w-1/3 rounded ${t.name === 'Modern Professional' ? 'bg-blue-700/60' : 'bg-teal-600/60'}`} />
                      {[...Array(4)].map((_, i) => (
                        <div key={i} className="h-1 w-full bg-slate-200 rounded" />
                      ))}
                    </div>
                  </div>
                  <span className="absolute top-3 right-3 bg-teal-400 text-slate-950 text-[10px] font-extrabold px-2.5 py-1 rounded-full">
                    {t.badge}
                  </span>
                </div>
                <div className="p-5 flex items-center justify-between">
                  <div>
                    <h3 className="text-white font-bold group-hover:text-teal-300 transition-colors">{t.name}</h3>
                    <p className="text-slate-500 text-xs mt-0.5">{t.tag}</p>
                  </div>
                  <ArrowRight size={16} className="text-slate-500 group-hover:text-teal-300 group-hover:translate-x-1 transition-all" />
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* ============================= FAQ ============================= */}
      <section id="faq" className="py-24 px-5 bg-slate-900/30 border-y border-slate-800/60">
        <div className="max-w-2xl mx-auto">
          <div className="text-center space-y-3 mb-12">
            <h2 className="text-3xl font-extrabold text-white tracking-tight">Frequently asked questions</h2>
          </div>
          <div className="space-y-3">
            {FAQS.map((f, i) => (
              <div key={f.q} className="bg-slate-900/70 border border-slate-800 rounded-xl overflow-hidden">
                <button
                  onClick={() => setOpenFaq(openFaq === i ? null : i)}
                  className="w-full flex items-center justify-between gap-4 px-5 py-4 text-left"
                >
                  <span className="text-white font-semibold text-sm">{f.q}</span>
                  <ChevronDown
                    size={16}
                    className={`text-teal-400 shrink-0 transition-transform duration-300 ${openFaq === i ? 'rotate-180' : ''}`}
                  />
                </button>
                <div
                  className={`grid transition-all duration-300 ${openFaq === i ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'}`}
                >
                  <div className="overflow-hidden">
                    <p className="px-5 pb-4 text-slate-400 text-[13.5px] leading-relaxed">{f.a}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ========================== FINAL CTA ========================== */}
      <section className="py-24 px-5">
        <div className="max-w-3xl mx-auto text-center space-y-6 relative">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[250px] bg-teal-500/10 blur-[100px] rounded-full pointer-events-none" />
          <h2 className="relative text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            Your next job starts with
            <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-teal-300 to-emerald-400">
              one great resume
            </span>
          </h2>
          <p className="relative text-slate-400 text-sm max-w-md mx-auto">
            It takes about 10 minutes. It&apos;s free. There&apos;s really no reason to put it off any longer.
          </p>
          <button
            onClick={go}
            className="relative inline-flex items-center gap-2 bg-teal-400 text-slate-950 font-bold px-8 py-4 rounded-xl hover:bg-teal-300 transition-all shadow-xl shadow-teal-400/25 text-base"
          >
            Build Your Resume — Free <ArrowRight size={17} />
          </button>
        </div>
      </section>

      {/* =========================== FOOTER ============================ */}
      <footer className="border-t border-slate-800/60 py-10 px-5">
        <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <span className="w-7 h-7 rounded-lg bg-teal-400 flex items-center justify-center text-slate-950 text-sm font-extrabold">R</span>
            <span className="font-bold text-white">Resu<span className="text-teal-400">Mate</span></span>
          </div>
          <p className="text-slate-500 text-xs">© {new Date().getFullYear()} ResuMate. Free resumes, forever.</p>
          <div className="flex gap-6 text-xs text-slate-500">
            <a href="#features" className="hover:text-white transition-colors">Features</a>
            <a href="#templates" className="hover:text-white transition-colors">Templates</a>
            <a href="#faq" className="hover:text-white transition-colors">FAQ</a>
          </div>
        </div>
      </footer>

      {/* ==================== STICKY CTA (on scroll) ==================== */}
      <div
        className={`fixed bottom-0 inset-x-0 z-50 transition-all duration-500 ${
          showSticky ? 'translate-y-0 opacity-100' : 'translate-y-full opacity-0 pointer-events-none'
        }`}
      >
        <div className="bg-[#0B1220]/90 backdrop-blur-xl border-t border-slate-800/80 shadow-[0_-8px_30px_rgba(0,0,0,0.45)]">
          <div className="max-w-6xl mx-auto px-5 py-3.5 flex items-center justify-between gap-4">
            <div className="flex items-center gap-3 min-w-0">
              <span className="hidden sm:flex w-9 h-9 rounded-xl bg-teal-400/10 border border-teal-400/20 text-teal-300 items-center justify-center shrink-0">
                <Sparkles size={16} />
              </span>
              <div className="min-w-0">
                <p className="text-white text-sm font-bold truncate">Ready in about 10 minutes</p>
                <p className="text-slate-500 text-[11.5px] truncate">Free forever · No sign-up · ATS-friendly PDF</p>
              </div>
            </div>
            <button
              onClick={go}
              className="flex items-center gap-2 bg-teal-400 text-slate-950 text-sm font-bold px-5 py-2.5 rounded-xl hover:bg-teal-300 transition-all shadow-lg shadow-teal-400/20 shrink-0"
            >
              Create Resume <ArrowRight size={14} />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}