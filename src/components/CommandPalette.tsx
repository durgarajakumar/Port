import { useEffect, useMemo, useRef, useState } from 'react';
import {
  Copy,
  Download,
  ExternalLink,
  Hash,
  MessageCircle,
  Moon,
  Search,
  Shield,
  Sun,
  X,
} from 'lucide-react';
import { CANDIDATE } from '../data/portfolio';

interface CommandPaletteProps {
  open: boolean;
  onClose: () => void;
  theme: 'dark' | 'light';
  onToggleTheme: () => void;
  onCopyEmail: () => void;
  onNavigate: (sectionId: string) => void;
}

interface PaletteItem {
  id: string;
  label: string;
  group: 'Navigation' | 'Actions' | 'External';
  keywords: string;
  shortcut?: string;
  icon: typeof Hash;
  onSelect: () => void;
}

export function CommandPalette({
  open,
  onClose,
  theme,
  onToggleTheme,
  onCopyEmail,
  onNavigate,
}: CommandPaletteProps) {
  const [query, setQuery] = useState('');
  const [selectedIndex, setSelectedIndex] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);

  const items: PaletteItem[] = useMemo(
    () => [
      {
        id: 'nav-overview',
        label: 'Jump to Overview',
        group: 'Navigation',
        keywords: 'overview summary cgpa glance',
        icon: Hash,
        onSelect: () => {
          onNavigate('overview');
          onClose();
        },
      },
      {
        id: 'nav-experience',
        label: 'Jump to Experience & Education',
        group: 'Navigation',
        keywords: 'experience education internships panimalar skillnexis ewb',
        icon: Hash,
        onSelect: () => {
          onNavigate('experience');
          onClose();
        },
      },
      {
        id: 'nav-projects',
        label: 'Jump to Projects Showcase',
        group: 'Navigation',
        keywords: 'projects phishing house price customer titanic iris',
        icon: Hash,
        onSelect: () => {
          onNavigate('projects');
          onClose();
        },
      },
      {
        id: 'nav-phishing',
        label: 'Launch Phishing URL Awareness Checker',
        group: 'Navigation',
        keywords: 'phishing url security demo checker',
        icon: Shield,
        onSelect: () => {
          onNavigate('projects');
          onClose();
        },
      },
      {
        id: 'nav-skills',
        label: 'Jump to Skills & Certification',
        group: 'Navigation',
        keywords: 'skills java python sql c nptel certification',
        icon: Hash,
        onSelect: () => {
          onNavigate('skills');
          onClose();
        },
      },
      {
        id: 'nav-contact',
        label: 'Jump to Contact',
        group: 'Navigation',
        keywords: 'contact email phone message',
        icon: Hash,
        onSelect: () => {
          onNavigate('contact');
          onClose();
        },
      },
      {
        id: 'act-email',
        label: `Copy Email (${CANDIDATE.contact.email})`,
        group: 'Actions',
        keywords: 'copy email mail gmail',
        icon: Copy,
        onSelect: () => {
          onCopyEmail();
          onClose();
        },
      },
      {
        id: 'act-theme',
        label: `Switch to ${theme === 'dark' ? 'Light' : 'Dark'} Theme`,
        group: 'Actions',
        keywords: 'theme dark light mode toggle',
        icon: theme === 'dark' ? Sun : Moon,
        onSelect: () => {
          onToggleTheme();
          onClose();
        },
      },
      {
        id: 'act-resume',
        label: 'Download Resume (PDF)',
        group: 'Actions',
        keywords: 'resume cv pdf download',
        icon: Download,
        onSelect: () => {
          const a = document.createElement('a');
          a.href = CANDIDATE.resumePath;
          a.download = 'Durga_R_Resume.pdf';
          a.click();
          onClose();
        },
      },
      {
        id: 'ext-whatsapp',
        label: `Message on WhatsApp (${CANDIDATE.contact.phone})`,
        group: 'External',
        keywords: 'whatsapp message chat phone mobile',
        icon: MessageCircle,
        onSelect: () => {
          window.open(
            `${CANDIDATE.contact.whatsapp}?text=${encodeURIComponent(
              'Hi Durga, I visited your portfolio and would like to connect.'
            )}`,
            '_blank',
            'noopener,noreferrer'
          );
          onClose();
        },
      },
      {
        id: 'ext-github',
        label: 'Open GitHub Profile',
        group: 'External',
        keywords: 'github code repositories durgarajakumar',
        icon: ExternalLink,
        onSelect: () => {
          window.open(CANDIDATE.contact.github, '_blank', 'noopener,noreferrer');
          onClose();
        },
      },
      {
        id: 'ext-linkedin',
        label: 'Open LinkedIn Profile',
        group: 'External',
        keywords: 'linkedin profile social network',
        icon: ExternalLink,
        onSelect: () => {
          window.open(CANDIDATE.contact.linkedin, '_blank', 'noopener,noreferrer');
          onClose();
        },
      },
    ],
    [onClose, onCopyEmail, onNavigate, onToggleTheme, theme]
  );

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return items;
    return items.filter(
      (item) =>
        item.label.toLowerCase().includes(q) ||
        item.keywords.toLowerCase().includes(q) ||
        item.group.toLowerCase().includes(q)
    );
  }, [items, query]);

  useEffect(() => {
    if (open) {
      setQuery('');
      setSelectedIndex(0);
      setTimeout(() => inputRef.current?.focus(), 10);
    }
  }, [open]);

  useEffect(() => {
    if (selectedIndex >= filtered.length) {
      setSelectedIndex(0);
    }
  }, [filtered.length, selectedIndex]);

  useEffect(() => {
    if (!open) return;
    const handleKey = (e: globalThis.KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        onClose();
      } else if (e.key === 'ArrowDown') {
        e.preventDefault();
        setSelectedIndex((prev) => (filtered.length === 0 ? 0 : (prev + 1) % filtered.length));
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        setSelectedIndex((prev) =>
          filtered.length === 0 ? 0 : (prev - 1 + filtered.length) % filtered.length
        );
      } else if (e.key === 'Enter' && filtered[selectedIndex]) {
        e.preventDefault();
        filtered[selectedIndex].onSelect();
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [filtered, onClose, open, selectedIndex]);

  if (!open) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Command Palette"
      className="fixed inset-0 z-50 flex items-start justify-center bg-zinc-950/60 px-4 pt-20 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-lg overflow-hidden rounded-2xl border border-zinc-200 bg-white shadow-2xl dark:border-[#27272A] dark:bg-[#111114]"
      >
        {/* Search bar */}
        <div className="flex items-center gap-2.5 border-b border-zinc-200 px-4 py-3 dark:border-[#27272A]">
          <Search className="h-4 w-4 shrink-0 text-cyan-600 dark:text-cyan-400" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setSelectedIndex(0);
            }}
            placeholder="Type a command or jump to a section..."
            aria-label="Command palette search"
            className="w-full bg-transparent text-sm text-zinc-900 placeholder-zinc-400 focus:outline-none dark:text-zinc-100 dark:placeholder-zinc-500"
          />
          <button
            type="button"
            onClick={onClose}
            aria-label="Close command palette"
            className="rounded-md p-1 text-zinc-400 hover:bg-zinc-100 hover:text-zinc-700 dark:hover:bg-zinc-800 dark:hover:text-zinc-200"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Results */}
        <div className="custom-scrollbar max-h-80 overflow-y-auto p-2">
          {filtered.length === 0 ? (
            <p className="px-3 py-8 text-center font-mono text-xs text-zinc-500">
              No matching commands found.
            </p>
          ) : (
            <ul className="space-y-1">
              {filtered.map((item, idx) => {
                const Icon = item.icon;
                const isSelected = idx === selectedIndex;

                return (
                  <li key={item.id}>
                    <button
                      type="button"
                      onMouseEnter={() => setSelectedIndex(idx)}
                      onClick={item.onSelect}
                      className={`flex w-full items-center justify-between rounded-xl px-3 py-2.5 text-left text-sm transition-colors ${
                        isSelected
                          ? 'bg-cyan-500/15 text-cyan-700 dark:text-cyan-300'
                          : 'text-zinc-700 hover:bg-zinc-100 dark:text-zinc-300 dark:hover:bg-zinc-800/60'
                      }`}
                    >
                      <span className="flex items-center gap-2.5">
                        <Icon className="h-4 w-4 shrink-0 opacity-80" />
                        <span>{item.label}</span>
                      </span>
                      <span className="font-mono text-[10px] uppercase tracking-wider text-zinc-400">
                        {item.group}
                      </span>
                    </button>
                  </li>
                );
              })}
            </ul>
          )}
        </div>

        {/* Footer hints */}
        <div className="flex items-center justify-between border-t border-zinc-200 bg-zinc-50 px-4 py-2 font-mono text-[11px] text-zinc-500 dark:border-[#27272A] dark:bg-[#09090B]">
          <span>↑↓ navigate · ↵ select</span>
          <span>esc close</span>
        </div>
      </div>
    </div>
  );
}
