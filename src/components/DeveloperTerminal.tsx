import { useState, useRef, useEffect, FormEvent, KeyboardEvent } from 'react';
import { Terminal, User, RotateCcw, CornerDownLeft } from 'lucide-react';
import { CANDIDATE, INTERNSHIPS, PROJECTS, SKILL_GROUPS } from '../data/portfolio';

interface TerminalEntry {
  id: number;
  command: string;
  lines: { text: string; tone?: 'muted' | 'cyan' | 'indigo' | 'default' | 'error' }[];
}

const QUICK_COMMANDS = [
  'whoami',
  'education',
  'skills',
  'internships',
  'projects',
  'contact',
] as const;

function buildCommandOutput(rawCmd: string): TerminalEntry['lines'] {
  const cmd = rawCmd.trim().toLowerCase();

  switch (cmd) {
    case 'whoami':
      return [
        { text: `${CANDIDATE.name} — ${CANDIDATE.headline}`, tone: 'cyan' },
        { text: `Location : ${CANDIDATE.location}`, tone: 'default' },
        { text: `Status   : ${CANDIDATE.statusBadge}`, tone: 'indigo' },
        { text: `Cert     : ${CANDIDATE.certification.title} (${CANDIDATE.certification.issuer})`, tone: 'default' },
      ];

    case 'education':
      return [
        { text: CANDIDATE.education.institution, tone: 'cyan' },
        { text: CANDIDATE.education.degree, tone: 'default' },
        { text: `CGPA     : ${CANDIDATE.education.cgpa}`, tone: 'indigo' },
        { text: `Location : ${CANDIDATE.education.location}`, tone: 'muted' },
      ];

    case 'skills':
      return SKILL_GROUPS.map((group) => ({
        text: `${group.label.padEnd(27, ' ')}: ${group.skills.join(', ')}`,
        tone: group.id === 'languages' || group.id === 'ml-data' ? 'cyan' : 'default',
      }));

    case 'internships':
      return INTERNSHIPS.flatMap((intern, idx) => [
        {
          text: `[${idx + 1}] ${intern.role} — ${intern.organization}${intern.duration ? ` (${intern.duration})` : ''}`,
          tone: 'cyan' as const,
        },
        { text: `    ${intern.description}`, tone: 'muted' as const },
      ]);

    case 'projects':
      return PROJECTS.map((proj, idx) => ({
        text: `[${idx + 1}] ${proj.title} [${proj.tags.join(' / ')}]`,
        tone: proj.featured ? 'indigo' : 'default',
      }));

    case 'contact':
      return [
        { text: `Email    : ${CANDIDATE.contact.email}`, tone: 'cyan' },
        { text: `Phone    : ${CANDIDATE.contact.phone}`, tone: 'default' },
        { text: `GitHub   : ${CANDIDATE.contact.github}`, tone: 'indigo' },
        { text: `LinkedIn : ${CANDIDATE.contact.linkedin}`, tone: 'default' },
      ];

    case 'help':
      return [
        {
          text: `Available commands: ${QUICK_COMMANDS.join(', ')}, help, clear`,
          tone: 'cyan',
        },
      ];

    default:
      return [
        {
          text: `command not found: "${cmd}". Try one of: ${QUICK_COMMANDS.join(', ')}, help, clear`,
          tone: 'error',
        },
      ];
  }
}

export function DeveloperTerminal() {
  const [mode, setMode] = useState<'terminal' | 'profile'>('terminal');
  const [input, setInput] = useState('');
  const [history, setHistory] = useState<TerminalEntry[]>([
    {
      id: 1,
      command: 'whoami',
      lines: buildCommandOutput('whoami'),
    },
  ]);
  const [cmdHistory, setCmdHistory] = useState<string[]>(['whoami']);
  const [historyIndex, setHistoryIndex] = useState<number>(-1);
  const scrollRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [history]);

  const executeCommand = (rawCommand: string) => {
    const trimmed = rawCommand.trim();
    if (!trimmed) return;

    if (trimmed.toLowerCase() === 'clear') {
      setHistory([]);
      setInput('');
      setHistoryIndex(-1);
      return;
    }

    const outputLines = buildCommandOutput(trimmed);
    setHistory((prev) => [
      ...prev,
      {
        id: Date.now() + Math.random(),
        command: trimmed,
        lines: outputLines,
      },
    ]);
    setCmdHistory((prev) => [trimmed, ...prev.slice(0, 19)]);
    setHistoryIndex(-1);
    setInput('');
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    executeCommand(input);
  };

  const handleKeyDown = (e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'ArrowUp') {
      e.preventDefault();
      if (cmdHistory.length === 0) return;
      const nextIdx = Math.min(historyIndex + 1, cmdHistory.length - 1);
      setHistoryIndex(nextIdx);
      setInput(cmdHistory[nextIdx]);
    } else if (e.key === 'ArrowDown') {
      e.preventDefault();
      if (historyIndex <= 0) {
        setHistoryIndex(-1);
        setInput('');
      } else {
        const nextIdx = historyIndex - 1;
        setHistoryIndex(nextIdx);
        setInput(cmdHistory[nextIdx]);
      }
    }
  };

  return (
    <div className="relative overflow-hidden rounded-2xl border border-zinc-200 bg-white shadow-xl shadow-zinc-950/5 dark:border-[#27272A] dark:bg-[#111114] dark:shadow-glow-cyan">
      {/* Window chrome bar with candidate portrait */}
      <div className="flex items-center justify-between gap-3 border-b border-zinc-200 bg-zinc-50 px-4 py-3 dark:border-[#27272A] dark:bg-[#0C0C0F]">
        <div className="flex min-w-0 items-center gap-3">
          <div className="hidden items-center gap-1.5 sm:flex">
            <span className="h-2.5 w-2.5 rounded-full bg-rose-500/80" />
            <span className="h-2.5 w-2.5 rounded-full bg-amber-400/80" />
            <span className="h-2.5 w-2.5 rounded-full bg-emerald-500/80" />
          </div>

          <div className="relative shrink-0">
            <div
              aria-hidden="true"
              className="absolute -inset-0.5 rounded-xl bg-gradient-to-br from-sky-500 to-blue-600 opacity-75 blur-[1.5px]"
            />
            <img
              src={CANDIDATE.photoUrl}
              alt={CANDIDATE.name}
              className="relative h-11 w-11 rounded-xl border border-white object-cover object-top shadow-sm dark:border-[#27272A]"
            />
          </div>

          <div className="min-w-0">
            <p className="truncate font-mono text-xs font-medium text-zinc-700 dark:text-zinc-200">
              durga@portfolio:~
            </p>
            <p className="truncate font-mono text-[10px] text-sky-700 dark:text-cyan-400">
              {CANDIDATE.name} · B.E. ECE ({CANDIDATE.education.cgpaNumeric} CGPA)
            </p>
          </div>
        </div>

        {/* Toggle Terminal / Profile Card */}
        <div className="flex items-center gap-1 rounded-lg border border-zinc-200 bg-white p-0.5 dark:border-[#27272A] dark:bg-[#111114]">
          <button
            type="button"
            onClick={() => setMode('terminal')}
            className={`inline-flex items-center gap-1 rounded-md px-2 py-1 font-mono text-[11px] transition-colors ${
              mode === 'terminal'
                ? 'bg-zinc-900 text-white dark:bg-zinc-800 dark:text-cyan-400'
                : 'text-zinc-500 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-zinc-200'
            }`}
          >
            <Terminal className="h-3 w-3" />
            <span>CLI</span>
          </button>
          <button
            type="button"
            onClick={() => setMode('profile')}
            className={`inline-flex items-center gap-1 rounded-md px-2 py-1 font-mono text-[11px] transition-colors ${
              mode === 'profile'
                ? 'bg-zinc-900 text-white dark:bg-zinc-800 dark:text-cyan-400'
                : 'text-zinc-500 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-zinc-200'
            }`}
          >
            <User className="h-3 w-3" />
            <span>Spec</span>
          </button>
        </div>
      </div>

      {mode === 'terminal' ? (
        <div className="flex flex-col">
          {/* Quick-run command chips */}
          <div className="flex flex-wrap items-center gap-1.5 border-b border-zinc-200/80 bg-zinc-50/60 px-4 py-2 dark:border-[#27272A]/80 dark:bg-[#0D0D10]">
            <span className="mr-1 font-mono text-[10px] uppercase tracking-wider text-zinc-400">
              Run:
            </span>
            {QUICK_COMMANDS.map((cmd) => (
              <button
                key={cmd}
                type="button"
                onClick={() => {
                  executeCommand(cmd);
                  inputRef.current?.focus();
                }}
                className="rounded-md border border-zinc-200 bg-white px-2 py-0.5 font-mono text-[11px] text-zinc-700 transition-colors hover:border-cyan-500/60 hover:text-cyan-700 dark:border-[#27272A] dark:bg-[#111114] dark:text-zinc-300 dark:hover:border-cyan-500/50 dark:hover:text-cyan-300"
              >
                {cmd}
              </button>
            ))}
            <button
              type="button"
              onClick={() => executeCommand('clear')}
              aria-label="Clear terminal output"
              title="Clear terminal"
              className="ml-auto inline-flex items-center gap-1 rounded-md px-1.5 py-0.5 font-mono text-[11px] text-zinc-400 hover:text-zinc-700 dark:hover:text-zinc-200"
            >
              <RotateCcw className="h-3 w-3" />
              <span className="hidden sm:inline">clear</span>
            </button>
          </div>

          {/* Output scroll area */}
          <div
            ref={scrollRef}
            onClick={() => inputRef.current?.focus()}
            className="custom-scrollbar h-64 cursor-text overflow-y-auto bg-zinc-950 p-4 font-mono text-xs leading-relaxed text-zinc-200"
          >
            {history.length === 0 ? (
              <p className="text-zinc-500">
                Terminal cleared. Click a command chip above or type{' '}
                <span className="text-cyan-400">help</span>.
              </p>
            ) : (
              <div className="space-y-3">
                {history.map((entry) => (
                  <div key={entry.id}>
                    <div className="flex items-center gap-2 text-zinc-400">
                      <span className="text-cyan-400">$</span>
                      <span className="font-medium text-zinc-100">{entry.command}</span>
                    </div>
                    <div className="mt-1 space-y-0.5 pl-4">
                      {entry.lines.map((line, i) => (
                        <p
                          key={i}
                          className={`whitespace-pre-wrap break-words ${
                            line.tone === 'cyan'
                              ? 'text-cyan-300'
                              : line.tone === 'indigo'
                              ? 'text-indigo-300'
                              : line.tone === 'error'
                              ? 'text-rose-400'
                              : line.tone === 'muted'
                              ? 'text-zinc-400'
                              : 'text-zinc-200'
                          }`}
                        >
                          {line.text}
                        </p>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Command input line */}
          <form
            onSubmit={handleSubmit}
            className="flex items-center gap-2 border-t border-zinc-800 bg-zinc-950 px-4 py-2.5 font-mono text-xs"
          >
            <span className="text-cyan-400">$</span>
            <input
              ref={inputRef}
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={handleKeyDown}
              placeholder="Type a command (skills, projects, contact)..."
              aria-label="Developer terminal command input"
              spellCheck={false}
              autoComplete="off"
              className="w-full bg-transparent text-zinc-100 placeholder-zinc-500 focus:outline-none"
            />
            <button
              type="submit"
              aria-label="Run command"
              className="inline-flex items-center gap-1 rounded border border-zinc-800 bg-zinc-900 px-2 py-0.5 text-[10px] text-zinc-400 hover:border-cyan-500/50 hover:text-cyan-300"
            >
              <span>Run</span>
              <CornerDownLeft className="h-2.5 w-2.5" />
            </button>
          </form>
        </div>
      ) : (
        /* Live Profile Spec View */
        <div className="space-y-4 p-5 font-mono text-xs">
          <div className="flex items-center justify-between border-b border-zinc-200 pb-3 dark:border-[#27272A]">
            <div className="flex items-center gap-3">
              <img
                src={CANDIDATE.photoUrl}
                alt={CANDIDATE.name}
                className="h-10 w-10 rounded-xl border border-zinc-200 object-cover object-top dark:border-[#27272A]"
              />
              <div>
                <p className="text-zinc-400">candidate.profile</p>
                <p className="mt-0.5 font-display text-base font-semibold text-zinc-900 dark:text-zinc-100">
                  {CANDIDATE.name}
                </p>
              </div>
            </div>
            <span className="rounded-full border border-emerald-500/30 bg-emerald-500/10 px-2.5 py-0.5 text-[11px] text-emerald-600 dark:text-emerald-400">
              Active Search
            </span>
          </div>

          <dl className="space-y-2.5">
            <div className="flex justify-between gap-4">
              <dt className="text-zinc-500">Institution</dt>
              <dd className="text-right text-zinc-900 dark:text-zinc-200">
                {CANDIDATE.education.institution}
              </dd>
            </div>
            <div className="flex justify-between gap-4">
              <dt className="text-zinc-500">Discipline</dt>
              <dd className="text-right text-zinc-900 dark:text-zinc-200">B.E. ECE (2nd Year)</dd>
            </div>
            <div className="flex justify-between gap-4">
              <dt className="text-zinc-500">CGPA</dt>
              <dd className="text-right font-semibold text-cyan-600 dark:text-cyan-400">
                {CANDIDATE.education.cgpa}
              </dd>
            </div>
            <div className="flex justify-between gap-4">
              <dt className="text-zinc-500">Location</dt>
              <dd className="text-right text-zinc-900 dark:text-zinc-200">{CANDIDATE.location}</dd>
            </div>
            <div className="flex justify-between gap-4">
              <dt className="text-zinc-500">Certification</dt>
              <dd className="text-right text-indigo-600 dark:text-indigo-400">
                {CANDIDATE.certification.title} ({CANDIDATE.certification.issuer})
              </dd>
            </div>
          </dl>

          <div className="rounded-xl border border-zinc-200 bg-zinc-50 p-3 dark:border-[#27272A] dark:bg-[#09090B]">
            <p className="text-[11px] text-zinc-500">Target Roles</p>
            <p className="mt-1 text-zinc-800 dark:text-zinc-200">
              Software Developer · Java Developer · AI/ML Intern
            </p>
          </div>
        </div>
      )}
    </div>
  );
}
