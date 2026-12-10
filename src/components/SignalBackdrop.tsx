import { motion, useReducedMotion } from 'framer-motion';

const PCB_TRACES = [
  // Top bus: 45-degree routed PCB traces with IC tap
  {
    id: 'bus-1',
    d: 'M -20 96 H 170 L 210 136 H 430 L 470 96 H 740 L 790 146 H 1040 L 1090 96 H 1460',
    color: 'cyan',
    duration: 7.5,
    delay: 0,
  },
  {
    id: 'bus-2',
    d: 'M -20 116 H 158 L 198 156 H 442 L 482 116 H 728 L 778 166 H 1052 L 1102 116 H 1460',
    color: 'indigo',
    duration: 9,
    delay: 1.4,
  },
  // Mid-section schematic rail with digital clock step
  {
    id: 'clock-rail',
    d: 'M -20 390 H 120 V 358 H 165 V 390 H 210 V 358 H 255 V 390 H 410 L 460 440 H 780 C 900 440, 960 360, 1090 360 H 1460',
    color: 'cyan',
    duration: 10.5,
    delay: 0.6,
  },
  // Lower PCB power/signal ground bus
  {
    id: 'lower-bus',
    d: 'M -20 680 H 240 L 290 630 H 560 L 610 680 H 920 L 970 620 H 1260 L 1310 660 H 1460',
    color: 'indigo',
    duration: 8.5,
    delay: 2.1,
  },
  // Vertical interconnect tap
  {
    id: 'tap-left',
    d: 'M 210 136 V 260 L 250 300 V 390',
    color: 'cyan',
    duration: 5.5,
    delay: 0.9,
  },
  {
    id: 'tap-right',
    d: 'M 1040 146 V 275 L 1090 325 V 360',
    color: 'indigo',
    duration: 5.2,
    delay: 1.8,
  },
] as const;

const SOLDER_VIAS = [
  { cx: 170, cy: 96, tone: 'cyan' },
  { cx: 430, cy: 136, tone: 'cyan' },
  { cx: 740, cy: 96, tone: 'indigo' },
  { cx: 1040, cy: 146, tone: 'indigo' },
  { cx: 210, cy: 136, tone: 'cyan' },
  { cx: 460, cy: 440, tone: 'cyan' },
  { cx: 1090, cy: 360, tone: 'indigo' },
  { cx: 290, cy: 630, tone: 'indigo' },
  { cx: 920, cy: 680, tone: 'cyan' },
] as const;

export function SignalBackdrop() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 -z-10 overflow-hidden bg-gradient-to-br from-white via-[#F3F8FF] to-[#E5F0FF] dark:from-[#09090B] dark:via-[#09090B] dark:to-[#09090B]"
    >
      {/* Engineering schematic dot & major grid */}
      <div className="absolute inset-0 bg-dot-grid opacity-90" />

      {/* White & Blue electrical field glows */}
      <motion.div
        animate={
          shouldReduceMotion
            ? undefined
            : { opacity: [0.8, 1, 0.8], scale: [1, 1.06, 1] }
        }
        transition={{ duration: 10, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute -top-44 left-1/5 h-[480px] w-[480px] rounded-full bg-sky-400/20 blur-[125px] dark:bg-cyan-500/[0.11]"
      />
      <motion.div
        animate={
          shouldReduceMotion
            ? undefined
            : { opacity: [0.75, 1, 0.75], scale: [1.04, 0.97, 1.04] }
        }
        transition={{ duration: 12, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute right-1/6 top-1/4 h-[440px] w-[440px] rounded-full bg-blue-500/[0.16] blur-[130px] dark:bg-indigo-500/[0.10]"
      />
      <div className="absolute bottom-0 left-1/3 h-[360px] w-[520px] rounded-full bg-blue-400/[0.12] blur-[130px] dark:bg-cyan-500/[0.05]" />

      {/* Full-viewport PCB circuit traces & electrical schematic layer */}
      <svg
        className="absolute inset-0 h-full w-full opacity-[0.42] dark:opacity-[0.30]"
        viewBox="0 0 1440 840"
        fill="none"
        preserveAspectRatio="xMidYMid slice"
      >
        <defs>
          <linearGradient id="pcbCyanGrad" x1="0" y1="0" x2="1440" y2="0" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#0284C7" stopOpacity="0.1" />
            <stop offset="30%" stopColor="#0284C7" stopOpacity="0.65" />
            <stop offset="70%" stopColor="#2563EB" stopOpacity="0.6" />
            <stop offset="100%" stopColor="#0284C7" stopOpacity="0.1" />
          </linearGradient>

          <linearGradient id="pcbIndigoGrad" x1="0" y1="0" x2="1440" y2="0" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#2563EB" stopOpacity="0.1" />
            <stop offset="40%" stopColor="#2563EB" stopOpacity="0.65" />
            <stop offset="80%" stopColor="#0EA5E9" stopOpacity="0.55" />
            <stop offset="100%" stopColor="#2563EB" stopOpacity="0.1" />
          </linearGradient>

          <filter id="pulseGlow" x="-40%" y="-40%" width="180%" height="180%">
            <feGaussianBlur stdDeviation="2.5" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>

        {/* Base copper PCB tracks */}
        {PCB_TRACES.map((trace) => (
          <g key={trace.id}>
            <path
              d={trace.d}
              stroke={trace.color === 'cyan' ? 'url(#pcbCyanGrad)' : 'url(#pcbIndigoGrad)'}
              strokeWidth="1.15"
            />
            {!shouldReduceMotion && (
              <motion.path
                d={trace.d}
                stroke={trace.color === 'cyan' ? '#22D3EE' : '#818CF8'}
                strokeWidth="1.75"
                strokeLinecap="round"
                strokeDasharray="48 340"
                filter="url(#pulseGlow)"
                initial={{ strokeDashoffset: 388 }}
                animate={{ strokeDashoffset: -388 }}
                transition={{
                  duration: trace.duration,
                  delay: trace.delay,
                  repeat: Infinity,
                  ease: 'linear',
                }}
              />
            )}
          </g>
        ))}

        {/* Electrical Schematic IC Package (Microcontroller / DSP block) */}
        <g transform="translate(560, 210)" opacity="0.65">
          {/* IC Pins top & bottom */}
          {[-24, -12, 0, 12, 24].map((offset) => (
            <g key={offset}>
              <line
                x1={38 + offset}
                y1="-10"
                x2={38 + offset}
                y2="0"
                stroke="#06B6D4"
                strokeWidth="1.1"
              />
              <line
                x1={38 + offset}
                y1="48"
                x2={38 + offset}
                y2="58"
                stroke="#6366F1"
                strokeWidth="1.1"
              />
            </g>
          ))}
          {/* IC Pins left & right */}
          {[12, 24, 36].map((offset) => (
            <g key={offset}>
              <line x1="-10" y1={offset} x2="0" y2={offset} stroke="#06B6D4" strokeWidth="1.1" />
              <line x1="76" y1={offset} x2="86" y2={offset} stroke="#6366F1" strokeWidth="1.1" />
            </g>
          ))}
          <rect
            x="0"
            y="0"
            width="76"
            height="48"
            rx="6"
            stroke="url(#pcbCyanGrad)"
            strokeWidth="1.2"
          />
          <circle cx="10" cy="10" r="2" fill="#06B6D4" />
          <text
            x="38"
            y="28"
            textAnchor="middle"
            fill="#06B6D4"
            fontSize="8"
            fontFamily="JetBrains Mono, monospace"
            opacity="0.85"
          >
            ECE·AI
          </text>
        </g>

        {/* Inline Resistor Symbol on upper-left rail */}
        <g transform="translate(300, 86)" opacity="0.7">
          <path
            d="M 0 10 H 12 L 16 3 L 22 17 L 28 3 L 34 17 L 40 3 L 44 10 H 56"
            stroke="#06B6D4"
            strokeWidth="1.2"
            fill="none"
          />
        </g>

        {/* Inline Capacitor Symbol on lower-right rail */}
        <g transform="translate(1140, 610)" opacity="0.7">
          <line x1="0" y1="10" x2="18" y2="10" stroke="#6366F1" strokeWidth="1.2" />
          <line x1="18" y1="0" x2="18" y2="20" stroke="#6366F1" strokeWidth="1.4" />
          <line x1="25" y1="0" x2="25" y2="20" stroke="#6366F1" strokeWidth="1.4" />
          <line x1="25" y1="10" x2="44" y2="10" stroke="#6366F1" strokeWidth="1.2" />
        </g>

        {/* Analog Sine Wave -> Digital Signal transition on bottom-left */}
        <path
          d="M 40 530 Q 65 495, 90 530 T 140 530 T 190 530 T 240 530"
          stroke="#06B6D4"
          strokeWidth="1.1"
          strokeDasharray="3 3"
          opacity="0.55"
        />

        {/* PCB Solder Via Nodes */}
        {SOLDER_VIAS.map((via, idx) => (
          <g key={idx}>
            <circle
              cx={via.cx}
              cy={via.cy}
              r="4"
              stroke={via.tone === 'cyan' ? '#0284C7' : '#2563EB'}
              strokeWidth="1.15"
              className="fill-white dark:fill-[#09090B]"
            />
            {!shouldReduceMotion ? (
              <motion.circle
                cx={via.cx}
                cy={via.cy}
                r="1.8"
                fill={via.tone === 'cyan' ? '#0EA5E9' : '#3B82F6'}
                animate={{ opacity: [0.4, 1, 0.4], scale: [0.9, 1.35, 0.9] }}
                transition={{
                  duration: 2.8,
                  delay: idx * 0.32,
                  repeat: Infinity,
                  ease: 'easeInOut',
                }}
              />
            ) : (
              <circle
                cx={via.cx}
                cy={via.cy}
                r="1.8"
                fill={via.tone === 'cyan' ? '#0EA5E9' : '#3B82F6'}
              />
            )}
          </g>
        ))}
      </svg>

      {/* Soft white/blue vignette for crisp text readability */}
      <div className="absolute inset-0 bg-gradient-to-b from-white/25 via-transparent to-[#F0F7FF]/90 dark:from-transparent dark:to-[#09090B]/90" />
    </div>
  );
}
