import { useState } from 'react';
import {
  GraduationCap,
  Code2,
  MapPin,
  Calendar,
  BookOpen,
  Clapperboard,
  FolderGit2,
} from 'lucide-react';
import { EDUCATION, SKILL_GROUPS, PROFILE } from '../data/portfolioData';
import Reveal from './Reveal';

function CricketIcon({ className }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <path d="M5 19l5.5-5.5" />
      <path d="M10.5 13.5l6.8-6.8a1.8 1.8 0 0 0-2.5-2.5L8 11l2.5 2.5Z" />
      <circle cx="17.5" cy="16.5" r="2.5" />
    </svg>
  );
}

const HOBBIES = [
  { id: 'cricket', label: 'Cricket', icon: CricketIcon },
  { id: 'reading', label: 'Reading Books', icon: BookOpen },
  { id: 'movies', label: 'Watching Movies', icon: Clapperboard },
  { id: 'projects', label: 'Projects', icon: FolderGit2, href: '#projects' },
];

const SOFT_SKILLS = [
  'Problem Solving',
  'Leadership',
  'Teamwork',
  'Communication',
  'Time Management',
  'Technical Documentation',
];

export default function About() {
  const [selectedCategory, setSelectedCategory] = useState('All');

  const categories = ['All', ...SKILL_GROUPS.map((g) => g.category)];
  const visibleGroups =
    selectedCategory === 'All'
      ? SKILL_GROUPS
      : SKILL_GROUPS.filter((g) => g.category === selectedCategory);

  return (
    <section
      id="about"
      className="py-24 border-t border-slate-200/80 dark:border-slate-800/70"
    >
      <div className="max-w-5xl mx-auto px-4 sm:px-6 space-y-12">
        <Reveal>
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div className="space-y-2 max-w-xl">
              <p className="text-[11px] font-mono uppercase tracking-[0.2em] text-teal-600 dark:text-teal-400">
                01 · About
              </p>
              <h2 className="font-serif text-3xl sm:text-4xl font-medium text-slate-900 dark:text-white">
                About Me
              </h2>
            </div>
            <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400">
              What I build & focus on · {PROFILE.location}
            </p>
          </div>
        </Reveal>

        {/* Editorial Narrative + Interactive Core Pillars */}
        <Reveal delay={40}>
          <div className="grid lg:grid-cols-12 gap-5 items-stretch">
            {/* Left Narrative Card */}
            <div className="lg:col-span-7 rounded-3xl border border-slate-200/90 dark:border-slate-800/90 bg-white/85 dark:bg-[#0a0f13]/85 p-6 sm:p-7 space-y-4 text-sm text-slate-600 dark:text-slate-300 leading-relaxed flex flex-col justify-between">
              <div className="space-y-4">
                <p>
                  I’m a <strong className="text-slate-900 dark:text-white font-semibold">Computer Science &amp; Engineering undergraduate (Class of 2027)</strong> at{' '}
                  <strong className="text-slate-900 dark:text-white font-semibold">KLE Technological University (BVB), Hubballi</strong>, with a keen interest in{' '}
                  <strong className="text-slate-900 dark:text-white font-semibold">AI/ML, Computer Vision, Full-Stack Development, and Cloud Computing</strong>.
                </p>
                <p>
                  I enjoy working on challenging problems, from designing efficient machine learning models to developing intelligent vision systems and scalable web applications. My interests extend to applied research and competitive machine learning, with an{' '}
                  <strong className="text-slate-900 dark:text-white font-semibold">IEEE Xplore</strong> research publication and a global rank of{' '}
                  <strong className="text-slate-900 dark:text-white font-semibold">61 out of 8,535</strong> on DrivenData.
                </p>
                <p>
                  I believe in learning through experimentation, embracing new challenges, and building technology that is both innovative and practical.
                </p>
              </div>
            </div>

            {/* Right Hobbies & Engineering Strengths Panel */}
            <div className="lg:col-span-5 rounded-3xl border border-slate-200/90 dark:border-slate-800/90 bg-white/85 dark:bg-[#0a0f13]/85 p-6 sm:p-7 flex flex-col justify-between space-y-5">
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <h3 className="font-mono text-sm font-semibold text-slate-900 dark:text-white">
                    Hobbies
                  </h3>
                  <span className="font-mono text-[10px] uppercase tracking-wider text-slate-400">
                    Off the clock
                  </span>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  {HOBBIES.map((hobby) => {
                    const Icon = hobby.icon;
                    const cardClass =
                      'group rounded-2xl border border-slate-200/85 dark:border-slate-800 bg-slate-50/75 dark:bg-[#070b0e] p-4 flex flex-col items-center justify-center text-center gap-2.5 hover:border-teal-500/50 hover:-translate-y-0.5 transition-all duration-200';
                    return hobby.href ? (
                      <a key={hobby.id} href={hobby.href} className={cardClass}>
                        <Icon className="w-5 h-5 text-teal-600 dark:text-teal-400 group-hover:scale-110 transition-transform" />
                        <span className="text-xs font-semibold text-slate-800 dark:text-slate-100">
                          {hobby.label}
                        </span>
                      </a>
                    ) : (
                      <div key={hobby.id} className={cardClass}>
                        <Icon className="w-5 h-5 text-teal-600 dark:text-teal-400 group-hover:scale-110 transition-transform" />
                        <span className="text-xs font-semibold text-slate-800 dark:text-slate-100">
                          {hobby.label}
                        </span>
                      </div>
                    );
                  })}
                </div>
              </div>

              <div className="pt-3 border-t border-slate-100 dark:border-slate-800/80 space-y-2">
                <p className="font-mono text-[10px] uppercase tracking-wider text-slate-400">
                  Engineering Strengths
                </p>
                <div className="flex flex-wrap gap-1.5">
                  {SOFT_SKILLS.map((s) => (
                    <span
                      key={s}
                      className="px-2.5 py-0.5 rounded-full text-[11px] bg-slate-100 dark:bg-slate-800/80 text-slate-600 dark:text-slate-300"
                    >
                      {s}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </Reveal>

        {/* Visual Editorial Divider */}
        <div className="h-px w-full bg-slate-200 dark:bg-slate-800/80" aria-hidden="true" />

        {/* 01.A — Education Block */}
        <Reveal delay={60}>
          <div className="space-y-5">
            <div className="flex items-center justify-between border-b border-slate-200/80 dark:border-slate-800/80 pb-3">
              <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-slate-600 dark:text-slate-300">
                <GraduationCap className="w-4 h-4 text-teal-600 dark:text-teal-400" />
                <h3>Education</h3>
              </div>
              <span className="text-[11px] font-mono text-slate-400">01.A · Academic Timeline</span>
            </div>

            <div className="relative">
              <div
                aria-hidden="true"
                className="hidden md:block absolute top-[11px] left-4 right-4 h-px bg-slate-200 dark:bg-slate-800"
              />

              <div className="grid md:grid-cols-3 gap-5">
                {EDUCATION.map((edu) => (
                  <div key={edu.institution} className="relative pt-0 md:pt-7 flex flex-col">
                    <span
                      aria-hidden="true"
                      className={`hidden md:block absolute top-[6px] left-5 h-2.5 w-2.5 rounded-full ring-4 ring-[#faf9f6] dark:ring-[#05080a] ${
                        edu.status === 'Pursuing'
                          ? 'bg-teal-500'
                          : 'bg-slate-400 dark:bg-slate-700'
                      }`}
                    />
                    <div className="h-full rounded-2xl border border-slate-200/90 dark:border-slate-800/90 bg-white/85 dark:bg-[#0a0f13]/85 p-5 transition-colors hover:border-teal-500/40 flex flex-col justify-between">
                      <div>
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <span className="inline-flex items-center gap-1 text-[11px] font-mono text-teal-600 dark:text-teal-400">
                            <Calendar className="w-3 h-3" />
                            {edu.period}
                          </span>
                          <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300">
                            {edu.status}
                          </span>
                        </div>
                        <h4 className="mt-2.5 font-serif text-lg font-medium text-slate-900 dark:text-white leading-snug">
                          {edu.institution}
                        </h4>
                        <p className="text-xs font-medium text-slate-700 dark:text-slate-300 mt-1">
                          {edu.degree}
                        </p>
                        <p className="inline-flex items-center gap-1 text-[11px] text-slate-500 dark:text-slate-400 mt-1.5">
                          <MapPin className="w-3 h-3" />
                          {edu.location}
                        </p>
                      </div>

                      {edu.highlights.length > 0 && (
                        <ul className="mt-3 pt-3 border-t border-slate-100 dark:border-slate-800/70 space-y-1.5">
                          {edu.highlights.map((h) => (
                            <li
                              key={h}
                              className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed flex gap-2"
                            >
                              <span className="text-teal-500">·</span>
                              <span>{h}</span>
                            </li>
                          ))}
                        </ul>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </Reveal>

        {/* Visual Editorial Divider */}
        <div className="h-px w-full bg-slate-200 dark:bg-slate-800/80" aria-hidden="true" />

        {/* 01.B — Technical Skills Block */}
        <Reveal delay={100}>
          <div id="skills" className="space-y-5">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-slate-200/80 dark:border-slate-800/80 pb-3">
              <div className="flex items-center gap-3">
                <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-slate-600 dark:text-slate-300">
                  <Code2 className="w-4 h-4 text-teal-600 dark:text-teal-400" />
                  <h3>Technical Skills</h3>
                </div>
                <span className="text-[11px] font-mono text-slate-400 hidden sm:inline">
                  01.B · Capabilities
                </span>
              </div>

              <div className="flex flex-wrap gap-1.5">
                {categories.map((cat) => (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => setSelectedCategory(cat)}
                    className={`px-2.5 py-1 rounded-full text-[11px] font-medium whitespace-nowrap transition-all cursor-pointer ${
                      selectedCategory === cat
                        ? 'bg-slate-900 dark:bg-teal-400 text-white dark:text-slate-950'
                        : 'bg-white/70 dark:bg-[#0a0f13] text-slate-600 dark:text-slate-400 border border-slate-200 dark:border-slate-800 hover:border-teal-500/40'
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>
            </div>

            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {visibleGroups.map((group) => (
                <div
                  key={group.category}
                  className="rounded-2xl border border-slate-200/90 dark:border-slate-800/90 bg-white/85 dark:bg-[#0a0f13]/85 p-4 space-y-3 transition-colors hover:border-teal-500/40"
                >
                  <div className="flex items-center justify-between">
                    <h4 className="text-[11px] font-mono uppercase tracking-wider font-semibold text-slate-700 dark:text-slate-300">
                      {group.category}
                    </h4>
                    <span className="text-[11px] font-mono text-slate-400">
                      {group.items.length}
                    </span>
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {group.items.map((skill) => (
                      <span
                        key={skill}
                        className="px-2.5 py-1 rounded-full text-xs font-medium bg-slate-100/90 dark:bg-slate-800/80 text-slate-700 dark:text-slate-200 border border-slate-200/70 dark:border-slate-700/60 hover:border-teal-500/50 transition-colors"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
