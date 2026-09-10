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
      const [{ default: html2canvas }, { default: jsPDF }] = await Promise.all([
        import('html2canvas-pro'),
        import('jspdf'),
      ]);

      const node = resumeRef.current;
      const nodeRect = node.getBoundingClientRect();
      const totalHeightCss = node.scrollHeight;

      const canvas = await html2canvas(node, { scale: 2, useCORS: true });
      const scale = canvas.width / node.offsetWidth;

      const pdf = new jsPDF({ unit: 'pt', format: 'a4', orientation: 'portrait' });
      const pageWidthPt = pdf.internal.pageSize.getWidth();
      const pageHeightPt = pdf.internal.pageSize.getHeight();

      // Page 1's top padding comes for free — it's baked into the
      // rendered image itself (the template's own p-9 padding sits above
      // the header). A continuation page starts exactly at a block's top
      // edge with no such padding, so it'd otherwise sit flush against
      // the page edge. This margin is reserved in the height budget
      // itself (not just added visually), so a page can never end up
      // with more content than actually fits once the margin is added.
      const TOP_MARGIN_PT = 36; // matches the templates' own p-9 (~36px) padding
      const usablePageHeightPt = pageHeightPt - TOP_MARGIN_PT;

      // Blocks marked by the template (each experience entry, education
      // entry, section, etc.) — these are the only points allowed to sit
      // right before a page break. Anything inside a block stays intact.
      const blocks = Array.from(node.querySelectorAll<HTMLElement>('[data-pdf-block]'))
        .map((el) => {
          const r = el.getBoundingClientRect();
          return { top: r.top - nodeRect.top, bottom: r.bottom - nodeRect.top };
        })
        .sort((a, b) => a.top - b.top);

      let cuts: number[];

      if (blocks.length === 0) {
        // Fallback for templates with no [data-pdf-block] markers yet:
        // slice at fixed page-height intervals. Only affects templates
        // that were never annotated — not ideal, but no worse than before.
        cuts = [0];
        let y = usablePageHeightPt;
        while (y < totalHeightCss) {
          cuts.push(y);
          y += usablePageHeightPt;
        }
        cuts.push(totalHeightCss);
      } else {
        const breakYs: number[] = [];
        let pageStart = 0;
        for (const block of blocks) {
          if (block.bottom - pageStart > usablePageHeightPt) {
            if (block.top === pageStart) {
              // A single block taller than one page — nothing to do but
              // let it overflow; move past it rather than looping forever.
              pageStart = block.bottom;
            } else {
              breakYs.push(block.top);
              pageStart = block.top;
            }
          }
        }
        cuts = [0, ...breakYs, totalHeightCss];
      }

      for (let i = 0; i < cuts.length - 1; i++) {
        const yStartCss = cuts[i];
        const yEndCss = cuts[i + 1];
        const sliceHeightCss = yEndCss - yStartCss;
        if (sliceHeightCss <= 0) continue;

        const sliceCanvas = document.createElement('canvas');
        sliceCanvas.width = canvas.width;
        sliceCanvas.height = Math.round(sliceHeightCss * scale);
        const ctx = sliceCanvas.getContext('2d');
        if (!ctx) continue;

        ctx.drawImage(
          canvas,
          0,
          Math.round(yStartCss * scale),
          canvas.width,
          sliceCanvas.height,
          0,
          0,
          canvas.width,
          sliceCanvas.height
        );

        const imgData = sliceCanvas.toDataURL('image/jpeg', 0.98);
        const imgWidthPt = pageWidthPt;
        const imgHeightPt = (sliceCanvas.height * imgWidthPt) / sliceCanvas.width;

        if (i > 0) pdf.addPage();
        // Page 1 (i === 0) already has its top padding baked into the
        // image, so it's placed flush at y=0. Every continuation page
        // gets the reserved top margin as a real offset.
        const yOffsetPt = i === 0 ? 0 : TOP_MARGIN_PT;
        pdf.addImage(imgData, 'JPEG', 0, yOffsetPt, imgWidthPt, imgHeightPt);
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