import { motion, useReducedMotion } from 'framer-motion';
import { Award, Briefcase, FolderGit2, GraduationCap } from 'lucide-react';
import { BENTO_HIGHLIGHTS } from '../data/portfolio';

const ICONS = {
  cgpa: GraduationCap,
  internships: Briefcase,
  projects: FolderGit2,
  certification: Award,
} as const;

export function BentoOverview() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section id="overview" className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
      <div className="mb-6 flex items-end justify-between gap-4">
        <div>
          <p className="font-mono text-xs uppercase tracking-widest text-cyan-600 dark:text-cyan-400">
            01 / At a Glance
          </p>
          <h2 className="mt-1 font-display text-2xl font-semibold tracking-tight text-zinc-900 sm:text-3xl dark:text-zinc-100">
            Signal Snapshot
          </h2>
        </div>
        <span className="hidden font-mono text-xs text-zinc-500 sm:inline">
          verified_profile_metrics
        </span>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {BENTO_HIGHLIGHTS.map((item, idx) => {
          const Icon = ICONS[item.id];
          const isCyan = item.accent === 'cyan';

          return (
            <motion.div
              key={item.id}
              initial={shouldReduceMotion ? undefined : { opacity: 0, y: 14 }}
              whileInView={shouldReduceMotion ? undefined : { opacity: 1, y: 0 }}
              whileHover={shouldReduceMotion ? undefined : { y: -4 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.35, delay: idx * 0.06 }}
              className="group relative overflow-hidden rounded-2xl border border-zinc-200 bg-white p-5 transition-colors hover:border-cyan-500/40 dark:border-[#27272A] dark:bg-[#111114] dark:hover:border-cyan-500/40"
            >
              <div
                className={`pointer-events-none absolute -right-8 -top-8 h-24 w-24 rounded-full blur-2xl transition-opacity opacity-0 group-hover:opacity-100 ${
                  isCyan ? 'bg-cyan-500/20' : 'bg-indigo-500/20'
                }`}
              />
              <div className="flex items-center justify-between">
                <div
                  className={`flex h-9 w-9 items-center justify-center rounded-xl border ${
                    isCyan
                      ? 'border-cyan-500/25 bg-cyan-500/10 text-cyan-600 dark:text-cyan-400'
                      : 'border-indigo-500/25 bg-indigo-500/10 text-indigo-600 dark:text-indigo-400'
                  }`}
                >
                  <Icon className="h-4 w-4" />
                </div>
                <span className="font-mono text-[11px] text-zinc-400 dark:text-zinc-500">
                  0{idx + 1}
                </span>
              </div>

              <div className="mt-4">
                <p className="font-mono text-xl font-semibold tracking-tight text-zinc-950 dark:text-white">
                  {item.metric}
                </p>
                <p className="mt-1 text-sm font-medium text-zinc-800 dark:text-zinc-200">
                  {item.title}
                </p>
                <p className="mt-1.5 text-xs leading-relaxed text-zinc-600 dark:text-zinc-400">
                  {item.detail}
                </p>
              </div>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}
