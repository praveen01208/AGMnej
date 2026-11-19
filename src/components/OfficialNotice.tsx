"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  Bell,
  FileText,
  Phone,
  Download,
  Eye,
  X,
  CheckCircle2,
  ExternalLink,
  ShieldCheck,
  Calendar,
  Hash,
  Mail,
  GraduationCap,
} from "lucide-react";

export function OfficialNoticeTicker() {
  return (
    <aside aria-label="Official Admissions Announcement" className="w-full bg-[#0a192f] text-white border-b border-[#d4af37]/30 py-2.5 px-4 sm:px-6 relative z-20">
      <div className="container mx-auto max-w-7xl flex flex-wrap items-center justify-between gap-3 text-xs">
        <div className="flex items-center gap-2.5 flex-1 min-w-[280px]">
          <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-[#d4af37] text-[#0a192f] font-extrabold uppercase tracking-widest text-[10px] shadow-sm shrink-0">
            <span className="w-1.5 h-1.5 rounded-full bg-red-600 animate-ping shrink-0" />
            Official Notice
          </span>
          <p className="text-slate-200 truncate sm:whitespace-normal font-medium">
            <strong className="text-[#d4af37] font-semibold">B.E. Admissions 2026–27:</strong> Management Quota applications are open (Merit Basis).
          </p>
        </div>

        <div className="flex items-center gap-3 shrink-0 text-[11px]">
          <a
            href="tel:9108790808"
            className="hidden sm:inline-flex items-center gap-1.5 text-slate-300 hover:text-[#d4af37] font-semibold transition-colors"
          >
            <Phone className="w-3 h-3 text-[#d4af37]" />
            Helpline: 9108790808
          </a>
          <a
            href="#official-admission-notice"
            className="inline-flex items-center gap-1 text-[#d4af37] hover:underline font-bold tracking-wider uppercase text-[10px]"
          >
            Read Notice &rarr;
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
      id="official-admission-notice"
      aria-label="Official Admission Notice 2026-27"
      className="py-10 lg:py-14 bg-gradient-to-b from-slate-50 via-[#fdfbf7] to-slate-50 relative overflow-hidden"
    >
      {/* Background Watermark/Texture */}
      <div
        className="absolute inset-0 opacity-[0.03] pointer-events-none"
        style={{
          backgroundImage:
            "linear-gradient(#0a192f 1px, transparent 1px), linear-gradient(90deg, #0a192f 1px, transparent 1px)",
          backgroundSize: "32px 32px",
        }}
      />

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-5xl relative z-10">
        {/* Section Heading Tag */}
        <div className="flex items-center justify-center gap-2 mb-6">
          <div className="h-px w-8 bg-[#d4af37]" />
          <span className="text-[#d4af37] text-[11px] font-bold tracking-[0.25em] uppercase">
            Institutional Announcement
          </span>
          <div className="h-px w-8 bg-[#d4af37]" />
        </div>

        {/* Formal Notice Circular Card */}
        <div className="bg-white rounded-3xl shadow-xl border-2 border-[#d4af37]/35 overflow-hidden ring-1 ring-[#0a192f]/5 relative">
          
          {/* Top Formal Gold & Navy Bar */}
          <div className="h-2.5 w-full bg-gradient-to-r from-[#0a192f] via-[#d4af37] to-[#0a192f]" />

          {/* Card Inner Content */}
          <div className="p-6 sm:p-10 lg:p-12">
            
            {/* Header: Institutional Letterhead Style */}
            <div className="border-b border-slate-200 pb-6 mb-8 text-center sm:text-left flex flex-col sm:flex-row items-center sm:items-start justify-between gap-6">
              <div className="flex items-center gap-4">
                <div className="relative w-16 h-16 sm:w-20 sm:h-20 shrink-0 rounded-2xl bg-[#0a192f] p-2 shadow-md flex items-center justify-center border border-[#d4af37]/40">
                  <Image
                    src="/logo.png"
                    alt="AGMCET College Crest"
                    width={72}
                    height={72}
                    className="object-contain"
                  />
                </div>
                <div>
                  <p className="text-[#d4af37] text-xs font-bold tracking-widest uppercase">
                    S.D.M. Jainmatt Trust®
                  </p>
                  <h3 className="text-xl sm:text-2xl font-serif font-black text-[#0a192f] tracking-tight uppercase">
                    A.G.M College of Engineering & Technology
                  </h3>
                  <p className="text-[11px] text-slate-500 font-medium leading-relaxed mt-0.5">
                    Nej-Shamanewadi (Gunadhar Teerth), Tq: Chikkodi, Dist: Belagavi – 591239
                  </p>
                  <p className="text-[10px] text-slate-400 mt-0.5">
                    Affiliated to VTU Belagavi • Approved by AICTE, New Delhi • Recognised by Govt. of Karnataka
                  </p>
                </div>
              </div>

              {/* Reference & Date Tag */}
              <div className="flex sm:flex-col items-center sm:items-end justify-between w-full sm:w-auto gap-2 text-xs bg-slate-50 sm:bg-transparent p-3 sm:p-0 rounded-xl border sm:border-0 border-slate-200">
                <div className="inline-flex items-center gap-1.5 text-slate-700 font-semibold">
                  <Hash className="w-3.5 h-3.5 text-[#d4af37]" />
                  <span>Ref: <strong className="text-[#0a192f]">AGMCET/ADM/2026-27/</strong></span>
                </div>
                <div className="inline-flex items-center gap-1.5 text-slate-600 font-medium">
                  <Calendar className="w-3.5 h-3.5 text-[#d4af37]" />
                  <span>Date: <strong className="text-[#0a192f]">08/06/2026</strong></span>
                </div>
              </div>
            </div>

            {/* Official Notice Title Banner */}
            <div className="text-center mb-8">
              <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#fdfaf3] border border-[#d4af37]/50 text-[#0a192f] mb-3 shadow-xs">
                <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                <span className="text-[11px] font-bold tracking-[0.2em] uppercase text-[#0a192f]">
                  Official Notification • Admissions 2026–27
                </span>
              </div>
              <h2 className="text-3xl sm:text-4xl font-serif font-black text-[#0a192f] tracking-widest uppercase underline decoration-[#d4af37] decoration-2 underline-offset-8">
                N O T I C E
              </h2>
            </div>

            {/* Formal Notice Body */}
            <div className="bg-slate-50/80 rounded-2xl p-6 sm:p-8 border border-slate-200/80 mb-8 relative">
              <div className="absolute -top-3 left-8 px-3 bg-white border border-[#d4af37]/60 rounded-md text-[10px] font-bold uppercase tracking-wider text-[#d4af37]">
                Management Quota
              </div>
              <p className="text-slate-800 font-serif text-base sm:text-lg lg:text-xl leading-relaxed text-balance text-center sm:text-left">
                &ldquo;Admissions to 1st year Bachelor of Engineering (BE) under management quota are opened for the academic year 2026-27, interested eligible Applicants are hereby informed to apply. The applications will be selected on the basis of merit.&rdquo;
              </p>
            </div>

            {/* Structured Details Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
              <div className="bg-white rounded-xl p-4 border border-slate-200 shadow-xs">
                <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1 flex items-center gap-1.5">
                  <GraduationCap className="w-3.5 h-3.5 text-[#d4af37]" />
                  Programme
                </p>
                <p className="font-bold text-[#0a192f] text-sm">1st Year B.E. Course</p>
                <p className="text-[11px] text-slate-500">CSE • AI&amp;ML • ECE • Civil</p>
              </div>

              <div className="bg-white rounded-xl p-4 border border-slate-200 shadow-xs">
                <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1 flex items-center gap-1.5">
                  <Calendar className="w-3.5 h-3.5 text-[#d4af37]" />
                  Academic Session
                </p>
                <p className="font-bold text-[#0a192f] text-sm">Year 2026–2027</p>
                <p className="text-[11px] text-slate-500">Applications Open Now</p>
              </div>

              <div className="bg-white rounded-xl p-4 border border-slate-200 shadow-xs">
                <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1 flex items-center gap-1.5">
                  <ShieldCheck className="w-3.5 h-3.5 text-[#d4af37]" />
                  Selection Criterion
                </p>
                <p className="font-bold text-[#0a192f] text-sm">Merit-Based Selection</p>
                <p className="text-[11px] text-slate-500">Eligible candidates only</p>
              </div>

              <div className="bg-white rounded-xl p-4 border border-slate-200 shadow-xs">
                <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1 flex items-center gap-1.5">
                  <Phone className="w-3.5 h-3.5 text-[#d4af37]" />
                  Query Helpline
                </p>
                <a
                  href="tel:9108790808"
                  className="font-bold text-[#d4af37] hover:underline text-sm block"
                >
                  9108790808
                </a>
                <p className="text-[11px] text-slate-500">Alt: 7619235570</p>
              </div>
            </div>

            {/* Official Sign-off & Helpline Bar */}
            <div className="border-t border-slate-200 pt-6 flex flex-col md:flex-row items-center justify-between gap-6">
              
              {/* Contact Helpdesk Info */}
              <div className="space-y-1.5 text-center md:text-left">
                <p className="text-xs font-bold uppercase tracking-widest text-slate-500">
                  Admission Queries &amp; Support:
                </p>
                <div className="flex flex-wrap items-center justify-center md:justify-start gap-4 text-xs font-semibold">
                  <a
                    href="tel:9108790808"
                    className="inline-flex items-center gap-1.5 text-[#0a192f] hover:text-[#d4af37] transition-colors"
                  >
                    <Phone className="w-3.5 h-3.5 text-[#d4af37]" />
                    <span>+91 9108790808</span>
                  </a>
                  <span className="text-slate-300">|</span>
                  <a
                    href="tel:7619235570"
                    className="inline-flex items-center gap-1.5 text-[#0a192f] hover:text-[#d4af37] transition-colors"
                  >
                    <Phone className="w-3.5 h-3.5 text-[#d4af37]" />
                    <span>+91 7619235570</span>
                  </a>
                  <span className="text-slate-300">|</span>
                  <a
                    href="mailto:principalagmcet@gmail.com"
                    className="inline-flex items-center gap-1.5 text-[#0a192f] hover:text-[#d4af37] transition-colors"
                  >
                    <Mail className="w-3.5 h-3.5 text-[#d4af37]" />
                    <span>principalagmcet@gmail.com</span>
                  </a>
                </div>
              </div>

              {/* Signatory Authority */}
              <div className="text-center md:text-right shrink-0">
                <div className="inline-block border-b-2 border-slate-300 pb-1 mb-1 px-4">
                  <p className="font-serif font-black text-base text-[#0a192f] tracking-wide uppercase">
                    PRINCIPAL
                  </p>
                </div>
                <p className="text-xs font-bold text-slate-700">Dr. Sanjay Ankali</p>
                <p className="text-[10px] text-slate-500 uppercase tracking-wider">
                  A.G.M. College of Engineering &amp; Technology
                </p>
              </div>

            </div>

            {/* Action Buttons Row */}
            <div className="mt-8 pt-6 border-t border-slate-100 flex flex-wrap items-center justify-center gap-3">
              <button
                type="button"
                onClick={() => setIsModalOpen(true)}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#0a192f] text-white text-xs font-bold uppercase tracking-wider hover:bg-[#13284c] transition-all shadow-md hover:-translate-y-0.5 cursor-pointer"
              >
                <Eye className="w-4 h-4 text-[#d4af37]" />
                View Signed Notice
              </button>

              <a
                href="/documents/management-quota-admission-notice-2026-27.pdf"
                download="AGMCET-Management-Quota-Admission-Notice-2026-27.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-white text-[#0a192f] border border-slate-300 text-xs font-bold uppercase tracking-wider hover:border-[#d4af37] hover:text-[#d4af37] transition-all shadow-xs hover:-translate-y-0.5"
              >
                <Download className="w-4 h-4 text-[#d4af37]" />
                Download Official PDF
              </a>

              <Link
                href="/admissions?tab=enquiry"
                className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-gradient-to-r from-[#d4af37] to-[#b5952f] text-white text-xs font-bold uppercase tracking-wider hover:opacity-95 transition-all shadow-md hover:-translate-y-0.5"
              >
                <CheckCircle2 className="w-4 h-4" />
                Submit Admission Enquiry
              </Link>
            </div>

          </div>
        </div>
      </div>

      {/* Interactive Modal to Inspect the Official Signed Document */}
      {isModalOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Official Signed Notice Modal"
          className="fixed inset-0 z-50 bg-black/85 backdrop-blur-sm flex items-center justify-center p-3 sm:p-6"
          onClick={() => setIsModalOpen(false)}
        >
          <div
            className="relative bg-white rounded-3xl max-w-3xl w-full max-h-[90vh] overflow-hidden shadow-2xl flex flex-col border border-slate-700 animate-in fade-in zoom-in-95 duration-200"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Modal Header */}
            <div className="bg-[#0a192f] text-white px-5 py-4 flex items-center justify-between border-b border-[#d4af37]/30">
              <div className="flex items-center gap-2">
                <FileText className="w-5 h-5 text-[#d4af37]" />
                <h4 className="font-serif font-bold text-sm sm:text-base text-slate-100">
                  Official Notification (Ref: AGMCET/ADM/2026-27/)
                </h4>
              </div>
              <div className="flex items-center gap-3">
                <a
                  href="/documents/management-quota-admission-notice-2026-27.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                  download="AGMCET-Notice-2026-27.pdf"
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

            {/* Modal Image Body with Scroll */}
            <div className="p-4 sm:p-6 overflow-y-auto flex-1 bg-slate-100 flex justify-center">
              <div className="relative shadow-2xl border border-slate-300 rounded-lg overflow-hidden max-w-2xl bg-white">
                <Image
                  src="/documents/management-quota-admission-notice-2026-27.png"
                  alt="Official Notice - Admissions to 1st year B.E. under Management Quota 2026-27"
                  width={1600}
                  height={2264}
                  className="w-full h-auto object-contain"
                  priority
                />
              </div>
            </div>

            {/* Modal Footer */}
            <div className="bg-slate-50 px-5 py-3 border-t border-slate-200 flex flex-wrap items-center justify-between gap-3 text-xs">
              <span className="text-slate-600">
                Queries: <a href="tel:9108790808" className="font-bold text-[#0a192f] hover:underline">9108790808</a>
              </span>
              <div className="flex items-center gap-2">
                <a
                  href="/documents/management-quota-admission-notice-2026-27.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 px-4 py-1.5 rounded-full bg-[#0a192f] text-white font-bold text-[11px] uppercase tracking-wider"
                >
                  <ExternalLink className="w-3.5 h-3.5 text-[#d4af37]" /> Open Original PDF
                </a>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
