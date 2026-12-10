import { motion, useReducedMotion } from 'framer-motion';
import { Briefcase, GraduationCap, MapPin, ShieldCheck, Cpu } from 'lucide-react';
import { CANDIDATE, INTERNSHIPS } from '../data/portfolio';

export function ExperienceEducation() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section id="experience" className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
      <div className="mb-8">
        <p className="font-mono text-xs uppercase tracking-widest text-cyan-600 dark:text-cyan-400">
          02 / Trajectory
        </p>
        <h2 className="mt-1 font-display text-2xl font-semibold tracking-tight text-zinc-900 sm:text-3xl dark:text-zinc-100">
          Experience &amp; Education
        </h2>
      </div>

      <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
        {/* Left column: About Narrative + Education Card */}
        <div className="space-y-4 lg:col-span-5">
          <motion.div
            initial={shouldReduceMotion ? undefined : { opacity: 0, y: 14 }}
            whileInView={shouldReduceMotion ? undefined : { opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-40px' }}
            transition={{ duration: 0.35 }}
            className="rounded-2xl border border-zinc-200 bg-white p-6 dark:border-[#27272A] dark:bg-[#111114]"
          >
            <div className="mb-3 flex items-center gap-2 font-mono text-xs text-cyan-600 dark:text-cyan-400">
              <Cpu className="h-3.5 w-3.5" />
              <span>signal_to_intelligence.md</span>
            </div>
            <h3 className="font-display text-lg font-semibold text-zinc-900 dark:text-zinc-100">
              About Durga R
            </h3>
            <p className="mt-3 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
              {CANDIDATE.about}
            </p>
          </motion.div>

          <motion.div
            initial={shouldReduceMotion ? undefined : { opacity: 0, y: 14 }}
            whileInView={shouldReduceMotion ? undefined : { opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-40px' }}
            transition={{ duration: 0.35, delay: 0.08 }}
            className="relative overflow-hidden rounded-2xl border border-zinc-200 bg-white p-6 dark:border-[#27272A] dark:bg-[#111114]"
          >
            <div className="pointer-events-none absolute -right-10 -top-10 h-28 w-28 rounded-full bg-cyan-500/10 blur-2xl" />
            <div className="flex items-start justify-between gap-3">
              <div className="flex items-center gap-2.5">
                <div className="flex h-9 w-9 items-center justify-center rounded-xl border border-cyan-500/25 bg-cyan-500/10 text-cyan-600 dark:text-cyan-400">
                  <GraduationCap className="h-4 w-4" />
                </div>
                <div>
                  <span className="font-mono text-[11px] uppercase tracking-wider text-zinc-500">
                    Education
                  </span>
                  <h3 className="font-display text-base font-semibold text-zinc-900 dark:text-zinc-100">
                    {CANDIDATE.education.institution}
                  </h3>
                </div>
              </div>
              <span className="shrink-0 rounded-full border border-cyan-500/30 bg-cyan-500/10 px-2.5 py-0.5 font-mono text-xs font-medium text-cyan-700 dark:text-cyan-300">
                CGPA {CANDIDATE.education.cgpaNumeric}
              </span>
            </div>

            <p className="mt-3 text-sm font-medium text-zinc-800 dark:text-zinc-200">
              {CANDIDATE.education.degree}
            </p>
            <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-1.5 text-xs text-zinc-500 dark:text-zinc-400">
              <span className="inline-flex items-center gap-1">
                <MapPin className="h-3.5 w-3.5" />
                {CANDIDATE.education.location}
              </span>
              <span className="font-mono">CGPA: {CANDIDATE.education.cgpa}</span>
            </div>
          </motion.div>
        </div>

        {/* Right column: Vertical Internship Timeline with subtle glowing rail */}
        <div className="lg:col-span-7">
          <div className="rounded-2xl border border-zinc-200 bg-white p-6 dark:border-[#27272A] dark:bg-[#111114]">
            <div className="mb-6 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Briefcase className="h-4 w-4 text-indigo-600 dark:text-indigo-400" />
                <h3 className="font-display text-lg font-semibold text-zinc-900 dark:text-zinc-100">
                  Internship Timeline
                </h3>
              </div>
              <span className="font-mono text-xs text-zinc-500">2 roles completed</span>
            </div>

            <div className="relative pl-6">
              {/* Glowing vertical rail */}
              <div
                aria-hidden="true"
                className="absolute bottom-2 left-[9px] top-2 w-px bg-gradient-to-b from-cyan-500 via-indigo-500 to-zinc-300 dark:to-zinc-800"
              />

              <div className="space-y-7">
                {INTERNSHIPS.map((item, idx) => (
                  <motion.article
                    key={item.id}
                    initial={shouldReduceMotion ? undefined : { opacity: 0, x: -10 }}
                    whileInView={shouldReduceMotion ? undefined : { opacity: 1, x: 0 }}
                    viewport={{ once: true, margin: '-40px' }}
                    transition={{ duration: 0.35, delay: idx * 0.08 }}
                    className="relative rounded-xl border border-zinc-200/80 bg-zinc-50/70 p-5 transition-colors hover:border-zinc-300 dark:border-[#27272A] dark:bg-[#09090B]/60 dark:hover:border-zinc-700"
                  >
                    {/* Timeline node */}
                    <span
                      aria-hidden="true"
                      className={`absolute -left-[22px] top-6 flex h-3.5 w-3.5 items-center justify-center rounded-full ring-4 ring-white dark:ring-[#111114] ${
                        idx === 0
                          ? 'bg-cyan-500 shadow-[0_0_12px_rgba(6,182,212,0.8)]'
                          : 'bg-indigo-500 shadow-[0_0_12px_rgba(99,102,241,0.8)]'
                      }`}
                    />

                    <div className="flex flex-wrap items-start justify-between gap-2">
                      <div>
                        <h4 className="font-display text-base font-semibold text-zinc-900 dark:text-zinc-100">
                          {item.role}
                        </h4>
                        <p className="mt-0.5 flex items-center gap-1.5 text-sm font-medium text-cyan-700 dark:text-cyan-400">
                          {idx === 1 && <ShieldCheck className="h-3.5 w-3.5" />}
                          <span>{item.organization}</span>
                        </p>
                      </div>
                      {item.duration && (
                        <span className="rounded-md border border-zinc-200 bg-white px-2.5 py-0.5 font-mono text-xs text-zinc-600 dark:border-[#27272A] dark:bg-[#111114] dark:text-zinc-300">
                          {item.duration}
                        </span>
                      )}
                    </div>

                    <p className="mt-3 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
                      {item.description}
                    </p>

                    <div className="mt-4 flex flex-wrap gap-1.5">
                      {item.focusTags.map((tag) => (
                        <span
                          key={tag}
                          className="rounded-md border border-zinc-200 bg-white px-2 py-0.5 font-mono text-[11px] text-zinc-600 dark:border-[#27272A] dark:bg-[#111114] dark:text-zinc-300"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </motion.article>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
