import { useState } from 'react';
import {
  Mail,
  Phone,
  MapPin,
  Github,
  Linkedin,
  Copy,
  Check,
  Send,
  ArrowUp,
  FileText,
} from 'lucide-react';
import { PROFILE } from '../data/portfolioData';
import Reveal from './Reveal';

export default function ContactFooter({ onOpenResume }) {
  const [copied, setCopied] = useState(false);
  const [senderName, setSenderName] = useState('');
  const [senderSubject, setSenderSubject] = useState('');
  const [messageBody, setMessageBody] = useState('');

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard blocked
    }
  };

  const handleMailtoSubmit = (e) => {
    e.preventDefault();
    const subject = encodeURIComponent(
      senderSubject.trim() || `Portfolio Inquiry from ${senderName.trim() || 'Visitor'}`
    );
    const body = encodeURIComponent(
      `${messageBody.trim()}${senderName.trim() ? `\n\n— ${senderName.trim()}` : ''}`
    );
    window.location.href = `mailto:${PROFILE.email}?subject=${subject}&body=${body}`;
  };

  return (
    <footer
      id="contact"
      className="border-t border-slate-200/80 dark:border-slate-800/70 bg-[#faf9f6] dark:bg-[#05080a]"
    >
      <div className="max-w-5xl mx-auto px-4 sm:px-6 py-24 space-y-14">
        <Reveal>
          <div className="grid lg:grid-cols-12 gap-10 items-start">
            {/* Direct Contact */}
            <div className="lg:col-span-5 space-y-6">
              <div className="space-y-2">
                <p className="text-[11px] font-mono uppercase tracking-[0.2em] text-teal-600 dark:text-teal-400">
                  05 · Contact
                </p>
                <h2 className="font-serif text-3xl sm:text-4xl font-medium text-slate-900 dark:text-white">
                  Let’s Connect
                </h2>
                <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                  Open to software engineering internships, AI/ML research collaborations, and
                  full-stack product builds.
                </p>
              </div>

              <div className="space-y-2.5">
                <div className="flex items-center justify-between gap-3 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white/80 dark:bg-[#0a0f13]/80 px-4 py-3">
                  <div className="flex items-center gap-3 min-w-0">
                    <Mail className="w-4 h-4 text-teal-600 dark:text-teal-400 shrink-0" />
                    <a
                      href={`mailto:${PROFILE.email}`}
                      className="text-sm font-medium text-slate-800 dark:text-slate-200 truncate hover:text-teal-600 dark:hover:text-teal-300"
                    >
                      {PROFILE.email}
                    </a>
                  </div>
                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    aria-label="Copy email address"
                    className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[11px] font-mono bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:text-teal-600 dark:hover:text-teal-300 cursor-pointer shrink-0"
                  >
                    {copied ? (
                      <>
                        <Check className="w-3 h-3 text-emerald-500" />
                        <span>Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-3 h-3" />
                        <span>Copy</span>
                      </>
                    )}
                  </button>
                </div>

                <div className="flex items-center gap-3 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white/80 dark:bg-[#0a0f13]/80 px-4 py-3">
                  <Phone className="w-4 h-4 text-teal-600 dark:text-teal-400 shrink-0" />
                  <a
                    href={`tel:${PROFILE.phone.replace(/\s+/g, '')}`}
                    className="text-sm font-medium text-slate-800 dark:text-slate-200 hover:text-teal-600 dark:hover:text-teal-300"
                  >
                    {PROFILE.phone}
                  </a>
                </div>

                <div className="flex items-center gap-3 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white/80 dark:bg-[#0a0f13]/80 px-4 py-3">
                  <MapPin className="w-4 h-4 text-teal-600 dark:text-teal-400 shrink-0" />
                  <span className="text-sm text-slate-700 dark:text-slate-300">
                    {PROFILE.location}
                  </span>
                </div>
              </div>

              <div className="flex flex-wrap gap-2">
                <a
                  href={PROFILE.github}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full border border-slate-200 dark:border-slate-800 bg-white/80 dark:bg-[#0a0f13] text-xs font-medium text-slate-700 dark:text-slate-200 hover:border-teal-500/40 transition-colors"
                >
                  <Github className="w-3.5 h-3.5" />
                  <span>GitHub</span>
                </a>
                <a
                  href={PROFILE.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full border border-slate-200 dark:border-slate-800 bg-white/80 dark:bg-[#0a0f13] text-xs font-medium text-slate-700 dark:text-slate-200 hover:border-teal-500/40 transition-colors"
                >
                  <Linkedin className="w-3.5 h-3.5" />
                  <span>LinkedIn</span>
                </a>
                <button
                  type="button"
                  onClick={onOpenResume}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full border border-slate-200 dark:border-slate-800 bg-white/80 dark:bg-[#0a0f13] text-xs font-medium text-slate-700 dark:text-slate-200 hover:border-teal-500/40 transition-colors cursor-pointer"
                >
                  <FileText className="w-3.5 h-3.5 text-teal-600 dark:text-teal-400" />
                  <span>Résumé PDF</span>
                </button>
              </div>
            </div>

            {/* Composer */}
            <form
              onSubmit={handleMailtoSubmit}
              className="lg:col-span-7 rounded-3xl border border-slate-200/90 dark:border-slate-800/90 bg-white/90 dark:bg-[#0a0f13]/90 p-6 sm:p-7 space-y-4"
            >
              <div className="flex items-center justify-between">
                <h3 className="font-serif text-xl font-medium text-slate-900 dark:text-white">
                  Send a Direct Message
                </h3>
                <span className="text-[11px] font-mono text-slate-400">
                  Opens default mail client
                </span>
              </div>

              <div className="grid sm:grid-cols-2 gap-4">
                <label className="block space-y-1.5">
                  <span className="text-xs font-medium text-slate-600 dark:text-slate-300">
                    Your Name
                  </span>
                  <input
                    type="text"
                    value={senderName}
                    onChange={(e) => setSenderName(e.target.value)}
                    placeholder="Enter your name"
                    className="w-full rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-[#05080a] px-3.5 py-2.5 text-sm text-slate-900 dark:text-slate-100 placeholder:text-slate-400 focus:outline-none focus:border-teal-500"
                  />
                </label>

                <label className="block space-y-1.5">
                  <span className="text-xs font-medium text-slate-600 dark:text-slate-300">
                    Subject
                  </span>
                  <input
                    type="text"
                    value={senderSubject}
                    onChange={(e) => setSenderSubject(e.target.value)}
                    placeholder="Internship / Research Opportunity"
                    className="w-full rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-[#05080a] px-3.5 py-2.5 text-sm text-slate-900 dark:text-slate-100 placeholder:text-slate-400 focus:outline-none focus:border-teal-500"
                  />
                </label>
              </div>

              <label className="block space-y-1.5">
                <span className="text-xs font-medium text-slate-600 dark:text-slate-300">
                  Message
                </span>
                <textarea
                  rows={4}
                  required
                  value={messageBody}
                  onChange={(e) => setMessageBody(e.target.value)}
                  placeholder="Share project details, role, or collaboration idea..."
                  className="w-full rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-[#05080a] px-3.5 py-2.5 text-sm text-slate-900 dark:text-slate-100 placeholder:text-slate-400 focus:outline-none focus:border-teal-500 resize-none"
                />
              </label>

              <div className="flex justify-end">
                <button
                  type="submit"
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-slate-900 dark:bg-teal-400 text-white dark:text-slate-950 text-xs font-semibold hover:opacity-90 transition-opacity cursor-pointer"
                >
                  <Send className="w-3.5 h-3.5" />
                  <span>Compose Email</span>
                </button>
              </div>
            </form>
          </div>
        </Reveal>

        {/* Minimal Footer Bar */}
        <div className="pt-8 border-t border-slate-200 dark:border-slate-800/80 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500 dark:text-slate-400">
          <div className="flex items-center gap-2.5">
            <span className="flex h-7 w-7 items-center justify-center rounded-full bg-slate-900 dark:bg-teal-400/15 text-white dark:text-teal-300 border border-teal-500/40 font-mono font-semibold text-[10px] overflow-hidden">
              {PROFILE.avatar ? (
                <img
                  src={PROFILE.avatar}
                  alt={PROFILE.shortName}
                  className="h-full w-full object-cover object-[50%_20%] scale-125"
                />
              ) : (
                PROFILE.initials
              )}
            </span>
            <span>
              © {new Date().getFullYear()} {PROFILE.name}
            </span>
          </div>

          <div className="flex items-center gap-4">
            <a href="#about" className="hover:text-teal-600 dark:hover:text-teal-300 transition-colors">
              About
            </a>
            <a href="#experience" className="hover:text-teal-600 dark:hover:text-teal-300 transition-colors">
              Experience
            </a>
            <a href="#projects" className="hover:text-teal-600 dark:hover:text-teal-300 transition-colors">
              Projects
            </a>
            <a href="#achievements" className="hover:text-teal-600 dark:hover:text-teal-300 transition-colors">
              Achievements
            </a>
            <a
              href="#top"
              aria-label="Back to top"
              className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full border border-slate-200 dark:border-slate-800 hover:border-teal-500/40 text-slate-600 dark:text-slate-300"
            >
              <ArrowUp className="w-3 h-3" />
              <span>Top</span>
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
