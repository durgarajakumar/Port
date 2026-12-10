import { useCallback, useEffect, useState } from 'react';
import { AnimatePresence, MotionConfig, motion } from 'framer-motion';
import { CheckCircle2 } from 'lucide-react';
import { CANDIDATE, ProjectCategory } from './data/portfolio';
import { SignalBackdrop } from './components/SignalBackdrop';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { BentoOverview } from './components/BentoOverview';
import { ExperienceEducation } from './components/ExperienceEducation';
import { ProjectsSection } from './components/ProjectsSection';
import { SkillsCertification } from './components/SkillsCertification';
import { ContactFooter } from './components/ContactFooter';
import { CommandPalette } from './components/CommandPalette';

export function App() {
  const [theme, setTheme] = useState<'dark' | 'light'>(() => {
    if (typeof window !== 'undefined') {
      const saved = window.localStorage.getItem('portfolio-theme-v2');
      if (saved === 'light' || saved === 'dark') return saved;
    }
    return 'light';
  });

  const [paletteOpen, setPaletteOpen] = useState(false);
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const [activeCategory, setActiveCategory] = useState<ProjectCategory>('All');
  const [activeSkill, setActiveSkill] = useState<string | null>(null);

  // Sync theme class on <html>
  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    window.localStorage.setItem('portfolio-theme-v2', theme);
  }, [theme]);

  // Global Cmd+K / Ctrl+K shortcut for Command Palette
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setPaletteOpen((prev) => !prev);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  // Toast auto-dismiss
  useEffect(() => {
    if (!toastMessage) return;
    const timer = window.setTimeout(() => setToastMessage(null), 2600);
    return () => window.clearTimeout(timer);
  }, [toastMessage]);

  const showToast = useCallback((msg: string) => {
    setToastMessage(msg);
  }, []);

  const handleToggleTheme = useCallback(() => {
    setTheme((prev) => {
      const next = prev === 'dark' ? 'light' : 'dark';
      showToast(`Switched to ${next} theme`);
      return next;
    });
  }, [showToast]);

  const handleCopyEmail = useCallback(async () => {
    try {
      await navigator.clipboard.writeText(CANDIDATE.contact.email);
      setCopiedEmail(true);
      showToast(`Copied ${CANDIDATE.contact.email}`);
      window.setTimeout(() => setCopiedEmail(false), 2200);
    } catch {
      showToast(`Email: ${CANDIDATE.contact.email}`);
    }
  }, [showToast]);

  const handleNavigate = useCallback((sectionId: string) => {
    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, []);

  const handleSelectSkillAndFilter = useCallback(
    (skill: string) => {
      setActiveCategory('All');
      setActiveSkill((prev) => {
        const next = prev?.toLowerCase() === skill.toLowerCase() ? null : skill;
        if (next) {
          showToast(`Filtered projects by "${next}"`);
          const el = document.getElementById('projects');
          if (el) {
            el.scrollIntoView({ behavior: 'smooth', block: 'start' });
          }
        } else {
          showToast('Cleared skill filter');
        }
        return next;
      });
    },
    [showToast]
  );

  return (
    <MotionConfig reducedMotion="user">
      <div className="relative min-h-screen text-zinc-900 dark:text-zinc-100">
        <SignalBackdrop />

        <Navbar
          theme={theme}
          onToggleTheme={handleToggleTheme}
          onOpenPalette={() => setPaletteOpen(true)}
        />

        <main>
          <Hero copiedEmail={copiedEmail} onCopyEmail={handleCopyEmail} />
          <BentoOverview />
          <ExperienceEducation />
          <ProjectsSection
            activeCategory={activeCategory}
            onSelectCategory={setActiveCategory}
            activeSkill={activeSkill}
            onSelectSkill={setActiveSkill}
          />
          <SkillsCertification
            activeSkill={activeSkill}
            onSelectSkillAndFilter={handleSelectSkillAndFilter}
          />
          <ContactFooter copiedEmail={copiedEmail} onCopyEmail={handleCopyEmail} />
        </main>

        <CommandPalette
          open={paletteOpen}
          onClose={() => setPaletteOpen(false)}
          theme={theme}
          onToggleTheme={handleToggleTheme}
          onCopyEmail={handleCopyEmail}
          onNavigate={handleNavigate}
        />

        {/* Toast notification */}
        <AnimatePresence>
          {toastMessage && (
            <motion.div
              role="status"
              aria-live="polite"
              initial={{ opacity: 0, y: 16, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 12, scale: 0.96 }}
              transition={{ duration: 0.2 }}
              className="fixed bottom-5 right-5 z-50 flex items-center gap-2 rounded-xl border border-zinc-200 bg-white px-4 py-2.5 font-mono text-xs font-medium text-zinc-900 shadow-lg dark:border-[#27272A] dark:bg-[#111114] dark:text-zinc-100"
            >
              <CheckCircle2 className="h-4 w-4 text-cyan-500" />
              <span>{toastMessage}</span>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </MotionConfig>
  );
}

export default App;
