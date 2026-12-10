import { useState, FormEvent } from 'react';
import {
  AlertTriangle,
  CheckCircle2,
  ShieldAlert,
  ShieldCheck,
  Search,
  Sparkles,
} from 'lucide-react';
import {
  analyzeUrlHeuristics,
  SAMPLE_TEST_URLS,
  UrlAnalysisResult,
} from '../utils/phishingAnalyzer';

export function PhishingDemo() {
  const [urlInput, setUrlInput] = useState<string>(SAMPLE_TEST_URLS[1].url);
  const [result, setResult] = useState<UrlAnalysisResult>(() =>
    analyzeUrlHeuristics(SAMPLE_TEST_URLS[1].url)
  );

  const runAnalysis = (targetUrl: string) => {
    setUrlInput(targetUrl);
    setResult(analyzeUrlHeuristics(targetUrl));
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setResult(analyzeUrlHeuristics(urlInput));
  };

  const badgeStyles =
    result.riskLevel === 'High Suspicion'
      ? 'border-rose-500/40 bg-rose-500/10 text-rose-600 dark:text-rose-400'
      : result.riskLevel === 'Moderate Caution'
      ? 'border-amber-500/40 bg-amber-500/10 text-amber-700 dark:text-amber-300'
      : 'border-emerald-500/40 bg-emerald-500/10 text-emerald-700 dark:text-emerald-400';

  const barColor =
    result.riskLevel === 'High Suspicion'
      ? 'bg-rose-500'
      : result.riskLevel === 'Moderate Caution'
      ? 'bg-amber-500'
      : 'bg-emerald-500';

  return (
    <div className="mt-5 rounded-xl border border-zinc-200 bg-zinc-50/90 p-4 sm:p-5 dark:border-[#27272A] dark:bg-[#09090B]/90">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <Sparkles className="h-3.5 w-3.5 text-cyan-600 dark:text-cyan-400" />
          <span className="font-mono text-xs font-semibold uppercase tracking-wider text-zinc-800 dark:text-zinc-200">
            Live Heuristic URL Analyzer
          </span>
        </div>
        <span className="font-mono text-[11px] text-zinc-500">
          Client-side inspection · zero network calls
        </span>
      </div>

      {/* Input form */}
      <form onSubmit={handleSubmit} className="mt-3 flex flex-col gap-2 sm:flex-row">
        <div className="relative flex-1">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-zinc-400" />
          <input
            type="text"
            value={urlInput}
            onChange={(e) => setUrlInput(e.target.value)}
            placeholder="Paste any URL to inspect heuristics (e.g. http://verify-login.example.com)"
            aria-label="URL to analyze for phishing heuristics"
            spellCheck={false}
            className="w-full rounded-lg border border-zinc-300 bg-white py-2 pl-9 pr-3 font-mono text-xs text-zinc-900 placeholder-zinc-400 focus:border-cyan-500 focus:outline-none focus:ring-1 focus:ring-cyan-500 dark:border-[#27272A] dark:bg-[#111114] dark:text-zinc-100 dark:placeholder-zinc-500"
          />
        </div>
        <button
          type="submit"
          className="inline-flex shrink-0 items-center justify-center gap-1.5 rounded-lg bg-zinc-900 px-4 py-2 font-mono text-xs font-medium text-white transition-colors hover:bg-zinc-800 focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-500 dark:bg-cyan-500 dark:text-zinc-950 dark:hover:bg-cyan-400"
        >
          <span>Analyze URL</span>
        </button>
      </form>

      {/* Preset URLs */}
      <div className="mt-2.5 flex flex-wrap items-center gap-1.5">
        <span className="font-mono text-[10px] uppercase tracking-wider text-zinc-500">
          Presets:
        </span>
        {SAMPLE_TEST_URLS.map((preset) => (
          <button
            key={preset.label}
            type="button"
            onClick={() => runAnalysis(preset.url)}
            className="rounded-md border border-zinc-200 bg-white px-2 py-0.5 font-mono text-[11px] text-zinc-600 transition-colors hover:border-cyan-500/50 hover:text-cyan-700 dark:border-[#27272A] dark:bg-[#111114] dark:text-zinc-400 dark:hover:border-cyan-500/40 dark:hover:text-cyan-300"
          >
            {preset.label}
          </button>
        ))}
      </div>

      {/* Results panel */}
      {!result.isValidInput ? (
        <p className="mt-4 rounded-lg border border-zinc-200 bg-white p-3 font-mono text-xs text-zinc-600 dark:border-[#27272A] dark:bg-[#111114] dark:text-zinc-400">
          {result.errorMessage}
        </p>
      ) : (
        <div className="mt-4 space-y-3">
          {/* Score summary header */}
          <div className="rounded-lg border border-zinc-200 bg-white p-3.5 dark:border-[#27272A] dark:bg-[#111114]">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="min-w-0">
                <p className="font-mono text-[11px] text-zinc-500">
                  Parsed Host:{' '}
                  <span className="text-zinc-900 dark:text-zinc-200">{result.hostname}</span>
                </p>
                <div className="mt-1 flex items-center gap-2.5">
                  <span className="font-mono text-lg font-bold text-zinc-950 dark:text-white">
                    Risk Score: {result.score}/100
                  </span>
                  <span
                    className={`inline-flex items-center gap-1 rounded-full border px-2.5 py-0.5 font-mono text-[11px] font-medium ${badgeStyles}`}
                  >
                    {result.riskLevel === 'Low Risk' ? (
                      <ShieldCheck className="h-3 w-3" />
                    ) : (
                      <ShieldAlert className="h-3 w-3" />
                    )}
                    {result.riskLevel}
                  </span>
                </div>
              </div>
            </div>

            {/* Score bar */}
            <div className="mt-3 h-1.5 w-full overflow-hidden rounded-full bg-zinc-200 dark:bg-zinc-800">
              <div
                className={`h-full rounded-full transition-all duration-300 ${barColor}`}
                style={{ width: `${Math.max(4, result.score)}%` }}
              />
            </div>
          </div>

          {/* Per-rule heuristic breakdown */}
          <div className="grid grid-cols-1 gap-2 sm:grid-cols-2 lg:grid-cols-3">
            {result.checks.map((check) => (
              <div
                key={check.id}
                className="rounded-lg border border-zinc-200 bg-white p-2.5 dark:border-[#27272A] dark:bg-[#111114]"
              >
                <div className="flex items-start justify-between gap-2">
                  <div className="flex items-center gap-1.5">
                    {check.status === 'pass' ? (
                      <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-emerald-500" />
                    ) : check.status === 'warn' ? (
                      <AlertTriangle className="h-3.5 w-3.5 shrink-0 text-amber-500" />
                    ) : (
                      <ShieldAlert className="h-3.5 w-3.5 shrink-0 text-rose-500" />
                    )}
                    <span className="font-mono text-[11px] font-medium text-zinc-900 dark:text-zinc-100">
                      {check.label}
                    </span>
                  </div>
                  {check.points > 0 && (
                    <span className="shrink-0 font-mono text-[10px] text-rose-600 dark:text-rose-400">
                      +{check.points}
                    </span>
                  )}
                </div>
                <p className="mt-1 text-[11px] leading-snug text-zinc-600 dark:text-zinc-400">
                  {check.detail}
                </p>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
