import { useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import {
  ArrowDownRight,
  Award,
  Check,
  Copy,
  Download,
  Github,
  GraduationCap,
  Linkedin,
  MapPin,
  MessageCircle,
  Terminal,
  X,
} from 'lucide-react';
import { CANDIDATE } from '../data/portfolio';
import { DeveloperTerminal } from './DeveloperTerminal';

interface HeroProps {
  copiedEmail: boolean;
  onCopyEmail: () => void;
}

export function Hero({ copiedEmail, onCopyEmail }: HeroProps) {
  const shouldReduceMotion = useReducedMotion();
  const [terminalOpen, setTerminalOpen] = useState(false);

  return (
    <section id="top" className="mx-auto max-w-6xl px-4 pb-12 pt-12 sm:px-6 sm:pt-16 lg:pt-20">
      <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
        {/* Left column: Asymmetric Identity & CTAs */}
        <motion.div
          initial={shouldReduceMotion ? undefined : { opacity: 0, y: 16 }}
          animate={shouldReduceMotion ? undefined : { opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="lg:col-span-7"
        >
          {/* Availability pill */}
          <div className="inline-flex items-center gap-2 rounded-full border border-cyan-500/30 bg-cyan-500/10 px-3 py-1 text-xs font-medium text-cyan-700 dark:text-cyan-300">
            <span className="relative flex h-2 w-2">
              <span className="animate-signal-pulse absolute inline-flex h-full w-full animate-ping rounded-full bg-cyan-400 opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-cyan-500" />
            </span>
            <span>{CANDIDATE.statusBadge}</span>
          </div>

          <h1 className="mt-5 font-display text-4xl font-bold tracking-tight text-zinc-950 sm:text-5xl lg:text-[3.25rem] lg:leading-[1.08] dark:text-white">
            {CANDIDATE.name}
          </h1>

          <p className="mt-3 max-w-xl font-mono text-sm font-medium text-cyan-700 sm:text-base dark:text-cyan-400">
            {CANDIDATE.headline}
          </p>

          {/* Animated electrical signal-to-AI oscilloscope strip */}
          <div className="mt-4 flex max-w-xl items-center gap-3">
            <span className="font-mono text-[10px] uppercase tracking-widest text-cyan-600 dark:text-cyan-400">
              ECE · Signal → AI
            </span>
            <svg
              aria-hidden="true"
              className="h-5 flex-1"
              viewBox="0 0 280 20"
              fill="none"
              preserveAspectRatio="none"
            >
              <path
                d="M 0 10 H 32 L 42 4 L 54 16 L 66 4 L 78 16 L 88 10 H 128 Q 148 2, 168 10 T 208 10 T 248 10 H 280"
                stroke="currentColor"
                className="text-zinc-300 dark:text-zinc-800"
                strokeWidth="1.25"
              />
              {!shouldReduceMotion && (
                <motion.path
                  d="M 0 10 H 32 L 42 4 L 54 16 L 66 4 L 78 16 L 88 10 H 128 Q 148 2, 168 10 T 208 10 T 248 10 H 280"
                  stroke="#06B6D4"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeDasharray="36 260"
                  initial={{ strokeDashoffset: 296 }}
                  animate={{ strokeDashoffset: -296 }}
                  transition={{ duration: 3.2, repeat: Infinity, ease: 'linear' }}
                />
              )}
            </svg>
          </div>

          <p className="mt-4 max-w-xl text-base leading-relaxed text-zinc-600 dark:text-zinc-400">
            {CANDIDATE.about}
          </p>

          <div className="mt-4 inline-flex items-center gap-1.5 text-xs font-medium text-zinc-500 dark:text-zinc-400">
            <MapPin className="h-3.5 w-3.5 text-indigo-500" />
            <span>{CANDIDATE.location}</span>
          </div>

          {/* Primary & Secondary CTAs */}
          <div className="mt-7 flex flex-wrap items-center gap-3">
            <a
              href="#projects"
              className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-cyan-500 to-indigo-500 px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition-all hover:opacity-95 focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-500"
            >
              <span>Explore Projects</span>
              <ArrowDownRight className="h-4 w-4" />
            </a>

            <a
              href={CANDIDATE.resumePath}
              download="Durga_R_Resume.pdf"
              className="inline-flex items-center gap-2 rounded-xl border border-zinc-300 bg-white px-5 py-2.5 text-sm font-medium text-zinc-800 transition-colors hover:border-zinc-400 hover:bg-zinc-50 focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-500 dark:border-[#27272A] dark:bg-[#111114] dark:text-zinc-200 dark:hover:border-zinc-700 dark:hover:bg-zinc-900"
            >
              <Download className="h-4 w-4 text-cyan-600 dark:text-cyan-400" />
              <span>Download Resume</span>
            </a>
          </div>

          {/* Social & quick copy row */}
          <div className="mt-7 flex flex-wrap items-center gap-2.5">
            <a
              href={CANDIDATE.contact.github}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-lg border border-zinc-200 bg-white px-3 py-1.5 text-xs font-medium text-zinc-700 transition-colors hover:border-cyan-500/40 hover:text-zinc-950 dark:border-[#27272A] dark:bg-[#111114] dark:text-zinc-300 dark:hover:border-cyan-500/40 dark:hover:text-white"
            >
              <Github className="h-3.5 w-3.5" />
              <span>GitHub</span>
            </a>

            <a
              href={CANDIDATE.contact.linkedin}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-lg border border-zinc-200 bg-white px-3 py-1.5 text-xs font-medium text-zinc-700 transition-colors hover:border-indigo-500/40 hover:text-zinc-950 dark:border-[#27272A] dark:bg-[#111114] dark:text-zinc-300 dark:hover:border-indigo-500/40 dark:hover:text-white"
            >
              <Linkedin className="h-3.5 w-3.5 text-indigo-500" />
              <span>LinkedIn</span>
            </a>

            <a
              href={`${CANDIDATE.contact.whatsapp}?text=${encodeURIComponent(
                'Hi Durga, I visited your portfolio and would like to connect.'
              )}`}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-lg border border-emerald-500/30 bg-emerald-500/10 px-3 py-1.5 text-xs font-medium text-emerald-700 transition-colors hover:bg-emerald-500/20 dark:text-emerald-300"
            >
              <MessageCircle className="h-3.5 w-3.5" />
              <span>WhatsApp</span>
            </a>

            <button
              type="button"
              onClick={onCopyEmail}
              className="inline-flex items-center gap-2 rounded-lg border border-zinc-200 bg-white px-3 py-1.5 font-mono text-xs text-zinc-700 transition-colors hover:border-cyan-500/40 hover:text-zinc-950 dark:border-[#27272A] dark:bg-[#111114] dark:text-zinc-300 dark:hover:border-cyan-500/40 dark:hover:text-white"
            >
              {copiedEmail ? (
                <>
                  <Check className="h-3.5 w-3.5 text-emerald-500" />
                  <span className="text-emerald-600 dark:text-emerald-400">Copied email</span>
                </>
              ) : (
                <>
                  <Copy className="h-3.5 w-3.5 text-cyan-600 dark:text-cyan-400" />
                  <span>{CANDIDATE.contact.email}</span>
                </>
              )}
            </button>
          </div>
        </motion.div>

        {/* Right column: Lightly Animated Portrait Card (replaces code table) */}
        <motion.div
          initial={shouldReduceMotion ? undefined : { opacity: 0, y: 16 }}
          animate={shouldReduceMotion ? undefined : { opacity: 1, y: 0 }}
          transition={{ duration: 0.45, delay: 0.1 }}
          className="lg:col-span-5"
        >
          <div className="relative overflow-hidden rounded-2xl border border-blue-200/80 bg-white/95 p-5 shadow-xl shadow-blue-950/5 backdrop-blur-sm dark:border-[#27272A] dark:bg-[#111114] dark:shadow-glow-cyan">
            {/* Subtle top bar */}
            <div className="flex items-center justify-between border-b border-blue-100 pb-3 dark:border-[#27272A]">
              <div className="flex items-center gap-2">
                <span className="h-2.5 w-2.5 rounded-full bg-sky-400" />
                <span className="font-mono text-xs font-medium text-zinc-700 dark:text-zinc-300">
                  durga@portfolio
                </span>
              </div>

              <button
                type="button"
                onClick={() => setTerminalOpen(true)}
                className="inline-flex items-center gap-1.5 rounded-lg border border-blue-200/80 bg-blue-50/60 px-2.5 py-1 font-mono text-[11px] font-medium text-blue-700 transition-colors hover:border-blue-400 hover:bg-blue-100/70 focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-500 dark:border-[#27272A] dark:bg-[#09090B] dark:text-cyan-400 dark:hover:border-cyan-500/50"
              >
                <Terminal className="h-3 w-3" />
                <span>CLI</span>
              </button>
            </div>

            {/* Lightly animated portrait */}
            <div className="relative mt-5 flex justify-center">
              <motion.div
                animate={
                  shouldReduceMotion
                    ? undefined
                    : { y: [0, -6, 0] }
                }
                transition={{
                  duration: 5.5,
                  repeat: Infinity,
                  ease: 'easeInOut',
                }}
                whileHover={shouldReduceMotion ? undefined : { scale: 1.02 }}
                className="relative w-full max-w-[300px]"
              >
                {/* Soft breathing blue/cyan aura */}
                <motion.div
                  aria-hidden="true"
                  animate={
                    shouldReduceMotion
                      ? undefined
                      : { opacity: [0.45, 0.8, 0.45], scale: [0.98, 1.02, 0.98] }
                  }
                  transition={{
                    duration: 4.5,
                    repeat: Infinity,
                    ease: 'easeInOut',
                  }}
                  className="absolute -inset-1.5 rounded-2xl bg-gradient-to-br from-sky-400/50 via-blue-500/40 to-indigo-500/50 blur-md"
                />

                <div className="relative overflow-hidden rounded-2xl border border-blue-200 bg-blue-50/40 shadow-md dark:border-[#27272A] dark:bg-[#09090B]">
                  <img
                    src={CANDIDATE.photoUrl}
                    alt={CANDIDATE.name}
                    className="aspect-[4/4.3] w-full object-cover object-top"
                  />
                </div>
              </motion.div>
            </div>

            {/* Minimal clean identity strip below portrait */}
            <div className="mt-5 flex flex-wrap items-center justify-between gap-2 border-t border-blue-100 pt-4 dark:border-[#27272A]">
              <div className="inline-flex items-center gap-1.5 text-xs font-medium text-zinc-700 dark:text-zinc-300">
                <GraduationCap className="h-3.5 w-3.5 text-blue-600 dark:text-cyan-400" />
                <span>{CANDIDATE.education.institution}</span>
              </div>
              <div className="inline-flex items-center gap-1.5 rounded-full border border-blue-200 bg-blue-50 px-2.5 py-0.5 font-mono text-[11px] font-medium text-blue-700 dark:border-cyan-500/30 dark:bg-cyan-500/10 dark:text-cyan-300">
                <Award className="h-3 w-3" />
                <span>{CANDIDATE.education.cgpaNumeric} CGPA</span>
              </div>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Optional Interactive CLI Modal */}
      <AnimatePresence>
        {terminalOpen && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label="Interactive Developer Terminal"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setTerminalOpen(false)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-zinc-950/60 px-4 backdrop-blur-sm"
          >
            <motion.div
              initial={shouldReduceMotion ? undefined : { opacity: 0, scale: 0.96, y: 10 }}
              animate={shouldReduceMotion ? undefined : { opacity: 1, scale: 1, y: 0 }}
              exit={shouldReduceMotion ? undefined : { opacity: 0, scale: 0.96, y: 10 }}
              transition={{ duration: 0.2 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-xl"
            >
              <button
                type="button"
                onClick={() => setTerminalOpen(false)}
                aria-label="Close developer terminal"
                className="mb-2 ml-auto flex items-center gap-1 rounded-lg border border-zinc-200 bg-white px-2.5 py-1 font-mono text-xs text-zinc-700 shadow-sm hover:bg-zinc-50 dark:border-[#27272A] dark:bg-[#111114] dark:text-zinc-300"
              >
                <X className="h-3.5 w-3.5" />
                <span>Close</span>
              </button>
              <DeveloperTerminal />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
