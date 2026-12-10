export interface HeuristicCheck {
  id: string;
  label: string;
  status: 'pass' | 'warn' | 'flag';
  detail: string;
  points: number;
}

export interface UrlAnalysisResult {
  normalizedUrl: string;
  hostname: string;
  protocol: string;
  score: number;
  riskLevel: 'Low Risk' | 'Moderate Caution' | 'High Suspicion';
  checks: HeuristicCheck[];
  isValidInput: boolean;
  errorMessage?: string;
}

const SUSPICIOUS_KEYWORDS = [
  'login',
  'verify',
  'free',
  'update',
  'secure',
  'account',
  'signin',
  'confirm',
  'password',
  'urgent',
  'bonus',
  'bank',
  'wallet',
];

const IPV4_REGEX = /^(?:\d{1,3}\.){3}\d{1,3}$/;

export const SAMPLE_TEST_URLS = [
  {
    label: 'Trusted HTTPS',
    url: 'https://github.com/durgarajakumar',
  },
  {
    label: 'Suspicious HTTP + Keywords',
    url: 'http://verify-account-login.free-bonus-update.example.com/signin/confirm?user=test',
  },
  {
    label: 'IP + @ Obfuscation',
    url: 'http://secure-bank.com@192.168.1.45/login/verify-password-now/session-check',
  },
] as const;

export function analyzeUrlHeuristics(rawInput: string): UrlAnalysisResult {
  const trimmed = rawInput.trim();
  if (!trimmed) {
    return {
      normalizedUrl: '',
      hostname: '',
      protocol: '',
      score: 0,
      riskLevel: 'Low Risk',
      checks: [],
      isValidInput: false,
      errorMessage: 'Enter a URL above (e.g., https://github.com/durgarajakumar) to run heuristic checks.',
    };
  }

  const hasExplicitScheme = /^[a-zA-Z][a-zA-Z\d+\-.]*:\/\//.test(trimmed);
  const candidate = hasExplicitScheme ? trimmed : `http://${trimmed}`;

  let parsed: URL;
  try {
    parsed = new URL(candidate);
  } catch {
    return {
      normalizedUrl: trimmed,
      hostname: '',
      protocol: '',
      score: 0,
      riskLevel: 'Low Risk',
      checks: [],
      isValidInput: false,
      errorMessage: 'Unable to parse URL format. Check for spaces or invalid characters.',
    };
  }

  const checks: HeuristicCheck[] = [];
  let score = 0;

  // 1. HTTPS vs HTTP transport security check
  const protocol = parsed.protocol.replace(':', '').toLowerCase();
  if (!hasExplicitScheme) {
    score += 15;
    checks.push({
      id: 'protocol',
      label: 'Transport Protocol',
      status: 'warn',
      detail: 'No explicit scheme provided; defaulted to insecure HTTP.',
      points: 15,
    });
  } else if (protocol === 'https') {
    checks.push({
      id: 'protocol',
      label: 'Transport Protocol (HTTPS)',
      status: 'pass',
      detail: 'Uses encrypted HTTPS scheme.',
      points: 0,
    });
  } else {
    score += 20;
    checks.push({
      id: 'protocol',
      label: `Unencrypted Scheme (${protocol.toUpperCase()})`,
      status: 'flag',
      detail: 'Non-HTTPS URL lacks transport encryption and is common in phishing links.',
      points: 20,
    });
  }

  // 2. IP address in hostname check
  const hostname = parsed.hostname.toLowerCase();
  const isIpv4 = IPV4_REGEX.test(hostname);
  const isIpv6 = hostname.startsWith('[') && hostname.endsWith(']');
  if (isIpv4 || isIpv6) {
    score += 30;
    checks.push({
      id: 'ip-host',
      label: 'IP Address Hostname',
      status: 'flag',
      detail: `Uses raw IP literal (${hostname}) instead of a registered domain name.`,
      points: 30,
    });
  } else {
    checks.push({
      id: 'ip-host',
      label: 'Domain Name Host',
      status: 'pass',
      detail: `Resolves via standard domain hostname (${hostname}).`,
      points: 0,
    });
  }

  // 3. '@' symbol obfuscation check (browser ignores everything before '@' in authority)
  const hasAtSymbol = trimmed.includes('@');
  if (hasAtSymbol) {
    score += 25;
    checks.push({
      id: 'at-symbol',
      label: '"@" Credential / Host Obfuscation',
      status: 'flag',
      detail: 'Contains "@" symbol, which can mask the true destination host.',
      points: 25,
    });
  } else {
    checks.push({
      id: 'at-symbol',
      label: 'No "@" Obfuscation',
      status: 'pass',
      detail: 'No authority "@" redirect trick detected.',
      points: 0,
    });
  }

  // 4. Excessive URL length check
  const length = trimmed.length;
  if (length > 100) {
    score += 18;
    checks.push({
      id: 'length',
      label: `Excessive URL Length (${length} chars)`,
      status: 'flag',
      detail: 'Long URLs (>100 chars) are frequently used to hide misleading parameters.',
      points: 18,
    });
  } else if (length > 65) {
    score += 8;
    checks.push({
      id: 'length',
      label: `Elevated URL Length (${length} chars)`,
      status: 'warn',
      detail: 'Moderately long URL (>65 chars); inspect query parameters carefully.',
      points: 8,
    });
  } else {
    checks.push({
      id: 'length',
      label: `Compact URL Length (${length} chars)`,
      status: 'pass',
      detail: 'Within normal length bounds (<= 65 characters).',
      points: 0,
    });
  }

  // 5. Multiple subdomains check
  const domainLabels = hostname.split('.').filter(Boolean);
  if (!isIpv4 && !isIpv6 && domainLabels.length >= 4) {
    score += 15;
    checks.push({
      id: 'subdomains',
      label: `Multiple Subdomains (${domainLabels.length} levels)`,
      status: 'flag',
      detail: 'Deep subdomain nesting can impersonate legitimate brand names.',
      points: 15,
    });
  } else if (!isIpv4 && !isIpv6 && domainLabels.length === 3 && domainLabels[0] !== 'www') {
    score += 6;
    checks.push({
      id: 'subdomains',
      label: `Subdomain Present (${domainLabels[0]})`,
      status: 'warn',
      detail: 'Verify the root domain matches the expected organization.',
      points: 6,
    });
  } else {
    checks.push({
      id: 'subdomains',
      label: 'Clean Domain Structure',
      status: 'pass',
      detail: 'No excessive subdomain nesting detected.',
      points: 0,
    });
  }

  // 6. Suspicious lure keywords check
  const lowerUrl = trimmed.toLowerCase();
  const matchedKeywords = SUSPICIOUS_KEYWORDS.filter((kw) => lowerUrl.includes(kw));
  if (matchedKeywords.length >= 2) {
    score += 22;
    checks.push({
      id: 'keywords',
      label: `Multiple Lure Keywords (${matchedKeywords.slice(0, 4).join(', ')})`,
      status: 'flag',
      detail: `Detected ${matchedKeywords.length} high-urgency or credential-themed terms.`,
      points: 22,
    });
  } else if (matchedKeywords.length === 1) {
    score += 10;
    checks.push({
      id: 'keywords',
      label: `Sensitive Keyword ("${matchedKeywords[0]}")`,
      status: 'warn',
      detail: 'Contains an authentication/action keyword; confirm domain authenticity.',
      points: 10,
    });
  } else {
    checks.push({
      id: 'keywords',
      label: 'No Phishing Lure Keywords',
      status: 'pass',
      detail: 'No common urgency or credential-harvesting keywords matched.',
      points: 0,
    });
  }

  const clampedScore = Math.min(100, score);
  const riskLevel: UrlAnalysisResult['riskLevel'] =
    clampedScore >= 50 ? 'High Suspicion' : clampedScore >= 20 ? 'Moderate Caution' : 'Low Risk';

  return {
    normalizedUrl: parsed.href,
    hostname,
    protocol,
    score: clampedScore,
    riskLevel,
    checks,
    isValidInput: true,
  };
}
