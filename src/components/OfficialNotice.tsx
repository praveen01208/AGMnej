"use client";

import { useState } from "react";
import Image from "next/image";
import {
  FileText,
  Download,
  Eye,
  X,
  ExternalLink,
  Calendar,
} from "lucide-react";

export function OfficialNoticeTicker() {
  return (
    <aside
      aria-label="Recruitment Notice 2026"
      className="w-full bg-[#0a192f] text-white border-b border-[#d4af37]/30 py-2.5 px-4 sm:px-6 relative z-20"
    >
      <div className="container mx-auto max-w-7xl flex flex-wrap items-center justify-between gap-3 text-xs">
        <div className="flex items-center gap-2.5 flex-1 min-w-[260px]">
          <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-[#d4af37] text-[#0a192f] font-extrabold uppercase tracking-widest text-[10px] shadow-sm shrink-0">
            <span className="w-1.5 h-1.5 rounded-full bg-red-600 animate-ping shrink-0" />
            Notice
          </span>
          <p className="text-slate-200 truncate sm:whitespace-normal font-medium">
            <strong className="text-[#d4af37] font-semibold">
              Recruitment Notice 2026
            </strong>{" "}
            — Uploaded on 11/11/2026
          </p>
        </div>

        <div className="flex items-center gap-3 shrink-0 text-[11px]">
          <a
            href="#official-recruitment-notice"
            className="inline-flex items-center gap-1 text-[#d4af37] hover:underline font-bold tracking-wider uppercase text-[10px]"
          >
            Open Notice &rarr;
          </a>
        </div>
      </div>
    </aside>
  );
}

export function OfficialNoticeSection() {
  const [isModalOpen, setIsModalOpen] = useState(false);

  return (
    <section
      id="official-recruitment-notice"
      aria-label="Recruitment Notice 2026"
      className="py-10 lg:py-12 bg-gradient-to-b from-slate-50 via-[#fdfbf7] to-slate-50 relative overflow-hidden"
    >
      <div
        className="absolute inset-0 opacity-[0.03] pointer-events-none"
        style={{
          backgroundImage:
            "linear-gradient(#0a192f 1px, transparent 1px), linear-gradient(90deg, #0a192f 1px, transparent 1px)",
          backgroundSize: "32px 32px",
        }}
      />

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-4xl relative z-10">
        <div className="flex items-center justify-center gap-2 mb-6">
          <div className="h-px w-8 bg-[#d4af37]" />
          <span className="text-[#d4af37] text-[11px] font-bold tracking-[0.25em] uppercase">
            S.D.M. Jainmatt Trust® • Official Notice
          </span>
          <div className="h-px w-8 bg-[#d4af37]" />
        </div>

        <div className="bg-white rounded-3xl shadow-xl border-2 border-[#d4af37]/35 overflow-hidden ring-1 ring-[#0a192f]/5 relative">
          <div className="h-2 w-full bg-gradient-to-r from-[#0a192f] via-[#d4af37] to-[#0a192f]" />

          <div className="p-6 sm:p-8 lg:p-10 flex flex-col md:flex-row items-center justify-between gap-6">
            {/* Notice Info */}
            <div className="flex flex-col sm:flex-row items-center sm:items-start text-center sm:text-left gap-4">
              <div className="w-14 h-14 sm:w-16 sm:h-16 shrink-0 rounded-2xl bg-[#0a192f] p-2.5 shadow-md flex items-center justify-center border border-[#d4af37]/40">
                <FileText className="w-7 h-7 text-[#d4af37]" />
              </div>

              <div>
                <div className="inline-flex items-center gap-1.5 px-3 py-0.5 rounded-full bg-[#fdfaf3] border border-[#d4af37]/50 text-[#0a192f] font-bold text-[11px] mb-2">
                  <Calendar className="w-3.5 h-3.5 text-[#d4af37]" />
                  <span>Uploaded on: 11/11/2026</span>
                </div>
                <h2 className="text-xl sm:text-2xl font-serif font-black text-[#0a192f] tracking-tight">
                  Recruitment Notice 2026
                </h2>
                <p className="text-xs sm:text-sm text-slate-600 mt-1">
                  Open or download the official notification PDF to view complete details.
                </p>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex flex-wrap items-center justify-center gap-3 shrink-0">
              <button
                type="button"
                onClick={() => setIsModalOpen(true)}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#0a192f] text-white text-xs font-bold uppercase tracking-wider hover:bg-[#13284c] transition-all shadow-md hover:-translate-y-0.5 cursor-pointer"
              >
                <Eye className="w-4 h-4 text-[#d4af37]" />
                View Notice
              </button>

              <a
                href="/documents/recruitment-notice-2026.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-gradient-to-r from-[#d4af37] to-[#b5952f] text-white text-xs font-bold uppercase tracking-wider hover:opacity-95 transition-all shadow-md hover:-translate-y-0.5"
              >
                <ExternalLink className="w-4 h-4" />
                Open PDF
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Modal to View Official Document */}
      {isModalOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Recruitment Notice 2026"
          className="fixed inset-0 z-50 bg-black/85 backdrop-blur-sm flex items-center justify-center p-3 sm:p-6"
          onClick={() => setIsModalOpen(false)}
        >
          <div
            className="relative bg-white rounded-3xl max-w-3xl w-full max-h-[90vh] overflow-hidden shadow-2xl flex flex-col border border-slate-700 animate-in fade-in zoom-in-95 duration-200"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="bg-[#0a192f] text-white px-5 py-4 flex items-center justify-between border-b border-[#d4af37]/30">
              <div className="flex items-center gap-2">
                <FileText className="w-5 h-5 text-[#d4af37]" />
                <h3 className="font-serif font-bold text-sm sm:text-base text-slate-100">
                  Recruitment Notice 2026 (Uploaded: 11/11/2026)
                </h3>
              </div>
              <div className="flex items-center gap-3">
                <a
                  href="/documents/recruitment-notice-2026.pdf"
                  download="Recruitment-Notice-2026.pdf"
                  className="hidden sm:inline-flex items-center gap-1.5 text-xs text-[#d4af37] hover:underline font-semibold"
                >
                  <Download className="w-3.5 h-3.5" /> Download PDF
                </a>
                <button
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  className="w-8 h-8 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center transition-colors"
                  aria-label="Close modal"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>

            <div className="p-4 sm:p-6 overflow-y-auto flex-1 bg-slate-100 flex justify-center">
              <div className="relative shadow-2xl border border-slate-300 rounded-lg overflow-hidden max-w-2xl bg-white">
                <Image
                  src="/documents/recruitment-notice-2026.png"
                  alt="Recruitment Notice 2026"
                  width={1600}
                  height={2264}
                  className="w-full h-auto object-contain"
                  priority
                />
              </div>
            </div>

            <div className="bg-slate-50 px-5 py-3 border-t border-slate-200 flex items-center justify-between gap-3 text-xs">
              <span className="text-slate-500">Uploaded on: 11/11/2026</span>
              <div className="flex items-center gap-2">
                <a
                  href="/documents/recruitment-notice-2026.pdf"
                  download="Recruitment-Notice-2026.pdf"
                  className="inline-flex items-center gap-1 px-4 py-1.5 rounded-full border border-slate-300 text-[#0a192f] font-bold text-[11px] uppercase tracking-wider hover:border-[#d4af37]"
                >
                  <Download className="w-3.5 h-3.5 text-[#d4af37]" /> Download
                </a>
                <a
                  href="/documents/recruitment-notice-2026.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 px-4 py-1.5 rounded-full bg-[#0a192f] text-white font-bold text-[11px] uppercase tracking-wider"
                >
                  <ExternalLink className="w-3.5 h-3.5 text-[#d4af37]" /> Open PDF
                </a>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
