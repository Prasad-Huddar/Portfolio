import { useState, useEffect, useMemo, useRef } from 'react';
import { Search, X, ArrowRight, FolderGit2, Briefcase, Award, GraduationCap, Code2 } from 'lucide-react';
import {
  FEATURED_PROJECTS,
  OTHER_VERIFIED_PROJECTS,
  EXPERIENCES,
  EDUCATION,
  SKILL_GROUPS,
  CERTIFICATES,
} from '../data/portfolioData';

export default function SearchModal({ isOpen, onClose, onSelectProject, onSelectCertificate }) {
  const [query, setQuery] = useState('');
  const inputRef = useRef(null);

  useEffect(() => {
    if (isOpen) {
      setQuery('');
      setTimeout(() => inputRef.current?.focus(), 40);
    }
  }, [isOpen]);

  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === 'Escape' && isOpen) onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, onClose]);

  const items = useMemo(() => {
    const all = [
      ...FEATURED_PROJECTS.map((p) => ({
        id: p.id,
        type: 'Project',
        title: p.shortTitle || p.title,
        subtitle: p.subtitle,
        keywords: [p.title, p.shortTitle, p.subtitle, p.category, ...p.stack].join(' ').toLowerCase(),
        action: () => onSelectProject(p),
      })),
      ...OTHER_VERIFIED_PROJECTS.map((p) => ({
        id: p.id,
        type: 'Project',
        title: p.title,
        subtitle: p.subtitle,
        keywords: [p.title, p.subtitle, ...p.stack].join(' ').toLowerCase(),
        href: '#other-projects',
      })),
      ...EXPERIENCES.map((e) => ({
        id: e.id,
        type: 'Experience',
        title: e.organization,
        subtitle: `${e.role} (${e.period})`,
        keywords: [e.organization, e.role, e.summary, ...e.stack].join(' ').toLowerCase(),
        href: '#experience',
      })),
      ...EDUCATION.map((ed, idx) => ({
        id: `edu-${idx}`,
        type: 'Education',
        title: ed.institution,
        subtitle: `${ed.degree} · ${ed.period}`,
        keywords: [ed.institution, ed.degree, ed.location].join(' ').toLowerCase(),
        href: '#about',
      })),
      ...CERTIFICATES.map((c) => ({
        id: c.id,
        type: 'Achievement',
        title: c.title,
        subtitle: `${c.issuer} · ${c.highlight}`,
        keywords: [c.title, c.issuer, c.category, c.highlight].join(' ').toLowerCase(),
        action: () => onSelectCertificate(c),
      })),
      ...SKILL_GROUPS.map((g) => ({
        id: `skill-${g.category}`,
        type: 'Skills',
        title: g.category,
        subtitle: g.items.join(', '),
        keywords: [g.category, ...g.items].join(' ').toLowerCase(),
        href: '#skills',
      })),
    ];

    const q = query.trim().toLowerCase();
    if (!q) return all.slice(0, 8);
    return all.filter((item) => item.keywords.includes(q));
  }, [query, onSelectProject, onSelectCertificate]);

  if (!isOpen) return null;

  const getIcon = (type) => {
    switch (type) {
      case 'Project':
        return <FolderGit2 className="w-4 h-4 text-teal-500" />;
      case 'Experience':
        return <Briefcase className="w-4 h-4 text-sky-500" />;
      case 'Achievement':
        return <Award className="w-4 h-4 text-amber-500" />;
      case 'Education':
        return <GraduationCap className="w-4 h-4 text-emerald-500" />;
      default:
        return <Code2 className="w-4 h-4 text-teal-500" />;
    }
  };

  const handleSelect = (item) => {
    onClose();
    if (item.action) {
      item.action();
    } else if (item.href) {
      const target = document.querySelector(item.href);
      target?.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center pt-20 px-4 bg-black/60 backdrop-blur-sm"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label="Search portfolio"
    >
      <div
        className="w-full max-w-xl rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0b1014] shadow-2xl overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center gap-3 px-4 py-3 border-b border-slate-200 dark:border-slate-800">
          <Search className="w-4 h-4 text-teal-500 shrink-0" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search projects, skills (YOLO, React, TF-IDF), IEEE, Infosys..."
            className="w-full bg-transparent text-sm text-slate-900 dark:text-slate-100 placeholder:text-slate-400 focus:outline-none"
          />
          <button
            type="button"
            onClick={onClose}
            aria-label="Close search"
            className="p-1 rounded-md text-slate-400 hover:text-slate-700 dark:hover:text-slate-200 cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="max-h-80 overflow-y-auto p-2 space-y-1">
          {items.length === 0 ? (
            <p className="py-8 text-center text-sm text-slate-500 dark:text-slate-400">
              No matching entries for "{query}". Try "IEEE", "ONDC", "Leaflet", or "Python".
            </p>
          ) : (
            items.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => handleSelect(item)}
                className="w-full flex items-center justify-between gap-3 px-3 py-2.5 rounded-xl text-left hover:bg-slate-100 dark:hover:bg-slate-800/70 transition-colors group cursor-pointer"
              >
                <div className="flex items-start gap-3 min-w-0">
                  <div className="mt-0.5 p-1.5 rounded-lg bg-slate-100 dark:bg-slate-800/80">
                    {getIcon(item.type)}
                  </div>
                  <div className="min-w-0">
                    <div className="flex items-center gap-2">
                      <span className="text-sm font-semibold text-slate-900 dark:text-slate-100 truncate">
                        {item.title}
                      </span>
                      <span className="text-[10px] font-mono px-1.5 py-0.5 rounded bg-slate-200/70 dark:bg-slate-800 text-slate-600 dark:text-slate-400">
                        {item.type}
                      </span>
                    </div>
                    <p className="text-xs text-slate-500 dark:text-slate-400 truncate">
                      {item.subtitle}
                    </p>
                  </div>
                </div>
                <ArrowRight className="w-4 h-4 text-slate-400 group-hover:text-teal-500 shrink-0 transition-colors" />
              </button>
            ))
          )}
        </div>

        <div className="px-4 py-2 border-t border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-[#080c10] flex items-center justify-between text-[11px] font-mono text-slate-500">
          <span>Quick jump across sections & credentials</span>
          <span>ESC to close</span>
        </div>
      </div>
    </div>
  );
}
