import { motion, useReducedMotion } from 'framer-motion';
import { Award, ArrowUpRight, CheckCircle2, Sparkles } from 'lucide-react';
import { CANDIDATE, PROJECTS, SKILL_GROUPS } from '../data/portfolio';

interface SkillsCertificationProps {
  activeSkill: string | null;
  onSelectSkillAndFilter: (skill: string) => void;
}

function countProjectsForSkill(skill: string): number {
  const norm = skill.toLowerCase();
  return PROJECTS.filter(
    (p) =>
      p.tags.some((t) => t.toLowerCase() === norm) ||
      p.relatedSkills.some((s) => s.toLowerCase() === norm)
  ).length;
}

export function SkillsCertification({
  activeSkill,
  onSelectSkillAndFilter,
}: SkillsCertificationProps) {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section id="skills" className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
      <div className="mb-8 flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
        <div>
          <p className="font-mono text-xs uppercase tracking-widest text-cyan-600 dark:text-cyan-400">
            04 / Capabilities &amp; Credentials
          </p>
          <h2 className="mt-1 font-display text-2xl font-semibold tracking-tight text-zinc-900 sm:text-3xl dark:text-zinc-100">
            Technical Skills &amp; Certification
          </h2>
        </div>
        <p className="font-mono text-xs text-zinc-500 dark:text-zinc-400">
          Click any skill chip to filter matching projects
        </p>
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        {/* Interactive Skill Matrix (no fake percentage bars) */}
        <motion.div
          initial={shouldReduceMotion ? undefined : { opacity: 0, y: 14 }}
          whileInView={shouldReduceMotion ? undefined : { opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-40px' }}
          transition={{ duration: 0.35 }}
          className="rounded-2xl border border-zinc-200 bg-white p-6 lg:col-span-8 dark:border-[#27272A] dark:bg-[#111114]"
        >
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
            {SKILL_GROUPS.map((group) => (
              <div
                key={group.id}
                className="rounded-xl border border-zinc-200/80 bg-zinc-50/70 p-4 dark:border-[#27272A] dark:bg-[#09090B]/60"
              >
                <h3 className="font-mono text-xs font-semibold uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
                  {group.label}
                </h3>

                <div className="mt-3 flex flex-wrap gap-2">
                  {group.skills.map((skill) => {
                    const matchCount = countProjectsForSkill(skill);
                    const isActive = activeSkill?.toLowerCase() === skill.toLowerCase();

                    return (
                      <motion.button
                        key={skill}
                        type="button"
                        whileHover={shouldReduceMotion ? undefined : { y: -2, scale: 1.03 }}
                        whileTap={shouldReduceMotion ? undefined : { scale: 0.97 }}
                        onClick={() => onSelectSkillAndFilter(skill)}
                        title={
                          matchCount > 0
                            ? `Filter ${matchCount} matching project(s)`
                            : `Inspect projects for ${skill}`
                        }
                        className={`inline-flex items-center gap-1.5 rounded-lg border px-2.5 py-1.5 font-mono text-xs transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-500 ${
                          isActive
                            ? 'border-cyan-500 bg-cyan-500/15 font-medium text-cyan-700 shadow-sm dark:text-cyan-300'
                            : 'border-zinc-200 bg-white text-zinc-800 hover:border-cyan-500/50 hover:text-cyan-700 dark:border-[#27272A] dark:bg-[#111114] dark:text-zinc-200 dark:hover:border-cyan-500/50 dark:hover:text-cyan-300'
                        }`}
                      >
                        <span>{skill}</span>
                        {matchCount > 0 && (
                          <span
                            className={`rounded px-1 text-[10px] ${
                              isActive
                                ? 'bg-cyan-500/20 text-cyan-800 dark:text-cyan-200'
                                : 'bg-zinc-100 text-zinc-500 dark:bg-zinc-800 dark:text-zinc-400'
                            }`}
                          >
                            {matchCount}
                          </span>
                        )}
                      </motion.button>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Dedicated NPTEL Elite Certificate Highlight Card */}
        <motion.div
          initial={shouldReduceMotion ? undefined : { opacity: 0, y: 14 }}
          whileInView={shouldReduceMotion ? undefined : { opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-40px' }}
          transition={{ duration: 0.35, delay: 0.08 }}
          className="relative flex flex-col justify-between overflow-hidden rounded-2xl border border-indigo-500/30 bg-white p-6 lg:col-span-4 dark:border-indigo-500/30 dark:bg-[#111114] dark:shadow-glow-indigo"
        >
          <div className="pointer-events-none absolute -right-12 -top-12 h-36 w-36 rounded-full bg-indigo-500/15 blur-2xl" />

          <div>
            <div className="inline-flex items-center gap-1.5 rounded-full border border-indigo-500/30 bg-indigo-500/10 px-3 py-1 font-mono text-[11px] font-medium text-indigo-700 dark:text-indigo-300">
              <Sparkles className="h-3 w-3" />
              <span>{CANDIDATE.certification.badgeLabel}</span>
            </div>

            <div className="mt-5 flex h-11 w-11 items-center justify-center rounded-xl border border-indigo-500/25 bg-indigo-500/10 text-indigo-600 dark:text-indigo-400">
              <Award className="h-5 w-5" />
            </div>

            <p className="mt-4 font-mono text-xs uppercase tracking-wider text-zinc-500">
              Verified Certification
            </p>
            <h3 className="mt-1 font-display text-xl font-semibold text-zinc-950 dark:text-white">
              {CANDIDATE.certification.title}
            </h3>
            <p className="mt-1 font-mono text-sm font-medium text-indigo-600 dark:text-indigo-400">
              Issued by {CANDIDATE.certification.issuer}
            </p>
          </div>

          <div className="mt-6 space-y-3 border-t border-zinc-200 pt-4 dark:border-[#27272A]">
            <div className="flex items-center gap-2 text-xs text-zinc-600 dark:text-zinc-400">
              <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-500" />
              <span>Core Python fluency validated through NPTEL Elite coursework</span>
            </div>

            <button
              type="button"
              onClick={() => onSelectSkillAndFilter('Python')}
              className="inline-flex w-full items-center justify-between rounded-xl border border-zinc-200 bg-zinc-50 px-3.5 py-2 font-mono text-xs font-medium text-zinc-800 transition-colors hover:border-indigo-500/50 hover:text-indigo-700 dark:border-[#27272A] dark:bg-[#09090B] dark:text-zinc-200 dark:hover:border-indigo-500/50 dark:hover:text-indigo-300"
            >
              <span>Filter Python projects</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </button>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
