import { useState, useEffect } from 'react';
import {
  ExternalLink,
  Maximize2,
  X,
  Layers,
  CheckCircle2,
  ArrowRight,
  FileCheck2,
  Github,
  Play,
  Pause,
} from 'lucide-react';
import { FEATURED_PROJECTS, CERTIFICATES } from '../data/portfolioData';
import Reveal from './Reveal';

const ACCENT_STYLES = {
  rose: {
    border: 'hover:border-rose-500/60 dark:hover:border-rose-400/60 hover:shadow-rose-500/10',
    tag: 'text-rose-600 dark:text-rose-400',
    stat: 'text-rose-600 dark:text-rose-400',
    pill: 'bg-rose-500/10 text-rose-700 dark:text-rose-300 border-rose-500/20',
    topBar: 'from-rose-500/70 via-rose-400/30 to-transparent',
    liveBtn: 'bg-rose-600 dark:bg-rose-500 text-white',
  },
  amber: {
    border: 'hover:border-amber-500/60 dark:hover:border-amber-400/60 hover:shadow-amber-500/10',
    tag: 'text-amber-600 dark:text-amber-400',
    stat: 'text-amber-600 dark:text-amber-400',
    pill: 'bg-amber-500/10 text-amber-700 dark:text-amber-300 border-amber-500/20',
    topBar: 'from-amber-500/70 via-amber-400/30 to-transparent',
    liveBtn: 'bg-amber-600 dark:bg-amber-400 text-white dark:text-slate-950',
  },
  teal: {
    border: 'hover:border-teal-500/60 dark:hover:border-teal-400/60 hover:shadow-teal-500/10',
    tag: 'text-teal-600 dark:text-teal-400',
    stat: 'text-teal-600 dark:text-teal-400',
    pill: 'bg-teal-500/10 text-teal-700 dark:text-teal-300 border-teal-500/20',
    topBar: 'from-teal-500/70 via-teal-400/30 to-transparent',
    liveBtn: 'bg-teal-600 dark:bg-teal-400 text-white dark:text-slate-950',
  },
  sky: {
    border: 'hover:border-sky-500/60 dark:hover:border-sky-400/60 hover:shadow-sky-500/10',
    tag: 'text-sky-600 dark:text-sky-400',
    stat: 'text-sky-600 dark:text-sky-400',
    pill: 'bg-sky-500/10 text-sky-700 dark:text-sky-300 border-sky-500/20',
    topBar: 'from-sky-500/70 via-sky-400/30 to-transparent',
    liveBtn: 'bg-sky-600 dark:bg-sky-400 text-white dark:text-slate-950',
  },
  violet: {
    border: 'hover:border-violet-500/60 dark:hover:border-violet-400/60 hover:shadow-violet-500/10',
    tag: 'text-violet-600 dark:text-violet-400',
    stat: 'text-violet-600 dark:text-violet-400',
    pill: 'bg-violet-500/10 text-violet-700 dark:text-violet-300 border-violet-500/20',
    topBar: 'from-violet-500/70 via-violet-400/30 to-transparent',
    liveBtn: 'bg-violet-600 dark:bg-violet-400 text-white dark:text-slate-950',
  },
  emerald: {
    border: 'hover:border-emerald-500/60 dark:hover:border-emerald-400/60 hover:shadow-emerald-500/10',
    tag: 'text-emerald-600 dark:text-emerald-400',
    stat: 'text-emerald-600 dark:text-emerald-400',
    pill: 'bg-emerald-500/10 text-emerald-700 dark:text-emerald-300 border-emerald-500/20',
    topBar: 'from-emerald-500/70 via-emerald-400/30 to-transparent',
    liveBtn: 'bg-emerald-600 dark:bg-emerald-400 text-white dark:text-slate-950',
  },
  indigo: {
    border: 'hover:border-indigo-500/60 dark:hover:border-indigo-400/60 hover:shadow-indigo-500/10',
    tag: 'text-indigo-600 dark:text-indigo-400',
    stat: 'text-indigo-600 dark:text-indigo-400',
    pill: 'bg-indigo-500/10 text-indigo-700 dark:text-indigo-300 border-indigo-500/20',
    topBar: 'from-indigo-500/70 via-indigo-400/30 to-transparent',
    liveBtn: 'bg-indigo-600 dark:bg-indigo-400 text-white dark:text-slate-950',
  },
  cyan: {
    border: 'hover:border-cyan-500/60 dark:hover:border-cyan-400/60 hover:shadow-cyan-500/10',
    tag: 'text-cyan-600 dark:text-cyan-400',
    stat: 'text-cyan-600 dark:text-cyan-400',
    pill: 'bg-cyan-500/10 text-cyan-700 dark:text-cyan-300 border-cyan-500/20',
    topBar: 'from-cyan-500/70 via-cyan-400/30 to-transparent',
    liveBtn: 'bg-cyan-600 dark:bg-cyan-400 text-white dark:text-slate-950',
  },
};

function SentimentEditorialCard({ project, onInspect, onInspectCert }) {
  const [polarity, setPolarity] = useState('positive');
  const isPos = polarity === 'positive';
  const accent = ACCENT_STYLES[project.accent] || ACCENT_STYLES.rose;

  return (
    <article
      className={`rounded-3xl border border-slate-200 dark:border-slate-800 ${accent.border} overflow-hidden shadow-lg shadow-slate-900/5 dark:shadow-black/40 hover:shadow-xl grid lg:grid-cols-12 bg-white dark:bg-[#0b1014] transition-all duration-300`}
    >
      {/* Left Minimal Editorial Sentiment Centerpiece */}
      <div className="lg:col-span-5 relative p-6 sm:p-8 flex flex-col justify-between min-h-[340px] bg-gradient-to-br from-slate-50 via-white to-teal-50/40 dark:from-[#060c10] dark:via-[#081015] dark:to-[#07181c] border-b lg:border-b-0 lg:border-r border-slate-200 dark:border-slate-800/90 overflow-hidden">
        {/* Subtle ambient glow */}
        <div
          aria-hidden="true"
          className={`pointer-events-none absolute -bottom-16 -right-16 w-56 h-56 rounded-full blur-3xl transition-colors duration-500 ${
            isPos ? 'bg-teal-400/15 dark:bg-teal-400/15' : 'bg-rose-400/15 dark:bg-rose-400/15'
          }`}
        />

        {/* Top row: minimal IEEE stamp */}
        <div className="relative z-10 flex items-center justify-between gap-2">
          <div className="inline-flex items-center gap-1 rounded-full border border-slate-200 dark:border-slate-800 bg-white/80 dark:bg-slate-900/70 p-0.5">
            <button
              type="button"
              onClick={() => setPolarity('positive')}
              className={`px-2.5 py-0.5 rounded-full text-[10px] font-mono transition-colors cursor-pointer ${
                isPos
                  ? 'bg-teal-500 text-slate-950 font-semibold'
                  : 'text-slate-500 dark:text-slate-400 hover:text-slate-800 dark:hover:text-slate-200'
              }`}
            >
              POS · 0.94
            </button>
            <button
              type="button"
              onClick={() => setPolarity('negative')}
              className={`px-2.5 py-0.5 rounded-full text-[10px] font-mono transition-colors cursor-pointer ${
                !isPos
                  ? 'bg-rose-500 text-white font-semibold'
                  : 'text-slate-500 dark:text-slate-400 hover:text-slate-800 dark:hover:text-slate-200'
              }`}
            >
              NEG · 0.11
            </button>
          </div>

          <a
            href={project.paperUrl}
            target="_blank"
            rel="noreferrer"
            title="Read published paper on IEEE Xplore"
            className="rotate-3 border border-teal-600/40 dark:border-teal-400/40 rounded-lg px-2.5 py-1 text-right bg-white/70 dark:bg-slate-900/60 backdrop-blur-sm hover:border-teal-500 transition-colors"
          >
            <p className="font-mono text-[9px] uppercase tracking-widest text-teal-700 dark:text-teal-300">
              Published
            </p>
            <p className="font-mono text-[10px] font-bold text-slate-900 dark:text-white">
              IEEE 2026 ↗
            </p>
          </a>
        </div>

        {/* Centerpiece: Oversized Editorial Sentiment + Sigmoid Curve */}
        <div className="relative z-10 my-auto py-6 space-y-5 text-center">
          <div className="space-y-1">
            <p className="font-mono text-[10px] uppercase tracking-[0.25em] text-slate-400 dark:text-slate-500">
              Binary Classification
            </p>
            <h4 className="font-serif text-5xl sm:text-6xl font-medium tracking-tight text-slate-900 dark:text-white">
              Sentiment
            </h4>
            <p className="font-mono text-xs text-slate-500 dark:text-slate-400">
              {isPos ? 'σ(z) ≥ 0.5 → Positive Review' : 'σ(z) < 0.5 → Negative Review'}
            </p>
          </div>

          {/* Minimal Sigmoid Curve Visual */}
          <div className="mx-auto max-w-[260px] space-y-1.5">
            <svg viewBox="0 0 240 64" className="w-full h-14 overflow-visible" aria-hidden="true">
              {/* Threshold baseline */}
              <line
                x1="10"
                y1="32"
                x2="230"
                y2="32"
                stroke="currentColor"
                strokeDasharray="3 3"
                className="text-slate-300 dark:text-slate-700"
              />
              {/* Sigmoid curve */}
              <path
                d="M 10 56 C 85 56, 95 32, 120 32 C 145 32, 155 8, 230 8"
                fill="none"
                strokeWidth="2.5"
                strokeLinecap="round"
                className={`transition-colors duration-500 ${
                  isPos ? 'stroke-teal-500' : 'stroke-rose-500'
                }`}
              />
              {/* Threshold dot */}
              <circle
                cx="120"
                cy="32"
                r="3"
                className="fill-slate-400 dark:fill-slate-500"
              />
              {/* Active prediction dot */}
              <circle
                cx={isPos ? 198 : 42}
                cy={isPos ? 10 : 54}
                r="6"
                className={`transition-all duration-500 ${
                  isPos
                    ? 'fill-teal-400/30 stroke-teal-400'
                    : 'fill-rose-400/30 stroke-rose-400'
                }`}
                strokeWidth="2"
              />
              <circle
                cx={isPos ? 198 : 42}
                cy={isPos ? 10 : 54}
                r="2.5"
                className={`transition-all duration-500 ${
                  isPos ? 'fill-teal-500' : 'fill-rose-500'
                }`}
              />
            </svg>
            <div className="flex justify-between font-mono text-[10px] text-slate-400 dark:text-slate-500 px-1">
              <span>0.0 Negative</span>
              <span>θ = 0.5</span>
              <span>1.0 Positive</span>
            </div>
          </div>

          {/* Concise Margin Callout */}
          <p className="mx-auto max-w-xs rounded-xl border border-slate-200/80 dark:border-slate-800/80 bg-white/75 dark:bg-slate-900/60 px-3.5 py-2.5 text-[11px] leading-relaxed text-slate-600 dark:text-slate-300">
            30,000 sublinear TF-IDF (1,2)-grams classified via a 3-layer GELU perceptron with
            CPU-only inference.
          </p>
        </div>

        {/* Bottom Certificate Action */}
        <div className="relative z-10 flex items-center justify-between pt-2">
          <button
            type="button"
            onClick={() => onInspectCert(CERTIFICATES[0])}
            className="inline-flex items-center gap-1.5 text-xs font-mono font-medium text-teal-700 dark:text-teal-300 hover:underline transition-colors cursor-pointer"
          >
            <FileCheck2 className="w-3.5 h-3.5" />
            <span>View IEEE Certificate</span>
          </button>
          <span className="font-mono text-[10px] text-slate-400">CPU-Only</span>
        </div>
      </div>

      {/* Right Editorial Spec Sheet */}
      <div className="lg:col-span-7 p-6 sm:p-8 space-y-5 bg-white dark:bg-[#0d1318]">
        <div className="space-y-1.5">
          <p className={`text-xs font-mono ${accent.tag}`}>
            {project.subtitle}
          </p>
          <h3 className="font-serif text-2xl sm:text-3xl font-medium text-slate-900 dark:text-white leading-snug">
            {project.title}
          </h3>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            Prasad Vishwanath Huddar · IEEE International Conference INSECT 2026 (IEEE Xplore)
          </p>
        </div>

        {/* Big Serif Metrics */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 py-3 border-y border-slate-200 dark:border-slate-800">
          {project.metrics.map((m, idx) => (
            <div key={m.label}>
              <p className="text-[11px] text-slate-500 dark:text-slate-400 font-mono">{m.label}</p>
              <p
                className={`font-serif text-2xl mt-0.5 whitespace-nowrap ${
                  idx === 0 ? accent.stat : 'text-slate-900 dark:text-white'
                }`}
              >
                {m.value}
              </p>
            </div>
          ))}
        </div>

        {/* 5-Stage Mini Pipeline Strip */}
        <div className="grid grid-cols-2 sm:grid-cols-5 gap-2">
          {project.pipelineSteps.map((step) => (
            <div
              key={step.title}
              className="rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-[#080c10] p-2.5"
            >
              <p className="text-[11px] font-semibold text-slate-800 dark:text-slate-200 leading-tight">
                {step.title}
              </p>
              <p className="text-[10px] font-mono text-slate-500 dark:text-slate-400 mt-1 leading-tight">
                {step.sub}
              </p>
            </div>
          ))}
        </div>

        <ul className="space-y-1.5">
          {project.highlights.map((h) => (
            <li
              key={h}
              className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed flex gap-2"
            >
              <span className="text-teal-500 font-bold">·</span>
              <span>{h}</span>
            </li>
          ))}
        </ul>

        <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
          <div className="flex flex-wrap gap-1.5">
            {project.stack.map((tech) => (
              <span
                key={tech}
                className="px-2.5 py-0.5 rounded-full text-[11px] font-mono bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300"
              >
                {tech}
              </span>
            ))}
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => onInspect(project)}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-slate-900 dark:bg-white text-white dark:text-slate-950 text-xs font-semibold hover:opacity-90 transition-opacity cursor-pointer"
            >
              <span>Inspect Architecture</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
            {project.paperUrl && (
              <a
                href={project.paperUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:border-teal-500/50 hover:text-teal-700 dark:hover:text-teal-300 text-xs font-medium transition-colors"
              >
                <span>IEEE Xplore</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            )}
          </div>
        </div>
      </div>
    </article>
  );
}

function CircuitConnector({ split = false }) {
  return (
    <div aria-hidden="true" className="relative flex flex-col items-center py-1 select-none">
      {/* Vertical animated signal line */}
      <div className="relative h-7 w-px bg-slate-200 dark:bg-slate-800 overflow-hidden">
        <span className="absolute top-0 -left-[2px] h-2.5 w-[5px] rounded-full bg-teal-400 shadow-[0_0_8px_rgba(45,212,191,0.9)] animate-travel-down" />
      </div>
      {/* Center junction dot */}
      <span className="h-2.5 w-2.5 rounded-full border border-teal-500/80 bg-teal-400/30 shadow-[0_0_8px_rgba(20,184,166,0.5)]" />
      {split && (
        <div className="hidden md:flex items-start justify-center w-3/4 mt-0.5 relative">
          <div className="w-full h-4 border-t border-x border-slate-200 dark:border-slate-800 rounded-t-xl relative overflow-hidden">
            <span className="absolute -top-[2px] left-0 h-[5px] w-3 rounded-full bg-teal-400/90 shadow-[0_0_8px_rgba(45,212,191,0.85)] animate-travel-right" />
          </div>
        </div>
      )}
    </div>
  );
}

function OndcSplitCard({ project, onInspect }) {
  const [activeMode, setActiveMode] = useState(0);
  const [autoPlay, setAutoPlay] = useState(true);
  const [viewMode, setViewMode] = useState('diagram');
  const mode = project.interactiveModes[activeMode];
  const accent = ACCENT_STYLES[project.accent] || ACCENT_STYLES.amber;

  useEffect(() => {
    if (!autoPlay || viewMode !== 'live') return;
    const id = setInterval(() => {
      setActiveMode((prev) => (prev + 1) % project.interactiveModes.length);
    }, 2400);
    return () => clearInterval(id);
  }, [autoPlay, viewMode, project.interactiveModes.length]);

  return (
    <article
      className={`group relative h-full w-full min-w-0 rounded-2xl border border-slate-200 dark:border-slate-800 ${accent.border} overflow-hidden shadow-md shadow-slate-900/5 dark:shadow-black/40 hover:shadow-xl flex flex-col justify-between bg-white dark:bg-[#0a0f13] transition-all duration-300`}
    >
      <span aria-hidden="true" className={`absolute top-0 inset-x-0 h-[3px] bg-gradient-to-r ${accent.topBar}`} />

      {/* Top Narrative + Stage Selector */}
      <div className="p-5 min-w-0 flex flex-col gap-3.5 border-b border-slate-200 dark:border-slate-800">
        <div className="flex items-center justify-between gap-2">
          <span className={`text-[11px] font-mono ${accent.tag}`}>{project.subtitle}</span>
          <span className={`px-2 py-0.5 rounded-full text-[10px] font-mono border ${accent.pill}`}>
            {project.badge}
          </span>
        </div>

        <h3 className="font-serif text-xl sm:text-2xl font-medium text-slate-900 dark:text-white leading-snug">
          {project.title}
        </h3>

        <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
          {project.summary}
        </p>

        <div className="flex flex-wrap gap-1.5">
          {project.stack.slice(0, 6).map((tech) => (
            <span
              key={tech}
              className="px-2 py-0.5 rounded-full text-[10px] font-mono bg-slate-100 dark:bg-slate-800/80 text-slate-700 dark:text-slate-300"
            >
              {tech}
            </span>
          ))}
        </div>

        {/* Interactive Stage Selector */}
        <div className="space-y-2 pt-2 border-t border-slate-100 dark:border-slate-800">
          <div className="flex flex-wrap items-center gap-1.5">
            {project.interactiveModes.map((m, idx) => (
              <button
                key={m.id}
                type="button"
                onClick={() => {
                  setAutoPlay(false);
                  setActiveMode(idx);
                  setViewMode('live');
                }}
                className={`px-2.5 py-0.5 rounded-full text-[11px] font-medium transition-all cursor-pointer ${
                  idx === activeMode
                    ? 'bg-teal-500 text-slate-950 font-semibold shadow-sm shadow-teal-500/20'
                    : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:border-teal-500/40'
                }`}
              >
                {m.label}
              </button>
            ))}
          </div>
          <p className="text-[11px] text-slate-600 dark:text-slate-400 leading-snug min-h-[2rem]">
            {mode.desc}
          </p>
        </div>
      </div>

      {/* Bottom Diagram / Live Flow Preview + Actions */}
      <div className="p-5 min-w-0 bg-slate-50/70 dark:bg-[#060a0d] flex-1 flex flex-col justify-between gap-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-wider text-slate-500 dark:text-slate-400">
            <span
              className={`h-2 w-2 rounded-full ${
                viewMode === 'live' && autoPlay ? 'bg-teal-400 animate-pulse' : 'bg-teal-500'
              }`}
            />
            {viewMode === 'diagram' ? 'System Architecture' : 'Live Architecture Flow'}
          </span>

          <div className="flex items-center gap-1.5">
            {viewMode === 'live' && (
              <button
                type="button"
                onClick={() => setAutoPlay((p) => !p)}
                className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 text-[10px] font-mono text-slate-600 dark:text-slate-300 hover:border-teal-500/40 cursor-pointer"
              >
                {autoPlay ? (
                  <Pause className="w-2.5 h-2.5 text-teal-500" />
                ) : (
                  <Play className="w-2.5 h-2.5 text-teal-500" />
                )}
                <span>{autoPlay ? 'Pause' : 'Play'}</span>
              </button>
            )}

            <div className="inline-flex rounded-full border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-0.5">
              <button
                type="button"
                onClick={() => setViewMode('diagram')}
                className={`px-2 py-0.5 rounded-full text-[10px] font-mono transition-colors cursor-pointer ${
                  viewMode === 'diagram'
                    ? 'bg-teal-500 text-slate-950 font-semibold'
                    : 'text-slate-500 dark:text-slate-400'
                }`}
              >
                Diagram
              </button>
              <button
                type="button"
                onClick={() => setViewMode('live')}
                className={`px-2 py-0.5 rounded-full text-[10px] font-mono transition-colors cursor-pointer ${
                  viewMode === 'live'
                    ? 'bg-teal-500 text-slate-950 font-semibold'
                    : 'text-slate-500 dark:text-slate-400'
                }`}
              >
                Live Flow
              </button>
            </div>
          </div>
        </div>

        {viewMode === 'diagram' && project.diagram ? (
          <button
            type="button"
            onClick={() => onInspect(project)}
            className="group/img relative rounded-xl border border-slate-200 dark:border-slate-800 overflow-hidden bg-[#0f172a] cursor-pointer text-left"
          >
            <img
              src={project.diagram}
              alt={project.diagramCaption || project.title}
              className="w-full h-52 object-contain group-hover/img:scale-[1.015] transition-transform duration-300"
            />
            <span className="absolute bottom-2.5 right-2.5 inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-black/75 text-white text-[10px] font-mono backdrop-blur-sm">
              <Maximize2 className="w-3 h-3 text-teal-300" />
              Expand
            </span>
          </button>
        ) : (
          <div className="flex flex-col items-stretch">
            {project.pipelineSteps.map((step, idx) => {
              const isHighlighted = idx === mode.activeStage;
              const isLast = idx === project.pipelineSteps.length - 1;
              return (
                <div key={step.title} className="flex flex-col items-stretch">
                  <button
                    type="button"
                    onClick={() => {
                      setAutoPlay(false);
                      setActiveMode(idx);
                    }}
                    className={`w-full min-w-0 overflow-hidden text-left rounded-xl border px-3 py-2 transition-all duration-300 flex items-center justify-between gap-2 cursor-pointer ${
                      isHighlighted
                        ? 'border-teal-500 bg-teal-500/10 dark:bg-teal-500/15 shadow-sm sm:scale-[1.01]'
                        : 'border-slate-200 dark:border-slate-800/90 bg-white/85 dark:bg-[#0b1014]/85 opacity-75 hover:opacity-100'
                    }`}
                  >
                    <div className="flex items-center gap-2.5 min-w-0 flex-1 overflow-hidden">
                      <span
                        className={`h-5 w-5 rounded-full font-mono text-[10px] flex items-center justify-center shrink-0 transition-colors ${
                          isHighlighted
                            ? 'bg-teal-500 text-slate-950 font-bold'
                            : 'bg-slate-200 dark:bg-slate-800 text-slate-600 dark:text-slate-400'
                        }`}
                      >
                        0{idx + 1}
                      </span>
                      <div className="min-w-0 flex-1 overflow-hidden">
                        <p className="text-xs font-semibold text-slate-900 dark:text-white truncate">
                          {step.title}
                        </p>
                        <p className="text-[10px] font-mono text-slate-500 dark:text-slate-400 truncate">
                          {step.sub}
                        </p>
                      </div>
                    </div>
                    {isHighlighted && (
                      <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[9px] font-mono bg-teal-500/20 text-teal-700 dark:text-teal-300 border border-teal-500/30 shrink-0">
                        <span className="h-1.5 w-1.5 rounded-full bg-teal-400 animate-ping" />
                        ACTIVE
                      </span>
                    )}
                  </button>

                  {!isLast && (
                    <div className="flex justify-center" aria-hidden="true">
                      <svg width="14" height="12" viewBox="0 0 14 12" className="overflow-visible">
                        <line
                          x1="7"
                          y1="0"
                          x2="7"
                          y2="12"
                          stroke="currentColor"
                          strokeWidth="1.5"
                          className={`animate-dash-flow ${
                            isHighlighted ? 'text-teal-500' : 'text-slate-300 dark:text-slate-700'
                          }`}
                        />
                      </svg>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        )}

        <div className="flex flex-wrap items-center gap-2 pt-1">
          <button
            type="button"
            onClick={() => onInspect(project)}
            className="inline-flex items-center gap-1 px-3 py-1.5 rounded-full bg-slate-900 dark:bg-white text-white dark:text-slate-950 text-[11px] font-semibold hover:opacity-90 transition-opacity cursor-pointer"
          >
            <span>Specs</span>
            <ArrowRight className="w-3 h-3" />
          </button>
          {project.liveUrl && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1 px-3 py-1.5 rounded-full border border-teal-500/40 text-teal-700 dark:text-teal-300 hover:bg-teal-500/10 text-[11px] font-semibold transition-colors"
            >
              <span>Live App</span>
              <ExternalLink className="w-3 h-3" />
            </a>
          )}
          {project.githubUrl && (
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1 px-3 py-1.5 rounded-full border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:border-teal-500/50 text-[11px] font-medium transition-colors"
            >
              <Github className="w-3 h-3" />
              <span>GitHub</span>
            </a>
          )}
        </div>
      </div>
    </article>
  );
}

const ROADVISION_LIVE_STAGES = [
  {
    name: 'Road Image / Dashcam Input',
    sub: 'JPG / PNG / MP4 / AVI · Multi-frame extraction',
    tag: 'ACQUISITION',
  },
  {
    name: 'Multi-Scale + CLAHE Preprocessing',
    sub: '640 / 896 / 1024px + 2×2 overlapping quadrant tiles',
    tag: 'PREPROCESS',
  },
  {
    name: 'YOLO11m Inference Engine',
    sub: '80.32% mAP@50 · 83.01% Precision · 28.7 ms latency',
    tag: 'DETECTION',
  },
  {
    name: 'ByteTrack + IoU/IoM Deduplication',
    sub: 'Persistent TRK-xxxx IDs · IoU ≥ 0.45 / IoM ≥ 0.65',
    tag: 'TRACKING',
  },
  {
    name: 'Severity, PCI & Thermal Risk Map',
    sub: '0–100 Risk & PCI Verdict (Good / Moderate / Bad)',
    tag: 'DECISION',
  },
];

function RoadvisionSplitCard({ project, onInspect }) {
  const [viewMode, setViewMode] = useState('diagram');
  const [stageIdx, setStageIdx] = useState(0);

  useEffect(() => {
    if (viewMode !== 'live') return;
    const id = setInterval(() => {
      setStageIdx((prev) => (prev + 1) % ROADVISION_LIVE_STAGES.length);
    }, 2200);
    return () => clearInterval(id);
  }, [viewMode]);

  return (
    <article className="group relative h-full w-full min-w-0 rounded-2xl border border-slate-200 dark:border-slate-800 hover:border-teal-500/60 dark:hover:border-teal-400/50 overflow-hidden shadow-md shadow-slate-900/5 dark:shadow-black/40 hover:shadow-xl hover:shadow-teal-500/5 flex flex-col justify-between bg-white dark:bg-[#0a0f13] transition-all duration-300">
      <span aria-hidden="true" className="absolute top-0 inset-x-0 h-[3px] bg-gradient-to-r from-emerald-500 to-teal-400" />

      {/* Top Narrative + Benchmark Metrics */}
      <div className="p-5 min-w-0 flex flex-col gap-3.5 border-b border-slate-200 dark:border-slate-800">
        <div className="flex items-center justify-between gap-2">
          <span className="text-[11px] font-mono text-teal-600 dark:text-teal-400">
            {project.subtitle}
          </span>
          <span className="px-2 py-0.5 rounded-full text-[10px] font-mono bg-emerald-500/10 text-emerald-700 dark:text-emerald-300 border border-emerald-500/20">
            {project.badge}
          </span>
        </div>

        <h3 className="font-serif text-xl sm:text-2xl font-medium text-slate-900 dark:text-white leading-snug">
          {project.title}
        </h3>

        <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
          {project.summary}
        </p>

        <div className="grid grid-cols-3 gap-2">
          {project.metrics.map((m) => (
            <div
              key={m.label}
              className="rounded-xl border border-slate-200/80 dark:border-slate-800 bg-slate-50/70 dark:bg-[#070b0e] px-2.5 py-1.5"
            >
              <p className="text-[9px] font-mono text-slate-500 truncate">{m.label}</p>
              <p className="font-serif text-base font-medium text-slate-900 dark:text-white mt-0.5 truncate">
                {m.value}
              </p>
            </div>
          ))}
        </div>

        <div className="flex flex-wrap gap-1.5">
          {project.stack.slice(0, 6).map((tech) => (
            <span
              key={tech}
              className="px-2 py-0.5 rounded-full text-[10px] font-mono bg-slate-100 dark:bg-slate-800/80 text-slate-700 dark:text-slate-300"
            >
              {tech}
            </span>
          ))}
        </div>
      </div>

      {/* Bottom Live Pipeline / Architecture Diagram Toggle + Actions */}
      <div className="p-5 min-w-0 bg-slate-50/70 dark:bg-[#060a0d] flex-1 flex flex-col justify-between gap-3">
        <div className="flex items-center justify-between gap-2">
          <span className="inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-wider text-slate-500 dark:text-slate-400">
            <span className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse" />
            {viewMode === 'live' ? 'Live Vision Pipeline' : '6-Layer Architecture'}
          </span>
          <div className="inline-flex rounded-full border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-0.5">
            <button
              type="button"
              onClick={() => setViewMode('live')}
              className={`px-2 py-0.5 rounded-full text-[10px] font-mono transition-colors cursor-pointer ${
                viewMode === 'live'
                  ? 'bg-teal-500 text-slate-950 font-semibold'
                  : 'text-slate-500 dark:text-slate-400'
              }`}
            >
              Live Flow
            </button>
            <button
              type="button"
              onClick={() => setViewMode('diagram')}
              className={`px-2 py-0.5 rounded-full text-[10px] font-mono transition-colors cursor-pointer ${
                viewMode === 'diagram'
                  ? 'bg-teal-500 text-slate-950 font-semibold'
                  : 'text-slate-500 dark:text-slate-400'
              }`}
            >
              Diagram
            </button>
          </div>
        </div>

        {viewMode === 'live' ? (
          <div className="flex flex-col">
            {ROADVISION_LIVE_STAGES.map((stage, idx) => {
              const active = idx === stageIdx;
              const isLast = idx === ROADVISION_LIVE_STAGES.length - 1;
              return (
                <div key={stage.name} className="flex flex-col">
                  <button
                    type="button"
                    onClick={() => setStageIdx(idx)}
                    className={`w-full min-w-0 overflow-hidden text-left rounded-xl border px-3 py-1.5 transition-all duration-300 flex items-center justify-between gap-2 cursor-pointer ${
                      active
                        ? 'border-teal-500 bg-teal-500/10 dark:bg-teal-500/15 shadow-sm sm:scale-[1.01]'
                        : 'border-slate-200 dark:border-slate-800/90 bg-white/85 dark:bg-[#0b1014]/85 opacity-75 hover:opacity-100'
                    }`}
                  >
                    <div className="min-w-0 flex-1 overflow-hidden">
                      <p className="text-xs font-semibold text-slate-900 dark:text-white truncate">
                        {stage.name}
                      </p>
                      <p className="text-[10px] font-mono text-slate-500 dark:text-slate-400 truncate">
                        {stage.sub}
                      </p>
                    </div>
                    <span
                      className={`px-2 py-0.5 rounded-full text-[9px] font-mono shrink-0 ${
                        active
                          ? 'bg-teal-500/20 text-teal-700 dark:text-teal-300 border border-teal-500/30 font-semibold'
                          : 'bg-slate-100 dark:bg-slate-800 text-slate-500'
                      }`}
                    >
                      {stage.tag}
                    </span>
                  </button>
                  {!isLast && (
                    <div className="flex justify-center" aria-hidden="true">
                      <svg width="14" height="10" viewBox="0 0 14 10">
                        <line
                          x1="7"
                          y1="0"
                          x2="7"
                          y2="10"
                          stroke="currentColor"
                          strokeWidth="1.5"
                          className={`animate-dash-flow ${
                            active ? 'text-teal-500' : 'text-slate-300 dark:text-slate-700'
                          }`}
                        />
                      </svg>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        ) : (
          <button
            type="button"
            onClick={() => onInspect(project)}
            className="group/img relative rounded-xl border border-slate-200 dark:border-slate-800 overflow-hidden bg-white dark:bg-[#05080a] cursor-pointer text-left"
          >
            <img
              src={project.diagram}
              alt={project.diagramCaption || project.title}
              className="w-full h-52 object-cover group-hover/img:scale-[1.015] transition-transform duration-300"
            />
            <span className="absolute bottom-2.5 right-2.5 inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-black/75 text-white text-[10px] font-mono backdrop-blur-sm">
              <Maximize2 className="w-3 h-3 text-teal-300" />
              Expand
            </span>
          </button>
        )}

        <div className="flex flex-wrap items-center gap-2 pt-1">
          {project.liveUrl && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1 px-3 py-1.5 rounded-full bg-slate-900 dark:bg-teal-400 text-white dark:text-slate-950 text-[11px] font-semibold hover:opacity-90 transition-opacity"
            >
              <span>Live App</span>
              <ExternalLink className="w-3 h-3" />
            </a>
          )}
          {project.githubUrl && (
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1 px-3 py-1.5 rounded-full border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:border-teal-500/50 text-[11px] font-medium transition-colors"
            >
              <Github className="w-3 h-3" />
              <span>GitHub</span>
            </a>
          )}
          <button
            type="button"
            onClick={() => onInspect(project)}
            className="inline-flex items-center gap-1 px-3 py-1.5 rounded-full border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:border-teal-500/50 text-[11px] font-medium transition-colors cursor-pointer"
          >
            <Maximize2 className="w-3 h-3" />
            <span>Specs</span>
          </button>
        </div>
      </div>
    </article>
  );
}

function FiveGCarHandoffSim() {
  const [posMeters, setPosMeters] = useState(110);
  const [playing, setPlaying] = useState(true);

  useEffect(() => {
    if (!playing) return;
    let rafId;
    let lastTs = 0;
    const tick = (ts) => {
      if (!lastTs) lastTs = ts;
      const dt = (ts - lastTs) / 1000;
      lastTs = ts;
      setPosMeters((prev) => {
        const next = prev + dt * 85;
        return next > 1000 ? 0 : next;
      });
      rafId = requestAnimationFrame(tick);
    };
    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [playing]);

  const computeRss = (distM) => {
    const d = Math.max(distM, 25);
    const pl = 32.4 + 20 * Math.log10(3.5) + 30 * Math.log10(d);
    return 30 + 15 - pl;
  };

  const clamped = Math.max(0, Math.min(1000, posMeters));
  const svgX = 70 + (clamped / 1000) * 660;
  const d1 = Math.hypot(clamped, 25);
  const d2 = Math.hypot(1000 - clamped, 25);
  const rss1 = computeRss(d1);
  const rss2 = computeRss(d2);
  const handedOver = clamped >= 530;
  const tttZone = clamped >= 510 && clamped < 530;
  const rrcWindow = clamped >= 530 && clamped <= 548;

  const servColor = handedOver ? '#f59e0b' : '#14b8a6';
  const neighColor = handedOver ? '#14b8a6' : '#f59e0b';
  const servX = handedOver ? 730 : 70;
  const neighX = handedOver ? 70 : 730;

  const servRss = Math.max(rss1, rss2);
  const intfRss = Math.min(rss1, rss2);
  const noiseMw = Math.pow(10, -8.7);
  const sinrLinear = Math.pow(10, servRss / 10) / (Math.pow(10, intfRss / 10) + noiseMw);
  const sinrDb = 10 * Math.log10(Math.max(sinrLinear, 1.05));
  const throughputMbps = 100 * Math.log2(1 + sinrLinear) * (rrcWindow ? 0.8 : 1);

  let stateText = 'Connected · Monitoring A3';
  let stateClass = 'text-slate-800 dark:text-slate-100';
  if (rrcWindow) {
    stateText = 'A3 Handover Executing (20 ms)';
    stateClass = 'text-emerald-600 dark:text-emerald-400';
  } else if (tttZone) {
    stateText = 'A3 Hysteresis Met · TTT (2 s)';
    stateClass = 'text-amber-600 dark:text-amber-400';
  } else if (handedOver) {
    stateText = 'Handover Complete (100%)';
    stateClass = 'text-emerald-600 dark:text-emerald-400';
  }

  return (
    <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/90 dark:bg-[#060a0e] overflow-hidden">
      <div className="flex flex-wrap items-center justify-between gap-2 px-4 py-2.5 border-b border-slate-200 dark:border-slate-800 bg-white/80 dark:bg-[#090e13]">
        <div className="flex items-center gap-2">
          <span className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse" />
          <span className="text-[11px] font-mono uppercase tracking-wider font-semibold text-teal-700 dark:text-teal-300">
            Live 5G A3-Event Car Handoff Simulation
          </span>
        </div>
        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={() => setPlaying((p) => !p)}
            className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-[11px] font-mono text-slate-700 dark:text-slate-200 hover:border-teal-500/50 cursor-pointer"
          >
            {playing ? <Pause className="w-3 h-3 text-teal-500" /> : <Play className="w-3 h-3 text-teal-500" />}
            <span>{playing ? 'Pause' : 'Play'}</span>
          </button>
          <button
            type="button"
            onClick={() => setPosMeters(0)}
            className="px-2.5 py-1 rounded-full border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-[11px] font-mono text-slate-700 dark:text-slate-200 hover:border-teal-500/50 cursor-pointer"
          >
            Reset
          </button>
        </div>
      </div>

      <div className="p-3 sm:p-4">
        <svg viewBox="0 0 800 220" className="w-full h-auto" role="img" aria-label="Animated 5G Car Handoff Topology">
          <defs>
            <radialGradient id="modalGnb1Zone" cx="0%" cy="50%" r="85%">
              <stop offset="0%" stopColor="#14b8a6" stopOpacity="0.2" />
              <stop offset="100%" stopColor="#14b8a6" stopOpacity="0" />
            </radialGradient>
            <radialGradient id="modalGnb2Zone" cx="100%" cy="50%" r="85%">
              <stop offset="0%" stopColor="#f59e0b" stopOpacity="0.2" />
              <stop offset="100%" stopColor="#f59e0b" stopOpacity="0" />
            </radialGradient>
          </defs>

          <rect x="70" y="16" width="460" height="170" rx="12" fill="url(#modalGnb1Zone)" />
          <rect x="270" y="16" width="460" height="170" rx="12" fill="url(#modalGnb2Zone)" />

          {/* Overlap Zone & Trigger Marker */}
          <rect x="380" y="18" width="100" height="168" fill="rgba(16,185,129,0.08)" stroke="rgba(16,185,129,0.3)" strokeDasharray="4 4" />
          <text x="430" y="32" textAnchor="middle" fill="#10b981" fontFamily="JetBrains Mono, monospace" fontSize="9.5">
            OVERLAP ZONE
          </text>
          <line x1="419.8" y1="38" x2="419.8" y2="184" stroke="#f59e0b" strokeWidth="1.5" strokeDasharray="5 3" />
          <text x="424" y="50" fill="#f59e0b" fontFamily="JetBrains Mono, monospace" fontSize="9">
            A3 Trigger ≈ 530 m (+3 dB Hyst, 2s TTT)
          </text>

          {/* Animated RF Rings gNB1 & gNB2 */}
          <circle cx="70" cy="110" r="24" fill="none" stroke="#14b8a6" strokeOpacity="0.35">
            <animate attributeName="r" values="24;105" dur="2.1s" repeatCount="indefinite" />
            <animate attributeName="stroke-opacity" values="0.45;0" dur="2.1s" repeatCount="indefinite" />
          </circle>
          <circle cx="730" cy="110" r="24" fill="none" stroke="#f59e0b" strokeOpacity="0.35">
            <animate attributeName="r" values="24;105" dur="2.1s" repeatCount="indefinite" />
            <animate attributeName="stroke-opacity" values="0.45;0" dur="2.1s" repeatCount="indefinite" />
          </circle>

          {/* 2-Lane Highway */}
          <rect x="44" y="152" width="712" height="28" rx="6" fill="rgba(15,23,42,0.72)" stroke="rgba(148,163,184,0.3)" strokeWidth="1" />
          <line x1="58" y1="166" x2="742" y2="166" stroke="rgba(226,232,240,0.45)" strokeWidth="1.5" strokeDasharray="10 8" />
          <text x="70" y="200" textAnchor="middle" fill="#94a3b8" fontFamily="JetBrains Mono, monospace" fontSize="10">0 m</text>
          <text x="400" y="200" textAnchor="middle" fill="#94a3b8" fontFamily="JetBrains Mono, monospace" fontSize="10">500 m (Midpoint)</text>
          <text x="730" y="200" textAnchor="middle" fill="#94a3b8" fontFamily="JetBrains Mono, monospace" fontSize="10">1000 m</text>

          {/* gNB1 & gNB2 Base Stations */}
          <g>
            <rect x="44" y="83" width="52" height="54" rx="10" fill="rgba(20,184,166,0.16)" stroke="#14b8a6" strokeWidth="1.6" />
            <text x="70" y="107" textAnchor="middle" fill="#14b8a6" fontFamily="JetBrains Mono, monospace" fontSize="12" fontWeight="700">gNB1</text>
            <text x="70" y="123" textAnchor="middle" fill="#94a3b8" fontFamily="JetBrains Mono, monospace" fontSize="9">3.5 GHz</text>
          </g>
          <g>
            <rect x="704" y="83" width="52" height="54" rx="10" fill="rgba(245,158,11,0.16)" stroke="#f59e0b" strokeWidth="1.6" />
            <text x="730" y="107" textAnchor="middle" fill="#f59e0b" fontFamily="JetBrains Mono, monospace" fontSize="12" fontWeight="700">gNB2</text>
            <text x="730" y="123" textAnchor="middle" fill="#94a3b8" fontFamily="JetBrains Mono, monospace" fontSize="9">3.5 GHz</text>
          </g>

          {/* Dynamic RF Link Beams to Car Antenna */}
          <line x1={servX} y1="110" x2={svgX - 2} y2="146" stroke={servColor} strokeWidth="2.5" strokeDasharray="6 4" />
          <line x1={neighX} y1="110" x2={svgX - 2} y2="146" stroke={neighColor} strokeWidth="1.2" strokeOpacity="0.35" strokeDasharray="3 4" />

          {/* Moving 5G Connected Car (UE) */}
          <g transform={`translate(${svgX.toFixed(1)}, 164)`}>
            <ellipse cx="0" cy="-2" rx="28" ry="15" fill={servColor} fillOpacity="0.18" />
            <line x1="-2" y1="-12" x2="-2" y2="-18" stroke="#e2e8f0" strokeWidth="1.5" />
            <circle cx="-2" cy="-19" r="3" fill={servColor} />
            <polygon points="22,-3 44,-9 44,5 22,1" fill="#fde68a" fillOpacity="0.22" />
            <path d="M-21,2 L-21,-5 L-13,-6 L-7,-13 L8,-13 L15,-6 L22,-4 L22,2 Z" fill="#0f172a" stroke={servColor} strokeWidth="1.8" />
            <path d="M-11,-6 L-6,-11 L7,-11 L12,-6 Z" fill="#38bdf8" fillOpacity="0.35" />
            <circle cx="-12" cy="3" r="4.2" fill="#020617" stroke="#94a3b8" strokeWidth="1.5" />
            <circle cx="12" cy="3" r="4.2" fill="#020617" stroke="#94a3b8" strokeWidth="1.5" />
            <text y="-26" textAnchor="middle" fill="currentColor" className="fill-slate-800 dark:fill-slate-100" fontFamily="JetBrains Mono, monospace" fontSize="9.5" fontWeight="600">
              UE Car · {Math.round(clamped)} m (30 km/h)
            </text>
          </g>
        </svg>

        <div className="flex items-center gap-2 pt-1 pb-2 text-[11px] font-mono text-slate-500 dark:text-slate-400">
          <span className="shrink-0">Pos:</span>
          <input
            type="range"
            min="0"
            max="1000"
            step="2"
            value={Math.round(clamped)}
            onChange={(e) => {
              setPlaying(false);
              setPosMeters(Number(e.target.value));
            }}
            className="flex-1 min-w-0 w-full accent-teal-500 cursor-pointer"
          />
          <span className="shrink-0 whitespace-nowrap text-right">{Math.round(clamped)} m / 1000 m</span>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 pt-1">
          <div className="rounded-lg border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#090e13] px-2.5 py-1.5">
            <p className="text-[9px] font-mono uppercase text-slate-500">Serving Cell</p>
            <p className="text-xs font-mono font-bold mt-0.5" style={{ color: servColor }}>
              {handedOver ? 'gNB2 (Target → Active)' : 'gNB1 (Serving)'}
            </p>
          </div>
          <div className="rounded-lg border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#090e13] px-2.5 py-1.5">
            <p className="text-[9px] font-mono uppercase text-slate-500">RSS (gNB1 / gNB2)</p>
            <p className="text-xs font-mono font-bold text-slate-800 dark:text-slate-100 mt-0.5">
              {rss1.toFixed(1)} / {rss2.toFixed(1)} dBm
            </p>
          </div>
          <div className="rounded-lg border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#090e13] px-2.5 py-1.5">
            <p className="text-[9px] font-mono uppercase text-slate-500">SINR · Throughput</p>
            <p className="text-xs font-mono font-bold text-slate-800 dark:text-slate-100 mt-0.5">
              {sinrDb.toFixed(1)} dB · {Math.round(throughputMbps)} Mbps
            </p>
          </div>
          <div className="rounded-lg border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#090e13] px-2.5 py-1.5">
            <p className="text-[9px] font-mono uppercase text-slate-500">A3 Handoff State</p>
            <p className={`text-xs font-mono font-bold mt-0.5 ${stateClass}`}>{stateText}</p>
          </div>
        </div>
      </div>
    </div>
  );
}

function CompactProjectCard({ project, onInspect }) {
  const accent = ACCENT_STYLES[project.accent] || ACCENT_STYLES.teal;
  const isReport = project.liveUrl?.endsWith('.html');

  return (
    <article
      className={`relative h-full w-full min-w-0 flex flex-col justify-between rounded-2xl border border-slate-200/90 dark:border-slate-800/90 ${accent.border} bg-white/95 dark:bg-[#0a0f13]/95 p-5 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl overflow-hidden`}
    >
      <span
        aria-hidden="true"
        className={`absolute top-0 inset-x-0 h-[3px] bg-gradient-to-r ${accent.topBar}`}
      />

      <div className="space-y-2.5">
        <div className="flex items-center justify-between gap-2">
          <span className={`text-[11px] font-mono truncate ${accent.tag}`}>{project.subtitle}</span>
          <span className="text-[11px] font-mono text-slate-400 shrink-0">{project.year}</span>
        </div>

        <h3 className="font-serif text-lg sm:text-xl font-medium text-slate-900 dark:text-white leading-snug line-clamp-2">
          {project.title}
        </h3>

        <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed line-clamp-2">
          {project.summary}
        </p>

        {project.heroStat && (
          <p className="flex items-baseline gap-2 pt-0.5">
            <span className={`font-serif text-2xl font-medium leading-none ${accent.stat}`}>
              {project.heroStat.value}
            </span>
            <span className="text-[11px] text-slate-500 dark:text-slate-400 truncate">
              {project.heroStat.label}
            </span>
          </p>
        )}
      </div>

      <div className="mt-4 pt-3 border-t border-slate-100 dark:border-slate-800 space-y-2.5">
        <div className="flex flex-wrap gap-1">
          {project.stack.slice(0, 4).map((tech) => (
            <span
              key={tech}
              className="px-2 py-0.5 rounded-full text-[10px] font-mono bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300"
            >
              {tech}
            </span>
          ))}
        </div>

        <div className="flex items-center justify-between gap-2">
          <button
            type="button"
            onClick={() => onInspect(project)}
            className={`inline-flex items-center gap-1 text-xs font-semibold ${accent.tag} hover:underline cursor-pointer`}
          >
            <span>Inspect</span>
            <Maximize2 className="w-3 h-3" />
          </button>
          <div className="flex items-center gap-1.5">
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target={isReport ? '_self' : '_blank'}
                rel="noreferrer"
                aria-label={`${project.shortTitle || project.title} ${isReport ? 'View' : 'Live App'}`}
                title={isReport ? 'View Simulation & Topology Report' : 'Open Live App'}
                className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full ${accent.liveBtn} text-[11px] font-semibold hover:opacity-90 transition-opacity`}
              >
                <span>{isReport ? 'View' : 'Live'}</span>
                <ExternalLink className="w-3 h-3" />
              </a>
            )}
            {project.githubUrl && (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noreferrer"
                aria-label={`${project.shortTitle || project.title} GitHub`}
                title="View GitHub Repository"
                className="p-1.5 rounded-full border border-slate-200 dark:border-slate-700 text-slate-500 hover:text-slate-900 dark:hover:text-white transition-colors"
              >
                <Github className="w-3.5 h-3.5" />
              </a>
            )}
          </div>
        </div>
      </div>
    </article>
  );
}

const YEAR_MILESTONES = [
  { year: '2026', label: 'Current · Wireless & GenAI Systems' },
  { year: '2025', label: 'Full-Stack Web & Competition ML' },
  { year: '2024', label: 'Foundations · Cloud MERN & Architecture' },
];

export default function Projects({ selectedProject, onSelectProject, onSelectCert }) {
  const [filter, setFilter] = useState('All');

  const categories = [
    'All',
    'AI / ML & Research',
    'Computer Vision',
    'Networking & Systems',
    'Full-Stack / Web',
  ];
  const filtered =
    filter === 'All'
      ? FEATURED_PROJECTS
      : FEATURED_PROJECTS.filter((p) => p.category === filter);

  const sentiment = filtered.find((p) => p.id === 'sentiment-classification');
  const ondc = filtered.find((p) => p.id === 'ondc-auto-onboarder');
  const roadvision = filtered.find((p) => p.id === 'pothole-detection');
  const timelineProjects = filtered.filter(
    (p) =>
      p.id !== 'sentiment-classification' &&
      p.id !== 'ondc-auto-onboarder' &&
      p.id !== 'pothole-detection'
  );
  const yearGroups = YEAR_MILESTONES.map((m) => ({
    ...m,
    items: timelineProjects.filter((p) => p.year === m.year),
  })).filter((g) => g.items.length > 0);

  return (
    <section
      id="projects"
      className="py-20 border-t border-slate-200/80 dark:border-slate-800/70 bg-projects-circuit bg-gradient-to-b from-slate-100/60 via-teal-50/15 to-transparent dark:from-[#071014]/70 dark:via-[#060b0f]/35 dark:to-transparent"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 space-y-10">
        {/* Header & Filter */}
        <Reveal>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div className="space-y-2">
              <p className="text-[11px] font-mono uppercase tracking-[0.2em] text-teal-600 dark:text-teal-400">
                03 · Projects
              </p>
              <h2 className="font-serif text-3xl sm:text-4xl font-medium text-slate-900 dark:text-white">
                Featured Projects
              </h2>
              <p className="text-sm text-slate-600 dark:text-slate-400 max-w-md">
                Selected work across AI/ML research, computer vision, networking, architecture, and full-stack platforms.
              </p>
            </div>

            <div className="flex flex-wrap lg:flex-nowrap items-center gap-1.5 shrink-0">
              {categories.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setFilter(cat)}
                  className={`px-3 py-1.5 rounded-full text-xs font-medium whitespace-nowrap transition-all cursor-pointer ${
                    filter === cat
                      ? 'bg-teal-500 text-slate-950 font-semibold'
                      : 'bg-white/80 dark:bg-[#0a0f13] text-slate-600 dark:text-slate-400 border border-slate-200 dark:border-slate-800 hover:border-teal-500/40'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>
        </Reveal>

        {/* Architecture Flow Hierarchy: Flagship Research -> ONDC & ROADVISION -> Year-Wise Serial Circuit Timeline (2026 -> 2025 -> 2024) */}
        <div className="space-y-2">
          {sentiment && (
            <Reveal>
              <SentimentEditorialCard
                project={sentiment}
                onInspect={onSelectProject}
                onInspectCert={onSelectCert}
              />
            </Reveal>
          )}

          {sentiment && (ondc || roadvision) && <CircuitConnector split={Boolean(ondc && roadvision)} />}

          {(ondc || roadvision) && (
            <div className={`grid gap-5 ${ondc && roadvision ? 'lg:grid-cols-2' : 'grid-cols-1'}`}>
              {ondc && (
                <Reveal delay={50}>
                  <OndcSplitCard project={ondc} onInspect={onSelectProject} />
                </Reveal>
              )}
              {roadvision && (
                <Reveal delay={90}>
                  <RoadvisionSplitCard project={roadvision} onInspect={onSelectProject} />
                </Reveal>
              )}
            </div>
          )}

          {(sentiment || ondc || roadvision) && yearGroups.length > 0 && <CircuitConnector />}

          {/* Year-Wise Serial Circuit Timeline (2026 -> 2025 -> 2024 at bottom) */}
          {yearGroups.length > 0 && (
            <div className="relative pt-2 space-y-6">
              {/* Vertical chronological spine line on desktop */}
              <div
                aria-hidden="true"
                className="hidden md:block absolute left-1/2 -translate-x-1/2 top-4 bottom-4 w-px bg-gradient-to-b from-teal-500/50 via-cyan-500/35 to-violet-500/40 pointer-events-none"
              />

              {yearGroups.map((group, gIdx) => (
                <div key={group.year} className="relative space-y-3">
                  {/* Glowing Year Node Header along the Serial Spine */}
                  <Reveal delay={gIdx * 50}>
                    <div className="relative z-10 flex items-center justify-center">
                      <div className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full border border-teal-500/40 bg-white/95 dark:bg-[#081016]/95 shadow-sm backdrop-blur-sm">
                        <span className="h-2 w-2 rounded-full bg-teal-400 shadow-[0_0_8px_rgba(45,212,191,0.9)] animate-pulse" />
                        <span className="font-mono text-xs font-bold tracking-wider text-slate-900 dark:text-white">
                          {group.year}
                        </span>
                        <span className="text-[11px] font-mono text-slate-500 dark:text-slate-400">
                          · {group.label}
                        </span>
                      </div>
                    </div>
                  </Reveal>

                  {/* Horizontal animated feeder trace branching left & right */}
                  {group.items.length > 1 && (
                    <div aria-hidden="true" className="hidden md:flex justify-center -mt-1">
                      <div className="relative w-1/2 h-3 border-t border-x border-slate-300/80 dark:border-slate-700/80 rounded-t-xl overflow-hidden">
                        <span className="absolute -top-[2px] left-0 h-[4px] w-3 rounded-full bg-teal-400/90 animate-travel-right" />
                      </div>
                    </div>
                  )}

                  {/* Paired Year Branches (Left / Right) */}
                  <div
                    className={`relative z-10 grid gap-4 ${
                      group.items.length > 1
                        ? 'md:grid-cols-2'
                        : 'grid-cols-1 max-w-xl mx-auto'
                    }`}
                  >
                    {group.items.map((project, idx) => (
                      <Reveal key={project.id} delay={idx * 70}>
                        <CompactProjectCard project={project} onInspect={onSelectProject} />
                      </Reveal>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Project Inspection Modal */}
      {selectedProject && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm"
          onClick={() => onSelectProject(null)}
          role="dialog"
          aria-modal="true"
          aria-label={selectedProject.title}
        >
          <div
            className="w-full max-w-3xl max-h-[88vh] overflow-y-auto rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0b1014] shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="sticky top-0 z-10 flex items-center justify-between px-6 py-4 border-b border-slate-200 dark:border-slate-800 bg-white/95 dark:bg-[#0b1014]/95 backdrop-blur-md">
              <div>
                <span className="text-[11px] font-mono text-teal-600 dark:text-teal-400 uppercase">
                  {selectedProject.badge}
                </span>
                <h3 className="font-serif text-xl font-medium text-slate-900 dark:text-white">
                  {selectedProject.title}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => onSelectProject(null)}
                aria-label="Close project details"
                className="p-1.5 rounded-full text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="p-6 space-y-6">
              {selectedProject.id === 'wmn-5g-handoff' && <FiveGCarHandoffSim />}

              {selectedProject.diagram && (
                <div className="rounded-xl border border-slate-200 dark:border-slate-800 overflow-hidden bg-slate-50 dark:bg-[#05080a]">
                  <img
                    src={selectedProject.diagram}
                    alt={selectedProject.diagramCaption || selectedProject.title}
                    className="w-full h-auto object-contain"
                  />
                  {selectedProject.diagramCaption && (
                    <p className="px-4 py-2 text-[11px] font-mono text-slate-500 dark:text-slate-400 border-t border-slate-200 dark:border-slate-800">
                      {selectedProject.diagramCaption}
                    </p>
                  )}
                </div>
              )}

              {selectedProject.secondaryDiagram && (
                <div className="rounded-xl border border-slate-200 dark:border-slate-800 overflow-hidden bg-white dark:bg-[#05080a]">
                  <img
                    src={selectedProject.secondaryDiagram}
                    alt={selectedProject.secondaryDiagramCaption || selectedProject.title}
                    className="w-full h-auto object-contain"
                  />
                  {selectedProject.secondaryDiagramCaption && (
                    <p className="px-4 py-2 text-[11px] font-mono text-slate-500 dark:text-slate-400 border-t border-slate-200 dark:border-slate-800">
                      {selectedProject.secondaryDiagramCaption}
                    </p>
                  )}
                </div>
              )}

              <p className="text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
                {selectedProject.summary}
              </p>

              {selectedProject.instructionSteps && (
                <div className="space-y-3">
                  <h4 className="text-xs font-mono font-semibold text-slate-800 dark:text-slate-200">
                    {selectedProject.instructionTitle}
                  </h4>
                  <div className="grid grid-cols-2 sm:grid-cols-5 gap-2">
                    {selectedProject.instructionSteps.map((s) => (
                      <div
                        key={s.step}
                        className="rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-[#070b0e] p-3 space-y-1"
                      >
                        <p className="font-mono text-[11px] font-semibold text-teal-700 dark:text-teal-300">
                          {s.step}
                        </p>
                        <p className="font-mono text-[10px] text-slate-600 dark:text-slate-400 leading-relaxed">
                          {s.detail}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {selectedProject.builtDetails && selectedProject.learnedDetails ? (
                <div className="grid sm:grid-cols-2 gap-6 pt-1">
                  <div className="space-y-2.5">
                    <h4 className="text-xs font-mono uppercase tracking-wider text-slate-800 dark:text-slate-200">
                      What I built
                    </h4>
                    <ul className="space-y-2">
                      {selectedProject.builtDetails.map((b) => (
                        <li
                          key={b.label}
                          className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed"
                        >
                          <span className="text-teal-500 mr-1.5">—</span>
                          <strong className="text-slate-900 dark:text-white font-semibold">
                            {b.label}:
                          </strong>{' '}
                          {b.desc}
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div className="space-y-2.5">
                    <h4 className="text-xs font-mono uppercase tracking-wider text-slate-800 dark:text-slate-200">
                      What it taught me
                    </h4>
                    <ul className="space-y-2">
                      {selectedProject.learnedDetails.map((l) => (
                        <li
                          key={l.label}
                          className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed"
                        >
                          <span className="text-teal-500 mr-1.5">—</span>
                          <strong className="text-slate-900 dark:text-white font-semibold">
                            {l.label}:
                          </strong>{' '}
                          {l.desc}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              ) : (
                selectedProject.highlights && (
                  <div className="space-y-2.5">
                    <h4 className="text-xs font-mono uppercase tracking-wider text-slate-500 dark:text-slate-400 flex items-center gap-1.5">
                      <Layers className="w-3.5 h-3.5 text-teal-500" />
                      Implementation Details
                    </h4>
                    <ul className="space-y-2">
                      {selectedProject.highlights.map((h) => (
                        <li
                          key={h}
                          className="flex gap-2.5 text-sm text-slate-600 dark:text-slate-300 leading-relaxed"
                        >
                          <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                          <span>{h}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )
              )}

              <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
                <div className="flex flex-wrap gap-1.5">
                  {selectedProject.stack.map((tech) => (
                    <span
                      key={tech}
                      className="px-2.5 py-1 rounded-full text-xs font-mono bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
                <div className="flex flex-wrap items-center gap-2 shrink-0">
                  {selectedProject.liveUrl && (
                    <a
                      href={selectedProject.liveUrl}
                      target={selectedProject.liveUrl.endsWith('.html') ? '_self' : '_blank'}
                      rel="noreferrer"
                      className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-slate-900 dark:bg-teal-400 text-white dark:text-slate-950 text-xs font-semibold hover:opacity-90 transition-opacity"
                    >
                      <span>{selectedProject.liveUrl.endsWith('.html') ? 'View' : 'Live App'}</span>
                      <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                  )}
                  {selectedProject.githubUrl && (
                    <a
                      href={selectedProject.githubUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:border-teal-500/50 text-xs font-medium transition-colors"
                    >
                      <Github className="w-3.5 h-3.5" />
                      <span>GitHub</span>
                    </a>
                  )}
                  {selectedProject.paperUrl && (
                    <a
                      href={selectedProject.paperUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-slate-900 dark:bg-teal-400 text-white dark:text-slate-950 text-xs font-semibold hover:opacity-90 transition-opacity"
                    >
                      <span>Read on IEEE Xplore</span>
                      <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
