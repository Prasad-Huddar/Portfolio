import { useState, useEffect, useRef } from 'react';
import { Terminal, X } from 'lucide-react';
import {
  PROFILE,
  FEATURED_PROJECTS,
  EXPERIENCES,
  ACHIEVEMENTS,
  SKILL_GROUPS,
} from '../data/portfolioData';

const WELCOME_LINES = [
  'prasad-portfolio shell v2.0 — type "help" for available commands.',
];

export default function TerminalModal({ isOpen, onClose, onToggleTheme, onOpenResume }) {
  const [history, setHistory] = useState(WELCOME_LINES);
  const [input, setInput] = useState('');
  const inputRef = useRef(null);
  const bodyRef = useRef(null);

  useEffect(() => {
    if (isOpen) {
      setTimeout(() => inputRef.current?.focus(), 40);
    }
  }, [isOpen]);

  useEffect(() => {
    bodyRef.current?.scrollTo({ top: bodyRef.current.scrollHeight, behavior: 'smooth' });
  }, [history]);

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape' && isOpen) onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const runCommand = (raw) => {
    const cmd = raw.trim().toLowerCase();
    const out = [`$ ${raw}`];

    switch (cmd) {
      case 'help':
        out.push(
          'Commands: whoami | projects | experience | ieee | skills | contact | theme | resume | clear | exit'
        );
        break;
      case 'whoami':
        out.push(`${PROFILE.name} — ${PROFILE.role}`);
        out.push(`Location: ${PROFILE.location} | KLE Technological University (BVB)`);
        break;
      case 'projects':
        FEATURED_PROJECTS.forEach((p, idx) =>
          out.push(`[0${idx + 1}] ${p.shortTitle} — ${p.subtitle}`)
        );
        break;
      case 'experience':
        EXPERIENCES.forEach((e) => out.push(`• ${e.organization} (${e.period}): ${e.role}`));
        break;
      case 'ieee':
        out.push(`Paper: "${ACHIEVEMENTS.ieee.paperTitle}"`);
        out.push(`Venue: ${ACHIEVEMENTS.ieee.venue}`);
        out.push('Metrics: 88.56% Accuracy | 0.889 Precision | 0.880 Recall | 0.885 F1 (CPU-only)');
        break;
      case 'skills':
        SKILL_GROUPS.forEach((g) => out.push(`${g.category}: ${g.items.join(', ')}`));
        break;
      case 'contact':
        out.push(`Email: ${PROFILE.email}`);
        out.push(`Phone: ${PROFILE.phone}`);
        out.push(`GitHub: ${PROFILE.github}`);
        break;
      case 'theme':
        onToggleTheme();
        out.push('Toggled light/dark theme.');
        break;
      case 'resume':
        onClose();
        onOpenResume();
        return;
      case 'clear':
        setHistory(WELCOME_LINES);
        return;
      case 'exit':
        onClose();
        return;
      case '':
        return;
      default:
        out.push(`Command not found: "${cmd}". Type "help" for commands.`);
    }

    setHistory((prev) => [...prev, ...out]);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    runCommand(input);
    setInput('');
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label="Interactive portfolio terminal"
    >
      <div
        className="w-full max-w-2xl rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#080d11] shadow-2xl overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between px-4 py-3 border-b border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-[#0c1218]">
          <div className="flex items-center gap-2 text-xs font-mono text-slate-600 dark:text-slate-300">
            <Terminal className="w-3.5 h-3.5 text-teal-600 dark:text-teal-400" />
            <span>prasad@portfolio:~$</span>
          </div>
          <div className="flex items-center gap-1.5">
            {['whoami', 'ieee', 'projects', 'theme'].map((quick) => (
              <button
                key={quick}
                type="button"
                onClick={() => runCommand(quick)}
                className="hidden sm:inline-block px-2 py-0.5 rounded-md text-[11px] font-mono bg-slate-200/70 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:text-teal-600 dark:hover:text-teal-300 cursor-pointer"
              >
                {quick}
              </button>
            ))}
            <button
              type="button"
              onClick={onClose}
              aria-label="Close terminal"
              className="ml-1 p-1 rounded-md text-slate-500 hover:text-slate-800 dark:hover:text-white cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        <div
          ref={bodyRef}
          className="h-72 overflow-y-auto p-4 font-mono text-xs leading-relaxed space-y-1.5 text-slate-700 dark:text-slate-300"
        >
          {history.map((line, idx) => (
            <p
              key={idx}
              className={
                line.startsWith('$ ')
                  ? 'text-teal-700 dark:text-teal-300 font-semibold'
                  : 'text-slate-600 dark:text-slate-300'
              }
            >
              {line}
            </p>
          ))}
        </div>

        <form
          onSubmit={handleSubmit}
          className="flex items-center gap-2 px-4 py-3 border-t border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-[#0c1218]"
        >
          <span className="font-mono text-xs text-teal-600 dark:text-teal-400">&gt;</span>
          <input
            ref={inputRef}
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Type help, whoami, ieee, projects, skills, resume..."
            className="w-full bg-transparent font-mono text-xs text-slate-900 dark:text-slate-100 placeholder:text-slate-400 focus:outline-none"
          />
        </form>
      </div>
    </div>
  );
}
