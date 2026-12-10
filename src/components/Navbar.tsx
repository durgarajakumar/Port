import { useState, useEffect } from 'react';
import {
  Search,
  Sun,
  Moon,
  Download,
  Menu,
  X,
} from 'lucide-react';
import { CANDIDATE } from '../data/portfolio';

interface NavbarProps {
  theme: 'dark' | 'light';
  onToggleTheme: () => void;
  onOpenPalette: () => void;
}

const NAV_LINKS = [
  { label: 'Overview', href: '#overview' },
  { label: 'Experience', href: '#experience' },
  { label: 'Projects', href: '#projects' },
  { label: 'Skills', href: '#skills' },
  { label: 'Contact', href: '#contact' },
];

export function Navbar({ theme, onToggleTheme, onOpenPalette }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [isMac, setIsMac] = useState(false);

  useEffect(() => {
    setIsMac(navigator.platform.toUpperCase().includes('MAC'));
  }, []);

  return (
    <header className="sticky top-0 z-40 border-b border-blue-200/70 bg-white/85 backdrop-blur-xl dark:border-[#27272A]/80 dark:bg-[#09090B]/80">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6">
        {/* Brand mark */}
        <a
          href="#top"
          className="group flex items-center gap-2.5 focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-500 rounded-md"
        >
          <span className="flex h-8 w-8 items-center justify-center rounded-lg border border-zinc-300 bg-white font-display text-sm font-bold tracking-tight text-zinc-900 shadow-sm transition-colors group-hover:border-cyan-500/60 dark:border-[#27272A] dark:bg-[#111114] dark:text-zinc-100">
            {CANDIDATE.brandMark}
          </span>
          <span className="hidden font-mono text-xs text-zinc-500 sm:inline dark:text-zinc-400">
            durga.r<span className="text-cyan-600 dark:text-cyan-400">/ece-ai</span>
          </span>
        </a>

        {/* Desktop navigation */}
        <nav aria-label="Primary Navigation" className="hidden items-center gap-1 md:flex">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="rounded-lg px-3 py-1.5 text-sm font-medium text-zinc-600 transition-colors hover:bg-zinc-200/60 hover:text-zinc-950 focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-500 dark:text-zinc-400 dark:hover:bg-zinc-800/70 dark:hover:text-zinc-100"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Actions */}
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={onOpenPalette}
            aria-label="Open command palette"
            className="inline-flex items-center gap-2 rounded-lg border border-zinc-300 bg-white/90 px-2.5 py-1.5 text-xs font-medium text-zinc-600 transition-all hover:border-cyan-500/50 hover:text-zinc-900 focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-500 dark:border-[#27272A] dark:bg-[#111114] dark:text-zinc-400 dark:hover:border-cyan-500/40 dark:hover:text-zinc-100"
          >
            <Search className="h-3.5 w-3.5 text-cyan-600 dark:text-cyan-400" />
            <span className="hidden sm:inline">Search</span>
            <kbd className="rounded border border-zinc-300 bg-zinc-100 px-1.5 py-0.5 font-mono text-[10px] text-zinc-500 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-400">
              {isMac ? '⌘K' : 'Ctrl+K'}
            </kbd>
          </button>

          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} theme`}
            className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-zinc-300 bg-white/90 text-zinc-700 transition-colors hover:border-cyan-500/50 hover:text-zinc-950 focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-500 dark:border-[#27272A] dark:bg-[#111114] dark:text-zinc-300 dark:hover:border-cyan-500/40 dark:hover:text-white"
          >
            {theme === 'dark' ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
          </button>

          <a
            href={CANDIDATE.resumePath}
            download="Durga_R_Resume.pdf"
            className="hidden items-center gap-1.5 rounded-lg bg-zinc-900 px-3 py-1.5 text-xs font-medium text-white transition-all hover:bg-zinc-800 focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-500 sm:inline-flex dark:bg-zinc-100 dark:text-zinc-950 dark:hover:bg-white"
          >
            <Download className="h-3.5 w-3.5" />
            <span>Resume</span>
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-zinc-300 bg-white/90 text-zinc-700 md:hidden dark:border-[#27272A] dark:bg-[#111114] dark:text-zinc-300"
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {mobileOpen && (
        <div className="border-t border-zinc-200 bg-white px-4 py-3 md:hidden dark:border-[#27272A] dark:bg-[#09090B]">
          <nav aria-label="Mobile Navigation" className="flex flex-col gap-1">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="rounded-lg px-3 py-2 text-sm font-medium text-zinc-700 hover:bg-zinc-100 dark:text-zinc-300 dark:hover:bg-[#111114]"
              >
                {link.label}
              </a>
            ))}
            <a
              href={CANDIDATE.resumePath}
              download="Durga_R_Resume.pdf"
              onClick={() => setMobileOpen(false)}
              className="mt-2 inline-flex items-center justify-center gap-2 rounded-lg bg-zinc-900 px-3 py-2 text-sm font-medium text-white dark:bg-zinc-100 dark:text-zinc-950"
            >
              <Download className="h-4 w-4" />
              <span>Download Resume</span>
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}
