'use client';

import { useRef, useState } from 'react';
import { Sparkles, Download, Loader2 } from 'lucide-react';
import { useResumeStore } from '@/lib/resume-store';
import { useBuilderStep } from '@/lib/steps';
import DynamicTemplateRenderer from '@/components/templates/DynamicTemplateRenderer';

const DOC_WIDTH = 595; // A4 width in points, matches the templates' own layout math

export default function PreviewStep() {
  const resumeData = useResumeStore((state) => state.resumeData);
  const { index, total } = useBuilderStep();
  const resumeRef = useRef<HTMLDivElement>(null);
  const [isExporting, setIsExporting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const fileName = [resumeData.personalInfo?.firstName, resumeData.personalInfo?.lastName]
    .filter(Boolean)
    .join('-')
    .toLowerCase() || 'resume';

  const handleDownload = async () => {
    if (!resumeRef.current) return;
    setIsExporting(true);
    setError(null);
    try {
      // Both imported dynamically: they touch the DOM/canvas directly, so
      // they can only run in the browser, not during Next.js server render.
      const [{ default: html2canvas }, { default: jsPDF }] = await Promise.all([
        import('html2canvas-pro'),
        import('jspdf'),
      ]);

      const node = resumeRef.current;
      const canvas = await html2canvas(node, { scale: 2, useCORS: true });
      const imgData = canvas.toDataURL('image/jpeg', 0.98);

      const pdf = new jsPDF({ unit: 'pt', format: 'a4', orientation: 'portrait' });
      const pageWidth = pdf.internal.pageSize.getWidth();
      const pageHeight = pdf.internal.pageSize.getHeight();

      const imgWidth = pageWidth;
      const imgHeight = (canvas.height * imgWidth) / canvas.width;

      let heightLeft = imgHeight;
      let position = 0;

      pdf.addImage(imgData, 'JPEG', 0, position, imgWidth, imgHeight);
      heightLeft -= pageHeight;

      // If the rendered resume is taller than one A4 page (multi-page
      // templates), keep shifting the same full-length image upward by
      // one page-height per additional page — the standard slicing
      // pattern for html2canvas + jsPDF since there's no native
      // "paginate this image" API.
      while (heightLeft > 0) {
        position = heightLeft - imgHeight;
        pdf.addPage();
        pdf.addImage(imgData, 'JPEG', 0, position, imgWidth, imgHeight);
        heightLeft -= pageHeight;
      }

      pdf.save(`${fileName}-resume.pdf`);
    } catch (err) {
      console.error(err);
      setError('Could not generate the PDF. Please try again.');
    } finally {
      setIsExporting(false);
    }
  };

  return (
    <div className="max-w-3xl mx-auto px-4 pb-12">
      {/* ---------- Header ---------- */}
      <div className="text-center space-y-4 mb-8">
        <span className="inline-flex items-center gap-1.5 px-3 py-1 bg-teal-400/10 text-teal-400 text-xs font-semibold rounded-full border border-teal-400/20">
          <Sparkles size={12} /> Step {index + 1} of {total}
        </span>
        <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-white">
          Your resume is ready
        </h1>
        <p className="text-slate-400 text-sm max-w-md mx-auto">
          Here&rsquo;s the final result. Download it as a PDF, or go back to any step to make
          changes.
        </p>
      </div>

      {/* ---------- Download button ---------- */}
      <div className="flex justify-center mb-8">
        <button
          type="button"
          onClick={handleDownload}
          disabled={isExporting}
          className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-teal-400 text-slate-950 text-sm font-bold hover:bg-teal-300 transition disabled:opacity-60 disabled:cursor-not-allowed"
        >
          {isExporting ? (
            <>
              <Loader2 size={16} className="animate-spin" /> Preparing PDF…
            </>
          ) : (
            <>
              <Download size={16} /> Download PDF
            </>
          )}
        </button>
      </div>

      {error && <p className="text-center text-xs text-red-400 mb-6">{error}</p>}

      {/* ---------- Resume preview (this exact DOM is what gets exported) ---------- */}
      <div className="flex justify-center overflow-x-auto pb-8">
        <div
          ref={resumeRef}
          className="shadow-2xl shrink-0"
          style={{ width: DOC_WIDTH }}
        >
          <DynamicTemplateRenderer data={resumeData} />
        </div>
      </div>
    </div>
  );
}