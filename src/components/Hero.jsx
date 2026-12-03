import { useEffect, useRef } from 'react';
import {
  ArrowDown,
  Mail,
  Github,
  Linkedin,
  ScrollText,
} from 'lucide-react';
import { PROFILE, HERO_HIGHLIGHTS } from '../data/portfolioData';

const TONE_CLASSES = {
  teal: 'bg-teal-500/10 dark:bg-[#0b1f24]/90 border-teal-500/20 dark:border-teal-500/20 text-teal-700 dark:text-teal-300',
  rose: 'bg-rose-500/10 dark:bg-[#231017]/90 border-rose-500/20 dark:border-rose-500/20 text-rose-700 dark:text-rose-300',
  emerald:
    'bg-emerald-500/10 dark:bg-[#0d1f15]/90 border-emerald-500/20 dark:border-emerald-500/20 text-emerald-700 dark:text-emerald-300',
  amber:
    'bg-amber-500/10 dark:bg-[#211b0c]/90 border-amber-500/20 dark:border-amber-500/20 text-amber-700 dark:text-amber-300',
};

function AmbientFieldCanvas({ theme }) {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    let animId;
    const mouse = { x: -999, y: -999 };

    const particles = Array.from({ length: 42 }, () => ({
      x: Math.random(),
      y: Math.random(),
      r: Math.random() * 1.4 + 0.5,
      vx: (Math.random() - 0.5) * 0.00018,
      vy: (Math.random() - 0.5) * 0.00018,
      a: Math.random() * 0.45 + 0.15,
    }));

    const onMove = (e) => {
      const rect = canvas.getBoundingClientRect();
      mouse.x = e.clientX - rect.left;
      mouse.y = e.clientY - rect.top;
    };
    window.addEventListener('mousemove', onMove, { passive: true });

    const draw = () => {
      const rect = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const w = Math.max(300, Math.floor(rect.width));
      const h = Math.max(300, Math.floor(rect.height));
      if (canvas.width !== w * dpr || canvas.height !== h * dpr) {
        canvas.width = w * dpr;
        canvas.height = h * dpr;
      }

      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, w, h);

      const dotRGB = theme === 'dark' ? '148, 232, 224' : '15, 118, 110';
      const lineRGB = theme === 'dark' ? '45, 212, 191' : '13, 148, 136';

      for (const p of particles) {
        p.x = (p.x + p.vx + 1) % 1;
        p.y = (p.y + p.vy + 1) % 1;
        const px = p.x * w;
        const py = p.y * h;

        const dist = Math.hypot(px - mouse.x, py - mouse.y);
        if (dist < 130) {
          ctx.beginPath();
          ctx.moveTo(px, py);
          ctx.lineTo(mouse.x, mouse.y);
          ctx.strokeStyle = `rgba(${lineRGB}, ${(1 - dist / 130) * 0.22})`;
          ctx.lineWidth = 1;
          ctx.stroke();
        }

        ctx.beginPath();
        ctx.arc(px, py, p.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${dotRGB}, ${p.a})`;
        ctx.fill();
      }

      animId = requestAnimationFrame(draw);
    };

    animId = requestAnimationFrame(draw);
    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('mousemove', onMove);
    };
  }, [theme]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 w-full h-full opacity-75"
    />
  );
}

export default function Hero({ theme, onOpenResume }) {
  return (
    <section
      id="top"
      className="relative pt-32 pb-20 sm:pt-36 sm:pb-24 overflow-hidden"
    >
      <AmbientFieldCanvas theme={theme} />

      {/* Soft editorial radial wash */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-28 left-1/2 -translate-x-1/2 w-[54rem] h-[22rem] rounded-full bg-gradient-to-r from-teal-400/15 via-cyan-400/10 to-amber-400/10 dark:from-teal-500/15 dark:via-cyan-500/10 dark:to-rose-500/10 blur-3xl"
      />

      {/* Floating GitHub Icon (Outer Left Side Edge, Lowered) */}
      <a
        href={PROFILE.github}
        target="_blank"
        rel="noreferrer"
        aria-label="GitHub profile"
        className="hidden md:flex absolute left-4 lg:left-8 xl:left-10 top-72 md:top-[21rem] z-20 group items-center gap-2.5 animate-float-left"
      >
        <span className="flex h-11 w-11 items-center justify-center rounded-2xl border border-slate-200/90 dark:border-slate-800 bg-white/85 dark:bg-[#0b1014]/85 backdrop-blur-xl text-slate-800 dark:text-slate-100 shadow-lg shadow-slate-900/5 dark:shadow-black/50 group-hover:scale-110 group-hover:-translate-y-0.5 group-hover:border-teal-500/60 group-hover:text-teal-600 dark:group-hover:text-teal-300 group-hover:shadow-teal-500/20 transition-all duration-300">
          <Github className="w-5 h-5" />
        </span>
        <span className="pointer-events-none opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-200 px-2.5 py-1 rounded-full text-[11px] font-mono bg-white/95 dark:bg-[#0b1014]/95 border border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-200 shadow-sm whitespace-nowrap">
          GitHub ↗
        </span>
      </a>

      {/* Floating LinkedIn Icon (Outer Right Side Edge, Lowered) */}
      <a
        href={PROFILE.linkedin}
        target="_blank"
        rel="noreferrer"
        aria-label="LinkedIn profile"
        className="hidden md:flex absolute right-4 lg:right-8 xl:right-10 top-72 md:top-[21rem] z-20 group flex-row-reverse items-center gap-2.5 animate-float-right"
      >
        <span className="flex h-11 w-11 items-center justify-center rounded-2xl border border-slate-200/90 dark:border-slate-800 bg-white/85 dark:bg-[#0b1014]/85 backdrop-blur-xl text-slate-800 dark:text-slate-100 shadow-lg shadow-slate-900/5 dark:shadow-black/50 group-hover:scale-110 group-hover:-translate-y-0.5 group-hover:border-teal-500/60 group-hover:text-teal-600 dark:group-hover:text-teal-300 group-hover:shadow-teal-500/20 transition-all duration-300">
          <Linkedin className="w-5 h-5" />
        </span>
        <span className="pointer-events-none opacity-0 translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-200 px-2.5 py-1 rounded-full text-[11px] font-mono bg-white/95 dark:bg-[#0b1014]/95 border border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-200 shadow-sm whitespace-nowrap">
          LinkedIn ↗
        </span>
      </a>

      <div className="relative max-w-4xl mx-auto px-4 sm:px-6 text-center space-y-8">
        {/* Personal Introduction */}
        <div className="space-y-4">
          <h1 className="font-serif text-4xl sm:text-6xl font-medium tracking-tight text-slate-900 dark:text-white leading-[1.08]">
            Hi, I’m {PROFILE.shortName}
          </h1>

          <p className="max-w-2xl mx-auto text-sm sm:text-base text-slate-600 dark:text-slate-400 leading-relaxed">
            {PROFILE.bio}
          </p>
        </div>

        {/* Minimal Status Pills */}
        <div className="flex flex-wrap items-center justify-center gap-2">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium bg-emerald-500/10 text-emerald-700 dark:text-emerald-300 border border-emerald-500/20">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 animate-pulse" />
            Open to opportunities
          </span>
          <span className="px-3 py-1 rounded-full text-xs font-medium bg-teal-500/10 text-teal-700 dark:text-teal-300 border border-teal-500/20">
            CSE Student · Class of 2027
          </span>
        </div>

        {/* Action Row (View Projects, mobile View Resume, Get in Touch) */}
        <div className="flex flex-wrap items-center justify-center gap-3">
          <a
            href="#projects"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-slate-900 dark:bg-white text-white dark:text-slate-950 text-xs sm:text-sm font-semibold shadow-md hover:scale-[1.03] hover:opacity-95 transition-all"
          >
            <span>View Projects</span>
            <ArrowDown className="w-3.5 h-3.5" />
          </a>
          <button
            type="button"
            onClick={onOpenResume}
            className="sm:hidden inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-teal-500 text-slate-950 text-xs font-semibold shadow-md shadow-teal-500/20 hover:opacity-95 transition-all cursor-pointer"
          >
            <ScrollText className="w-3.5 h-3.5" />
            <span>View Resume</span>
          </button>
          <a
            href="#contact"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full border border-slate-300 dark:border-slate-800 bg-white/80 dark:bg-[#0b1014]/80 text-slate-800 dark:text-slate-200 hover:border-teal-500/50 hover:scale-[1.03] text-xs sm:text-sm font-medium transition-all"
          >
            <Mail className="w-3.5 h-3.5 text-teal-600 dark:text-teal-400" />
            <span>Get in Touch</span>
          </a>
        </div>

        {/* Mobile Floating Social Row */}
        <div className="flex md:hidden items-center justify-center gap-4 pt-1">
          <a
            href={PROFILE.github}
            target="_blank"
            rel="noreferrer"
            aria-label="GitHub profile"
            className="p-2.5 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white/85 dark:bg-[#0b1014]/85 text-slate-700 dark:text-slate-200 shadow-sm animate-float-left"
          >
            <Github className="w-4 h-4" />
          </a>
          <a
            href={PROFILE.linkedin}
            target="_blank"
            rel="noreferrer"
            aria-label="LinkedIn profile"
            className="p-2.5 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white/85 dark:bg-[#0b1014]/85 text-slate-700 dark:text-slate-200 shadow-sm animate-float-right"
          >
            <Linkedin className="w-4 h-4" />
          </a>
        </div>

        {/* Achievement Highlights (4 Tinted Editorial Cards) */}
        <div className="pt-4 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 text-left">
          {HERO_HIGHLIGHTS.map((item) => (
            <a
              key={item.id}
              href={item.href}
              className={`group rounded-2xl border p-4 transition-all duration-300 hover:-translate-y-0.5 ${
                TONE_CLASSES[item.tone]
              }`}
            >
              <p className="font-serif text-2xl sm:text-3xl font-medium tracking-tight">
                {item.value}
              </p>
              <p className="mt-1.5 text-xs leading-snug text-slate-700 dark:text-slate-300/90">
                {item.label}
              </p>
            </a>
          ))}
        </div>

        {/* Minimal Scroll Indicator */}
        <div className="pt-6 flex justify-center">
          <a
            href="#about"
            aria-label="Scroll to About section"
            className="group inline-flex flex-col items-center gap-2 text-[10px] font-mono uppercase tracking-[0.25em] text-slate-400 dark:text-slate-500 hover:text-teal-600 dark:hover:text-teal-400 transition-colors"
          >
            <span>Scroll</span>
            <span className="h-7 w-px bg-gradient-to-b from-teal-500/70 to-transparent group-hover:h-9 transition-all duration-300" />
          </a>
        </div>
      </div>
    </section>
  );
}
