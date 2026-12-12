"use client";

import { useState } from "react";
import Image from "next/image";
import {
  FileText,
  Phone,
  Download,
  Eye,
  X,
  ExternalLink,
  Calendar,
  MapPin,
  Mail,
  Briefcase,
  Clock,
  CheckCircle2,
} from "lucide-react";

const VACANCIES = [
  {
    position: "Principal",
    qualification:
      "LL.M. with minimum 55% marks and Ph.D. in Law; minimum 15 years' teaching / research experience as Professor / Associate Professor",
  },
  {
    position: "Asst. Professor in Law (BBA LL.B., B.Com. LL.B. and LL.B. courses)",
    qualification:
      "LL.M. with minimum 55% marks and NET / KSET or Ph.D. as per UGC Regulations",
  },
  {
    position: "Asst. Professor in Management (BBA LL.B.)",
    qualification:
      "MBA with minimum 55% marks and NET / KSET or Ph.D. as per UGC Regulations",
  },
  {
    position: "Asst. Professor in Social Sciences (B.A. LL.B.)",
    qualification:
      "M.A. with minimum 55% marks and NET / KSET / SLET or Ph.D. as per UGC Regulations",
  },
  {
    position: "Asst. Professor in English/Kannada (M.A.)",
    qualification:
      "M.A./Master's Degree in the concerned subject with minimum 55% marks and NET / KSET / SLET or Ph.D. as per UGC Regulations",
  },
  {
    position: "Librarian",
    qualification:
      "Master's Degree in Library / Information Science with minimum 55% marks and NET / KSET or Ph.D.",
  },
  {
    position: "Physical Education Director",
    qualification:
      "M.P.Ed with minimum 55% marks and NET / KSET / SLET or Ph.D. as per UGC Regulations",
  },
  {
    position: "Office Staff: Office Superintendent/FDA/SDA",
    qualification:
      "Any Graduate with at least 5 year of Experience in office administration",
  },
  {
    position: "Peon",
    qualification: "SSLC pass",
  },
];

export function OfficialNoticeTicker() {
  return (
    <aside
      aria-label="Official Recruitment Notice 2026"
      className="w-full bg-[#0a192f] text-white border-b border-[#d4af37]/30 py-2.5 px-4 sm:px-6 relative z-20"
    >
      <div className="container mx-auto max-w-7xl flex flex-wrap items-center justify-between gap-3 text-xs">
        <div className="flex items-center gap-2.5 flex-1 min-w-[280px]">
          <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-[#d4af37] text-[#0a192f] font-extrabold uppercase tracking-widest text-[10px] shadow-sm shrink-0">
            <span className="w-1.5 h-1.5 rounded-full bg-red-600 animate-ping shrink-0" />
            Recruitment Notice 2026
          </span>
          <p className="text-slate-200 truncate sm:whitespace-normal font-medium">
            <strong className="text-[#d4af37] font-semibold">
              Walk-In Interview (Proposed A.G.M Law College, Nej-Shamanewadi):
            </strong>{" "}
            Uploaded on 11/11/2026 • Interview on 28th Nov 2026 at 10:00 AM, Varur.
          </p>
        </div>

        <div className="flex items-center gap-3 shrink-0 text-[11px]">
          <a
            href="tel:+919108790808"
            className="hidden sm:inline-flex items-center gap-1.5 text-slate-300 hover:text-[#d4af37] font-semibold transition-colors"
          >
            <Phone className="w-3 h-3 text-[#d4af37]" />
            +91 9108790808
          </a>
          <a
            href="#official-recruitment-notice"
            className="inline-flex items-center gap-1 text-[#d4af37] hover:underline font-bold tracking-wider uppercase text-[10px]"
          >
            View Notice &rarr;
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
      className="py-10 lg:py-14 bg-gradient-to-b from-slate-50 via-[#fdfbf7] to-slate-50 relative overflow-hidden"
    >
      {/* Background Texture */}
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
            S.D.M. Jainmatt Trust® • Recruitment Notice 2026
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
              <div className="flex flex-col sm:flex-row items-center sm:items-start gap-4">
                <div className="relative w-16 h-16 sm:w-20 sm:h-20 shrink-0 rounded-2xl bg-[#0a192f] p-2 shadow-md flex items-center justify-center border border-[#d4af37]/40">
                  <Image
                    src="/logo.png"
                    alt="AGM Group of Institutions Crest"
                    width={72}
                    height={72}
                    className="object-contain"
                  />
                </div>
                <div>
                  <p className="text-[#d4af37] text-xs font-bold tracking-widest uppercase">
                    S.D.M Jainmatt Trust®
                  </p>
                  <h3 className="text-xl sm:text-2xl font-serif font-black text-[#0a192f] tracking-tight uppercase">
                    A.G.M Group of Institutions
                  </h3>
                  <p className="text-[11px] text-slate-500 font-medium leading-relaxed mt-0.5">
                    Navagrah Teerth, NH-4 Road, VARUR–581 207, Dist. Dharwad, Karnataka
                  </p>
                  <p className="text-[10px] text-slate-400 mt-0.5">
                    Phone: 0836-2312071 • Mob: 9481087999 • E-mail: principal@agmrcet.ac.in
                  </p>
                </div>
              </div>

              {/* Upload Date & Place Tag */}
              <div className="flex sm:flex-col items-center sm:items-end justify-between w-full sm:w-auto gap-2 text-xs bg-slate-50 sm:bg-transparent p-3 sm:p-0 rounded-xl border sm:border-0 border-slate-200 shrink-0">
                <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#fdfaf3] border border-[#d4af37]/50 text-[#0a192f] font-bold text-[11px]">
                  <Calendar className="w-3.5 h-3.5 text-[#d4af37]" />
                  <span>Uploaded on: 11/11/2026</span>
                </div>
                <div className="inline-flex items-center gap-1.5 text-slate-600 font-medium text-[11px]">
                  <MapPin className="w-3.5 h-3.5 text-[#d4af37]" />
                  <span>Place: Nej-Shamanewadi</span>
                </div>
              </div>
            </div>

            {/* Official Notice Title Banner */}
            <div className="text-center mb-8">
              <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#fdfaf3] border border-[#d4af37]/50 text-[#0a192f] mb-3 shadow-xs">
                <Briefcase className="w-3.5 h-3.5 text-[#d4af37]" />
                <span className="text-[11px] font-bold tracking-[0.2em] uppercase text-[#0a192f]">
                  Recruitment Notice 2026
                </span>
              </div>
              <h2 className="text-2xl sm:text-4xl font-serif font-black text-[#0a192f] tracking-wider uppercase underline decoration-[#d4af37] decoration-2 underline-offset-8">
                WALK-IN INTERVIEW
              </h2>
              <p className="text-slate-700 font-semibold text-sm sm:text-base mt-5">
                Applications are invited from the eligible candidates for the following positions.
              </p>
              <div className="mt-3 inline-flex flex-wrap items-center justify-center gap-2 px-4 py-2 rounded-xl bg-[#0a192f] text-white text-xs sm:text-sm font-semibold shadow-sm">
                <Clock className="w-4 h-4 text-[#d4af37]" />
                <span>
                  Interview is scheduled on{" "}
                  <strong className="text-[#d4af37]">28th November 2026 at 10:00 AM, Varur</strong>
                </span>
              </div>
            </div>

            {/* Institute Banner */}
            <div className="rounded-t-2xl bg-[#fdfaf3] border border-b-0 border-[#d4af37]/50 px-4 py-4 text-center">
              <p className="text-sm sm:text-base font-serif font-extrabold text-[#9a3412] uppercase tracking-wide">
                PROPOSED – A.G.M LAW COLLEGE
              </p>
              <p className="text-xs sm:text-sm font-semibold text-[#9a3412] mt-0.5">
                Nej Cross-Shamanewadi – 591239, Tq: Chikodi, Dist: Belagavi
              </p>
              <p className="text-[11px] sm:text-xs font-bold text-[#0a192f] mt-1">
                BA LL.B. &amp; BBA LL.B. (5 Years Integrated Courses) &nbsp;|&nbsp; LL.B. (3 Years Degree Course)
              </p>
            </div>

            {/* Vacancies & Qualifications Table */}
            <div className="overflow-x-auto rounded-b-2xl border border-[#d4af37]/50 shadow-xs mb-8">
              <table className="min-w-full text-xs sm:text-sm divide-y divide-slate-200">
                <thead className="bg-[#0a192f] text-white">
                  <tr>
                    <th
                      scope="col"
                      className="px-4 py-3.5 text-left text-[11px] font-bold uppercase tracking-widest text-[#d4af37] w-2/5"
                    >
                      Institutes &amp; Vacancies
                    </th>
                    <th
                      scope="col"
                      className="px-4 py-3.5 text-left text-[11px] font-bold uppercase tracking-widest text-[#d4af37] w-3/5"
                    >
                      Essential Educational Qualification
                    </th>
                  </tr>
                </thead>
                <tbody className="bg-white divide-y divide-slate-200">
                  {VACANCIES.map((item, idx) => (
                    <tr key={idx} className="hover:bg-slate-50/80 transition-colors">
                      <td className="px-4 py-3 font-bold text-[#0a192f] align-top">
                        {item.position}
                      </td>
                      <td className="px-4 py-3 text-slate-700 leading-relaxed align-top">
                        {item.qualification}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Application Instructions & Norms */}
            <div className="bg-slate-50/80 rounded-2xl p-5 sm:p-6 border border-slate-200/80 mb-8 space-y-3 text-xs sm:text-sm text-slate-700">
              <p className="leading-relaxed">
                <strong className="text-[#0a192f]">Note:</strong> Desirous candidates may submit their
                application along with relevant supportive documents or mail to{" "}
                <a
                  href="mailto:agmlawprincipal@gmail.com"
                  className="font-bold text-[#0a192f] underline decoration-[#d4af37] hover:text-[#d4af37] transition-colors"
                >
                  agmlawprincipal@gmail.com
                </a>{" "}
                on or before <strong className="text-[#0a192f]">27-11-2026</strong>. For any query
                contact{" "}
                <a
                  href="tel:+919108790808"
                  className="font-bold text-[#0a192f] hover:text-[#d4af37] transition-colors"
                >
                  +91 9108790808
                </a>
                .
              </p>
              <div className="pt-2 border-t border-slate-200/80 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs text-slate-600">
                <p>
                  <strong className="text-[#0a192f]">Eligibility:</strong> As per BCI / UGC / KSLU / State
                  Govt. and SDM Jain Math Trust Norms.
                </p>
                <p>
                  <strong className="text-[#0a192f]">Salary:</strong> Attractive and commensurate with
                  quality.
                </p>
              </div>
            </div>

            {/* Official Sign-off & Contact Bar */}
            <div className="border-t border-slate-200 pt-6 flex flex-col md:flex-row items-center justify-between gap-6">
              {/* Contact Helpdesk Info */}
              <div className="space-y-1.5 text-center md:text-left">
                <p className="text-xs font-bold uppercase tracking-widest text-slate-500">
                  Submission &amp; Queries:
                </p>
                <div className="flex flex-wrap items-center justify-center md:justify-start gap-4 text-xs font-semibold">
                  <a
                    href="mailto:agmlawprincipal@gmail.com"
                    className="inline-flex items-center gap-1.5 text-[#0a192f] hover:text-[#d4af37] transition-colors"
                  >
                    <Mail className="w-3.5 h-3.5 text-[#d4af37]" />
                    <span>agmlawprincipal@gmail.com</span>
                  </a>
                  <span className="text-slate-300">|</span>
                  <a
                    href="tel:+919108790808"
                    className="inline-flex items-center gap-1.5 text-[#0a192f] hover:text-[#d4af37] transition-colors"
                  >
                    <Phone className="w-3.5 h-3.5 text-[#d4af37]" />
                    <span>+91 9108790808</span>
                  </a>
                </div>
                <p className="text-[11px] text-slate-500 pt-1">
                  Place: Nej-Shamanewadi &nbsp;•&nbsp; Date: 11-11-2026 (Uploaded on 11/11/2026)
                </p>
              </div>

              {/* Signatory Authority */}
              <div className="text-center md:text-right shrink-0">
                <p className="text-xs font-semibold text-slate-500 mb-0.5">-Sd-</p>
                <div className="inline-block border-b-2 border-slate-300 pb-1 mb-1 px-4">
                  <p className="font-serif font-black text-base text-[#0a192f] tracking-wide uppercase">
                    PRESIDENT
                  </p>
                </div>
                <p className="text-xs font-bold text-slate-700">S.D.M Jainmatt Trust®</p>
                <p className="text-[10px] text-slate-500 uppercase tracking-wider">
                  Navagrah Teerth, NH-4 Road, VARUR–581 207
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
                View Official Notice
              </button>

              <a
                href="/documents/recruitment-notice-2026.pdf"
                download="AGM-Law-College-Recruitment-Notice-2026.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-white text-[#0a192f] border border-slate-300 text-xs font-bold uppercase tracking-wider hover:border-[#d4af37] hover:text-[#d4af37] transition-all shadow-xs hover:-translate-y-0.5"
              >
                <Download className="w-4 h-4 text-[#d4af37]" />
                Download Official PDF
              </a>

              <a
                href="mailto:agmlawprincipal@gmail.com?subject=Application%20for%20AGM%20Law%20College%20Recruitment%202026"
                className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-gradient-to-r from-[#d4af37] to-[#b5952f] text-white text-xs font-bold uppercase tracking-wider hover:opacity-95 transition-all shadow-md hover:-translate-y-0.5"
              >
                <CheckCircle2 className="w-4 h-4" />
                Apply via Email
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Interactive Modal to Inspect the Official Document */}
      {isModalOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Official Recruitment Notice 2026 Modal"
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
                  Recruitment Notice 2026 (Uploaded: 11/11/2026)
                </h4>
              </div>
              <div className="flex items-center gap-3">
                <a
                  href="/documents/recruitment-notice-2026.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                  download="AGM-Law-College-Recruitment-Notice-2026.pdf"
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
                  src="/documents/recruitment-notice-2026.png"
                  alt="Recruitment Notice 2026 - Walk-In Interview for Proposed A.G.M Law College, Nej-Shamanewadi"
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
                Queries:{" "}
                <a href="tel:+919108790808" className="font-bold text-[#0a192f] hover:underline">
                  +91 9108790808
                </a>
              </span>
              <div className="flex items-center gap-2">
                <a
                  href="/documents/recruitment-notice-2026.pdf"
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
