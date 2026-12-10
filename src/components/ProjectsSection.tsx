import { motion, useReducedMotion } from 'framer-motion';
import {
  ArrowUpRight,
  FilterX,
  Github,
  Layers,
  Shield,
  Tag,
} from 'lucide-react';
import {
  PROJECT_CATEGORIES,
  PROJECTS,
  ProjectCategory,
  ProjectItem,
} from '../data/portfolio';
import { PhishingDemo } from './PhishingDemo';

interface ProjectsSectionProps {
  activeCategory: ProjectCategory;
  onSelectCategory: (category: ProjectCategory) => void;
  activeSkill: string | null;
  onSelectSkill: (skill: string | null) => void;
}

function projectMatchesSkill(project: ProjectItem, skill: string | null): boolean {
  if (!skill) return true;
  const normalized = skill.toLowerCase();
  return (
    project.tags.some((t) => t.toLowerCase() === normalized) ||
    project.relatedSkills.some((s) => s.toLowerCase() === normalized)
  );
}

export function ProjectsSection({
  activeCategory,
  onSelectCategory,
  activeSkill,
  onSelectSkill,
}: ProjectsSectionProps) {
  const shouldReduceMotion = useReducedMotion();

  const filteredProjects = PROJECTS.filter((project) => {
    const matchesCategory =
      activeCategory === 'All' || project.category === activeCategory;
    const matchesSkill = projectMatchesSkill(project, activeSkill);
    return matchesCategory && matchesSkill;
  });

  const featuredProject = filteredProjects.find((p) => p.featured);
  const gridProjects = filteredProjects.filter((p) => !p.featured);

  return (
    <section id="projects" className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
      {/* Header + Category Filter Pills */}
      <div className="mb-8 flex flex-col justify-between gap-4 md:flex-row md:items-end">
        <div>
          <p className="font-mono text-xs uppercase tracking-widest text-cyan-600 dark:text-cyan-400">
            03 / Proof of Work
          </p>
          <h2 className="mt-1 font-display text-2xl font-semibold tracking-tight text-zinc-900 sm:text-3xl dark:text-zinc-100">
            Projects Showcase
          </h2>
        </div>

        <div
          role="tablist"
          aria-label="Filter projects by category"
          className="flex flex-wrap items-center gap-1.5"
        >
          {PROJECT_CATEGORIES.map((category) => {
            const isActive = activeCategory === category;
            return (
              <button
                key={category}
                role="tab"
                aria-selected={isActive}
                type="button"
                onClick={() => onSelectCategory(category)}
                className={`rounded-lg border px-3 py-1.5 font-mono text-xs transition-all ${
                  isActive
                    ? 'border-cyan-500/60 bg-cyan-500/15 font-medium text-cyan-700 dark:text-cyan-300'
                    : 'border-zinc-200 bg-white text-zinc-600 hover:border-zinc-300 hover:text-zinc-900 dark:border-[#27272A] dark:bg-[#111114] dark:text-zinc-400 dark:hover:border-zinc-700 dark:hover:text-zinc-200'
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>
      </div>

      {/* Active skill filter banner */}
      {activeSkill && (
        <div className="mb-6 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-indigo-500/30 bg-indigo-500/10 px-4 py-2.5 text-xs">
          <div className="flex items-center gap-2 text-indigo-800 dark:text-indigo-200">
            <Tag className="h-3.5 w-3.5 text-indigo-500" />
            <span>
              Filtering projects matching skill:{' '}
              <strong className="font-mono">{activeSkill}</strong> ({filteredProjects.length}{' '}
              {filteredProjects.length === 1 ? 'project' : 'projects'})
            </span>
          </div>
          <button
            type="button"
            onClick={() => {
              onSelectSkill(null);
              onSelectCategory('All');
            }}
            className="inline-flex items-center gap-1.5 rounded-md border border-indigo-500/30 bg-white px-2.5 py-1 font-mono text-[11px] font-medium text-indigo-700 hover:bg-indigo-50 dark:bg-[#111114] dark:text-indigo-300 dark:hover:bg-zinc-900"
          >
            <FilterX className="h-3 w-3" />
            <span>Clear filter</span>
          </button>
        </div>
      )}

      {/* Empty state if active skill/category combo has no tagged GitHub projects */}
      {filteredProjects.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-zinc-300 bg-white/70 p-8 text-center dark:border-[#27272A] dark:bg-[#111114]/70">
          <p className="font-display text-base font-medium text-zinc-900 dark:text-zinc-100">
            No GitHub projects currently tagged under{' '}
            <span className="font-mono text-cyan-600 dark:text-cyan-400">
              {activeSkill ?? activeCategory}
            </span>
            .
          </p>
          <p className="mt-1.5 text-sm text-zinc-600 dark:text-zinc-400">
            {activeSkill
              ? `${activeSkill} is part of Durga's core technical foundation and coursework.`
              : 'Try switching back to All projects.'}
          </p>
          <button
            type="button"
            onClick={() => {
              onSelectSkill(null);
              onSelectCategory('All');
            }}
            className="mt-4 inline-flex items-center gap-1.5 rounded-lg bg-zinc-900 px-4 py-2 font-mono text-xs font-medium text-white dark:bg-zinc-100 dark:text-zinc-950"
          >
            <FilterX className="h-3.5 w-3.5" />
            <span>Reset Filters</span>
          </button>
        </div>
      ) : (
        <div className="space-y-5">
          {/* Featured Full-Width Card: Phishing URL Awareness Checker */}
          {featuredProject && (
            <motion.article
              layout={!shouldReduceMotion}
              initial={shouldReduceMotion ? undefined : { opacity: 0, y: 14 }}
              whileInView={shouldReduceMotion ? undefined : { opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.35 }}
              className="relative overflow-hidden rounded-2xl border border-cyan-500/30 bg-white p-6 shadow-sm dark:border-cyan-500/25 dark:bg-[#111114] dark:shadow-glow-cyan"
            >
              <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-start">
                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="inline-flex items-center gap-1.5 rounded-full border border-cyan-500/30 bg-cyan-500/10 px-2.5 py-0.5 font-mono text-[11px] font-medium text-cyan-700 dark:text-cyan-300">
                      <Shield className="h-3 w-3" />
                      Featured Project · Interactive Demo
                    </span>
                    <span className="font-mono text-xs text-zinc-500">
                      {featuredProject.category}
                    </span>
                  </div>

                  <h3 className="mt-3 font-display text-xl font-semibold tracking-tight text-zinc-950 sm:text-2xl dark:text-white">
                    {featuredProject.title}
                  </h3>
                  <p className="mt-2 max-w-2xl text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
                    {featuredProject.description}
                  </p>
                </div>

                <a
                  href={featuredProject.repoUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex shrink-0 items-center gap-1.5 rounded-xl border border-zinc-200 bg-zinc-50 px-3.5 py-2 font-mono text-xs font-medium text-zinc-800 transition-colors hover:border-cyan-500/50 hover:text-cyan-700 dark:border-[#27272A] dark:bg-[#09090B] dark:text-zinc-200 dark:hover:border-cyan-500/50 dark:hover:text-cyan-300"
                >
                  <Github className="h-3.5 w-3.5" />
                  <span>View Source</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              </div>

              <div className="mt-4 flex flex-wrap gap-1.5">
                {featuredProject.tags.map((tag) => (
                  <button
                    key={tag}
                    type="button"
                    onClick={() => onSelectSkill(activeSkill === tag ? null : tag)}
                    className={`rounded-md border px-2.5 py-0.5 font-mono text-[11px] transition-colors ${
                      activeSkill === tag
                        ? 'border-cyan-500 bg-cyan-500/15 text-cyan-700 dark:text-cyan-300'
                        : 'border-zinc-200 bg-zinc-50 text-zinc-700 hover:border-cyan-500/40 dark:border-[#27272A] dark:bg-[#09090B] dark:text-zinc-300'
                    }`}
                  >
                    {tag}
                  </button>
                ))}
              </div>

              {/* Embedded Interactive Phishing URL Analyzer */}
              <PhishingDemo />
            </motion.article>
          )}

          {/* Responsive Bento Grid for remaining 4 projects */}
          {gridProjects.length > 0 && (
            <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
              {gridProjects.map((project, idx) => (
                <motion.article
                  key={project.id}
                  layout={!shouldReduceMotion}
                  initial={shouldReduceMotion ? undefined : { opacity: 0, y: 14 }}
                  whileInView={shouldReduceMotion ? undefined : { opacity: 1, y: 0 }}
                  whileHover={shouldReduceMotion ? undefined : { y: -4 }}
                  viewport={{ once: true, margin: '-40px' }}
                  transition={{ duration: 0.35, delay: idx * 0.05 }}
                  className="group flex flex-col justify-between rounded-2xl border border-zinc-200 bg-white p-6 transition-colors hover:border-cyan-500/40 dark:border-[#27272A] dark:bg-[#111114] dark:hover:border-cyan-500/40"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="inline-flex items-center gap-1.5 font-mono text-[11px] text-indigo-600 dark:text-indigo-400">
                        <Layers className="h-3.5 w-3.5" />
                        <span>{project.category}</span>
                      </span>
                      <a
                        href={project.repoUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1 font-mono text-xs text-zinc-500 transition-colors hover:text-cyan-600 dark:text-zinc-400 dark:hover:text-cyan-400"
                      >
                        <Github className="h-3.5 w-3.5" />
                        <span>View Source</span>
                        <ArrowUpRight className="h-3 w-3" />
                      </a>
                    </div>

                    <h3 className="mt-3 font-display text-lg font-semibold text-zinc-900 transition-colors group-hover:text-cyan-700 dark:text-zinc-100 dark:group-hover:text-cyan-300">
                      {project.title}
                    </h3>

                    <p className="mt-2 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
                      {project.description}
                    </p>
                  </div>

                  <div className="mt-5 flex flex-wrap gap-1.5 border-t border-zinc-100 pt-4 dark:border-[#27272A]/80">
                    {project.tags.map((tag) => (
                      <button
                        key={tag}
                        type="button"
                        onClick={() => onSelectSkill(activeSkill === tag ? null : tag)}
                        className={`rounded-md border px-2.5 py-0.5 font-mono text-[11px] transition-colors ${
                          activeSkill === tag
                            ? 'border-cyan-500 bg-cyan-500/15 text-cyan-700 dark:text-cyan-300'
                            : 'border-zinc-200 bg-zinc-50 text-zinc-700 hover:border-cyan-500/40 dark:border-[#27272A] dark:bg-[#09090B] dark:text-zinc-300'
                        }`}
                      >
                        {tag}
                      </button>
                    ))}
                  </div>
                </motion.article>
              ))}
            </div>
          )}
        </div>
      )}
    </section>
  );
}
