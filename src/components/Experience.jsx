import { Briefcase, Calendar, MapPin, ArrowUpRight, Github, ExternalLink } from 'lucide-react';
import { EXPERIENCES } from '../data/portfolioData';
import Reveal from './Reveal';

export default function Experience() {
  return (
    <section
      id="experience"
      className="py-24 border-t border-slate-200/80 dark:border-slate-800/70 bg-slate-100/40 dark:bg-[#070b0e]"
    >
      <div className="max-w-5xl mx-auto px-4 sm:px-6 space-y-12">
        <Reveal>
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div className="space-y-2">
              <p className="text-[11px] font-mono uppercase tracking-[0.2em] text-teal-600 dark:text-teal-400">
                02 · Experience
              </p>
              <h2 className="font-serif text-3xl sm:text-4xl font-medium text-slate-900 dark:text-white">
                Industry & Internship Work
              </h2>
            </div>
            <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 max-w-sm">
              Applied engineering across cloud-deployed MERN platforms and AI-driven ONDC seller
              onboarding workflows.
            </p>
          </div>
        </Reveal>

        <div className="grid md:grid-cols-2 gap-6">
          {EXPERIENCES.map((exp, idx) => (
            <Reveal key={exp.id} delay={idx * 90}>
              <article className="h-full flex flex-col justify-between rounded-2xl border border-slate-200/90 dark:border-slate-800/90 bg-white/90 dark:bg-[#0a0f13]/90 p-6 transition-all duration-300 hover:-translate-y-0.5 hover:border-teal-500/40">
                <div className="space-y-4">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[11px] font-mono bg-teal-500/10 text-teal-700 dark:text-teal-300 border border-teal-500/20">
                      <Briefcase className="w-3 h-3" />
                      {exp.type}
                    </span>
                    <span className="inline-flex items-center gap-1 text-xs font-mono text-slate-500 dark:text-slate-400">
                      <Calendar className="w-3 h-3" />
                      {exp.period}
                    </span>
                  </div>

                  <div>
                    <h3 className="font-serif text-2xl font-medium text-slate-900 dark:text-white">
                      {exp.organization}
                    </h3>
                    <p className="text-xs sm:text-sm font-medium text-teal-700 dark:text-teal-300 mt-0.5">
                      {exp.role}
                    </p>
                    <p className="inline-flex items-center gap-1 text-[11px] text-slate-500 dark:text-slate-400 mt-1">
                      <MapPin className="w-3 h-3" />
                      {exp.location}
                    </p>
                  </div>

                  <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                    {exp.summary}
                  </p>

                  <ul className="space-y-2 pt-1">
                    {exp.bullets.map((b) => (
                      <li
                        key={b}
                        className="flex gap-2.5 text-xs sm:text-sm text-slate-600 dark:text-slate-400 leading-relaxed"
                      >
                        <span className="mt-2 h-1 w-1 rounded-full bg-teal-500 shrink-0" />
                        <span>{b}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-6 pt-4 border-t border-slate-100 dark:border-slate-800/80 space-y-3">
                  <div className="flex flex-wrap gap-1.5">
                    {exp.stack.map((tech) => (
                      <span
                        key={tech}
                        className="px-2 py-0.5 rounded-full text-[11px] font-mono bg-slate-100 dark:bg-slate-800/80 text-slate-600 dark:text-slate-300"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                  <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
                    <div className="flex items-center gap-2">
                      {exp.liveUrl && (
                        <a
                          href={exp.liveUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-slate-900 dark:bg-teal-400 text-white dark:text-slate-950 text-[11px] font-semibold hover:opacity-90 transition-opacity"
                        >
                          <span>Live Demo</span>
                          <ExternalLink className="w-3 h-3" />
                        </a>
                      )}
                      {exp.githubUrl && (
                        <a
                          href={exp.githubUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center gap-1 px-3 py-1 rounded-full border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:border-teal-500/50 text-[11px] font-medium transition-colors"
                        >
                          <Github className="w-3 h-3" />
                          <span>GitHub</span>
                        </a>
                      )}
                    </div>
                    <a
                      href="#projects"
                      className="inline-flex items-center gap-1 text-xs font-medium text-teal-700 dark:text-teal-300 hover:underline shrink-0"
                    >
                      <span>Related Build</span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </a>
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
