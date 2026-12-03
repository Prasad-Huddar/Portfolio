import { useState } from 'react';
import {
  Award,
  BookOpen,
  Trophy,
  FileCheck2,
  ExternalLink,
  X,
  Download,
  ShieldCheck,
  Maximize2,
} from 'lucide-react';
import { ACHIEVEMENTS, CERTIFICATES } from '../data/portfolioData';
import Reveal from './Reveal';

export default function Achievements({ selectedCert, onSelectCert }) {
  const [certFilter, setCertFilter] = useState('All');
  const categories = ['All', 'Research', 'Academic', 'Industry', 'Competition', 'Cloud'];

  const filteredCerts =
    certFilter === 'All'
      ? CERTIFICATES
      : CERTIFICATES.filter((c) => c.category === certFilter);

  const { ieee, drivendata } = ACHIEVEMENTS;

  return (
    <section
      id="achievements"
      className="py-24 border-t border-slate-200/80 dark:border-slate-800/70 bg-slate-100/40 dark:bg-[#070b0e]"
    >
      <div className="max-w-5xl mx-auto px-4 sm:px-6 space-y-14">
        <Reveal>
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div className="space-y-2">
              <p className="text-[11px] font-mono uppercase tracking-[0.2em] text-teal-600 dark:text-teal-400">
                04 · Achievements
              </p>
              <h2 className="font-serif text-3xl sm:text-4xl font-medium text-slate-900 dark:text-white">
                Publications, Rankings & Credentials
              </h2>
            </div>
            <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 max-w-sm">
              Peer-reviewed IEEE Xplore publication, top-1% ML competition rank, and verified
              industry certifications.
            </p>
          </div>
        </Reveal>

        {/* Spotlight Cards */}
        <div className="grid lg:grid-cols-2 gap-6">
          <Reveal>
            <article className="h-full rounded-3xl border border-slate-200/90 dark:border-slate-800/90 bg-white/90 dark:bg-[#0a0f13]/90 p-6 sm:p-7 flex flex-col justify-between transition-colors hover:border-teal-500/40">
              <div className="space-y-4">
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[11px] font-mono bg-rose-500/10 text-rose-700 dark:text-rose-300 border border-rose-500/20">
                    <BookOpen className="w-3 h-3" />
                    {ieee.title}
                  </span>
                  <span className="text-xs font-mono text-slate-400">{ieee.dates}</span>
                </div>

                <div>
                  <h3 className="font-serif text-xl sm:text-2xl font-medium text-slate-900 dark:text-white leading-snug">
                    “{ieee.paperTitle}”
                  </h3>
                  <p className="text-xs text-slate-600 dark:text-slate-400 mt-2 leading-relaxed">
                    {ieee.venue}
                  </p>
                  <p className="text-[11px] font-mono text-slate-500 mt-1">{ieee.organizer}</p>
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 pt-1">
                  {ieee.metrics.map((m) => (
                    <div
                      key={m.label}
                      className="rounded-xl border border-slate-200/80 dark:border-slate-800 bg-slate-50/70 dark:bg-[#070b0e] px-3 py-2"
                    >
                      <p className="text-[10px] font-mono uppercase text-slate-500">{m.label}</p>
                      <p className="font-serif text-lg font-medium text-teal-700 dark:text-teal-300">
                        {m.value}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              <div className="mt-6 pt-4 border-t border-slate-100 dark:border-slate-800 flex flex-wrap gap-2.5">
                <button
                  type="button"
                  onClick={() => onSelectCert(CERTIFICATES[0])}
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-slate-900 dark:bg-teal-400 text-white dark:text-slate-950 text-xs font-semibold hover:opacity-90 transition-opacity cursor-pointer"
                >
                  <FileCheck2 className="w-3.5 h-3.5" />
                  <span>View Author Certificate</span>
                </button>
                <a
                  href={ieee.paperUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full border border-teal-500/40 text-teal-700 dark:text-teal-300 hover:bg-teal-500/10 text-xs font-semibold transition-colors"
                >
                  <ExternalLink className="w-3.5 h-3.5" />
                  <span>Read on IEEE Xplore</span>
                </a>
              </div>
            </article>
          </Reveal>

          <Reveal delay={90}>
            <article className="h-full rounded-3xl border border-slate-200/90 dark:border-slate-800/90 bg-white/90 dark:bg-[#0a0f13]/90 p-6 sm:p-7 flex flex-col justify-between transition-colors hover:border-teal-500/40">
              <div className="space-y-4">
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[11px] font-mono bg-amber-500/10 text-amber-700 dark:text-amber-300 border border-amber-500/20">
                    <Trophy className="w-3 h-3" />
                    DrivenData Competition
                  </span>
                  <span className="text-xs font-mono text-emerald-600 dark:text-emerald-400 font-semibold">
                    {drivendata.auroc}
                  </span>
                </div>

                <div>
                  <h3 className="font-serif text-xl sm:text-2xl font-medium text-slate-900 dark:text-white">
                    {drivendata.title}
                  </h3>
                  <p className="text-xs text-slate-600 dark:text-slate-400 mt-1">
                    {drivendata.subtitle} · {drivendata.submissions}
                  </p>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div className="rounded-xl border border-slate-200/80 dark:border-slate-800 bg-slate-50/70 dark:bg-[#070b0e] px-3 py-2.5">
                    <p className="text-[10px] font-mono uppercase text-slate-500">Global Rank</p>
                    <p className="font-serif text-lg font-medium text-slate-900 dark:text-white mt-0.5">
                      {drivendata.rankResume}
                    </p>
                  </div>
                  <div className="rounded-xl border border-slate-200/80 dark:border-slate-800 bg-slate-50/70 dark:bg-[#070b0e] px-3 py-2.5">
                    <p className="text-[10px] font-mono uppercase text-slate-500">Metric</p>
                    <p className="font-serif text-lg font-medium text-teal-700 dark:text-teal-300 mt-0.5">
                      {drivendata.auroc}
                    </p>
                  </div>
                </div>

                <p className="text-[11px] text-slate-500 dark:text-slate-400 leading-relaxed">
                  {drivendata.note}
                </p>
              </div>

              <div className="mt-6 pt-4 border-t border-slate-100 dark:border-slate-800 flex flex-wrap gap-2.5">
                <button
                  type="button"
                  onClick={() => onSelectCert(CERTIFICATES.find((c) => c.id === 'cert-drivendata'))}
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-slate-900 dark:bg-teal-400 text-white dark:text-slate-950 text-xs font-semibold hover:opacity-90 transition-opacity cursor-pointer"
                >
                  <Maximize2 className="w-3.5 h-3.5" />
                  <span>View Standing</span>
                </button>
                <a
                  href={drivendata.profileUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:border-teal-500/50 text-xs font-medium transition-colors"
                >
                  <ExternalLink className="w-3.5 h-3.5" />
                  <span>DrivenData Profile</span>
                </a>
              </div>
            </article>
          </Reveal>
        </div>

        {/* Certificate Gallery */}
        <Reveal delay={80}>
          <div className="space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="flex items-center gap-2">
                <Award className="w-4 h-4 text-teal-500" />
                <h3 className="font-serif text-2xl font-medium text-slate-900 dark:text-white">
                  Certificate Gallery
                </h3>
              </div>

              <div className="flex flex-wrap gap-1.5">
                {categories.map((cat) => (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => setCertFilter(cat)}
                    className={`px-3 py-1 rounded-full text-xs font-medium transition-all cursor-pointer ${
                      certFilter === cat
                        ? 'bg-teal-500 text-slate-950 font-semibold'
                        : 'bg-white/80 dark:bg-[#0a0f13] text-slate-600 dark:text-slate-400 border border-slate-200 dark:border-slate-800 hover:border-teal-500/40'
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>
            </div>

            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {filteredCerts.map((cert) => (
                <button
                  key={cert.id}
                  type="button"
                  onClick={() => onSelectCert(cert)}
                  className="group text-left rounded-2xl border border-slate-200/90 dark:border-slate-800/90 bg-white/90 dark:bg-[#0a0f13]/90 overflow-hidden hover:border-teal-500/40 transition-all duration-300 hover:-translate-y-0.5 flex flex-col justify-between cursor-pointer"
                >
                  <div className="w-full">
                    <div className="relative h-40 bg-slate-100 dark:bg-[#05080a] border-b border-slate-200 dark:border-slate-800 overflow-hidden flex items-center justify-center">
                      {cert.thumbSrc || (cert.type === 'image' && cert.src) ? (
                        <img
                          src={cert.thumbSrc || cert.src}
                          alt={cert.title}
                          className="w-full h-full object-cover object-top group-hover:scale-[1.03] transition-transform duration-300"
                        />
                      ) : cert.type === 'pdf' ? (
                        <div className="p-4 text-center space-y-2">
                          <div className="mx-auto w-10 h-10 rounded-full bg-rose-500/10 text-rose-500 flex items-center justify-center">
                            <FileCheck2 className="w-5 h-5" />
                          </div>
                          <p className="font-serif text-base text-slate-800 dark:text-slate-200">
                            IEEE INSECT 2026 PDF
                          </p>
                          <p className="text-[11px] font-mono text-slate-500">
                            Click to preview certificate
                          </p>
                        </div>
                      ) : (
                        <div className="p-4 text-center space-y-2">
                          <div className="mx-auto w-10 h-10 rounded-full bg-amber-500/10 text-amber-500 flex items-center justify-center">
                            <ShieldCheck className="w-5 h-5" />
                          </div>
                          <p className="font-serif text-base text-slate-800 dark:text-slate-200">
                            AWS Solutions Architect
                          </p>
                          <p className="text-[11px] font-mono text-slate-500">
                            Infosys Springboard · Sept 2023
                          </p>
                        </div>
                      )}

                      <span className="absolute top-2.5 left-2.5 px-2.5 py-0.5 rounded-full text-[10px] font-mono bg-black/75 text-white backdrop-blur-sm">
                        {cert.category}
                      </span>
                    </div>

                    <div className="p-4 space-y-1">
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-[11px] font-mono text-teal-600 dark:text-teal-400">
                          {cert.highlight}
                        </span>
                        <span className="text-[11px] font-mono text-slate-400">{cert.date}</span>
                      </div>
                      <h4 className="font-serif text-lg font-medium text-slate-900 dark:text-white group-hover:text-teal-600 dark:group-hover:text-teal-300 transition-colors leading-snug">
                        {cert.title}
                      </h4>
                      <p className="text-xs text-slate-500 dark:text-slate-400">{cert.issuer}</p>
                    </div>
                  </div>

                  <div className="w-full px-4 pb-3 pt-2 border-t border-slate-100 dark:border-slate-800/70 flex items-center justify-between text-[11px] font-mono text-slate-500">
                    <span className="truncate">{cert.verifyCode}</span>
                    <Maximize2 className="w-3.5 h-3.5 text-teal-500 shrink-0 ml-2" />
                  </div>
                </button>
              ))}
            </div>
          </div>
        </Reveal>
      </div>

      {/* Certificate Lightbox Modal */}
      {selectedCert && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-sm"
          onClick={() => onSelectCert(null)}
          role="dialog"
          aria-modal="true"
          aria-label={selectedCert.title}
        >
          <div
            className="w-full max-w-4xl max-h-[90vh] flex flex-col rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0b1014] shadow-2xl overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between px-5 py-3.5 border-b border-slate-200 dark:border-slate-800">
              <div>
                <h3 className="font-serif text-lg font-medium text-slate-900 dark:text-white">
                  {selectedCert.title}
                </h3>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  {selectedCert.issuer} · {selectedCert.date}
                </p>
              </div>
              <div className="flex items-center gap-2">
                {(selectedCert.pdfSrc || selectedCert.src) && (
                  <a
                    href={selectedCert.pdfSrc || selectedCert.src}
                    download
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-slate-900 dark:bg-teal-400 text-white dark:text-slate-950 text-xs font-semibold hover:opacity-90 transition-opacity"
                  >
                    <Download className="w-3.5 h-3.5" />
                    <span className="hidden sm:inline">Download</span>
                  </a>
                )}
                <button
                  type="button"
                  onClick={() => onSelectCert(null)}
                  aria-label="Close certificate preview"
                  className="p-1.5 rounded-full text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>

            <div className="flex-1 overflow-auto bg-slate-100 dark:bg-[#05080a] p-4 flex flex-col items-center justify-center">
              {selectedCert.type === 'image' && selectedCert.src ? (
                <img
                  src={selectedCert.src}
                  alt={selectedCert.title}
                  className="max-h-[65vh] w-auto rounded-lg shadow-lg border border-slate-200 dark:border-slate-800"
                />
              ) : selectedCert.type === 'pdf' && selectedCert.src ? (
                <iframe
                  src={selectedCert.src}
                  title={selectedCert.title}
                  className="w-full h-[65vh] rounded-lg border border-slate-200 dark:border-slate-800 bg-white"
                />
              ) : (
                <div className="max-w-md text-center p-8 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0b1014] space-y-3">
                  <ShieldCheck className="w-12 h-12 text-amber-500 mx-auto" />
                  <h4 className="font-serif text-xl font-medium text-slate-900 dark:text-white">
                    {selectedCert.title}
                  </h4>
                  <p className="text-sm text-slate-600 dark:text-slate-300">
                    {selectedCert.description}
                  </p>
                  <p className="text-xs font-mono text-teal-600 dark:text-teal-400">
                    {selectedCert.verifyCode}
                  </p>
                </div>
              )}
            </div>

            <div className="px-5 py-3 border-t border-slate-200 dark:border-slate-800 flex flex-wrap items-center justify-between gap-2 text-xs text-slate-600 dark:text-slate-400">
              <span>{selectedCert.description}</span>
              <span className="font-mono text-[11px] text-teal-600 dark:text-teal-400">
                {selectedCert.verifyCode}
              </span>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
