import React from 'react';

interface MagicFlowLogoProps {
  className?: string;
  showTagline?: boolean;
}

export const MagicFlowLogo: React.FC<MagicFlowLogoProps> = ({
  className = '',
  showTagline = false,
}) => (
  <div className={`inline-flex items-center gap-2.5 sm:gap-3 select-none ${className}`}>
    <img
      src="/images/magicflow-mark.png?v=silver"
      alt="Logo MagicFlow MF"
      className="h-9 sm:h-10 w-auto object-contain drop-shadow-[0_0_10px_rgba(37,99,235,0.32)]"
      draggable={false}
    />
    <div className="flex flex-col leading-none">
      <span className="font-display text-lg sm:text-[20px] tracking-[0.08em]">
        <strong className="font-extrabold text-white">MAGIC</strong>
        <strong className="font-semibold text-transparent bg-clip-text bg-gradient-to-b from-[#e2e8f0] via-[#cbd5e1] to-[#94a3b8]">
          FLOW
        </strong>
      </span>
      {showTagline && (
        <span className="mt-1 text-[9px] sm:text-[10px] font-medium tracking-[0.18em] text-slate-400 uppercase">
          Technologies | Software | IA
        </span>
      )}
    </div>
  </div>
);

/** Card 01 Icon: Brushed Silver & Royal Cobalt Isometric Cube Network */
export const OperationCubeIcon: React.FC<{ className?: string }> = ({ className = 'w-16 h-16' }) => (
  <svg
    viewBox="0 0 80 80"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={`drop-shadow-[0_0_14px_rgba(37,99,235,0.42)] ${className}`}
    aria-hidden="true"
  >
    <defs>
      <linearGradient id="cube-stroke" x1="12" y1="12" x2="68" y2="68" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stopColor="#e2e8f0" />
        <stop offset="55%" stopColor="#60a5fa" />
        <stop offset="100%" stopColor="#2563eb" />
      </linearGradient>
    </defs>
    <polygon
      points="40,10 66,25 66,55 40,70 14,55 14,25"
      stroke="url(#cube-stroke)"
      strokeWidth="1.6"
      fill="rgba(37,99,235,0.06)"
    />
    <polygon
      points="40,22 56,31 56,49 40,58 24,49 24,31"
      stroke="#cbd5e1"
      strokeWidth="1.2"
      strokeOpacity="0.65"
    />
    <line x1="40" y1="10" x2="40" y2="70" stroke="#60a5fa" strokeWidth="1.2" strokeOpacity="0.6" />
    <line x1="14" y1="25" x2="66" y2="55" stroke="#60a5fa" strokeWidth="1.2" strokeOpacity="0.6" />
    <line x1="66" y1="25" x2="14" y2="55" stroke="#60a5fa" strokeWidth="1.2" strokeOpacity="0.6" />
    {[
      [40, 10],
      [66, 25],
      [66, 55],
      [40, 70],
      [14, 55],
      [14, 25],
      [40, 40],
    ].map(([cx, cy], idx) => (
      <circle
        key={idx}
        cx={cx}
        cy={cy}
        r={cx === 40 && cy === 40 ? 3.5 : 2.3}
        fill={cx === 40 && cy === 40 ? '#ffffff' : '#3b82f6'}
      />
    ))}
  </svg>
);

/** Card 02 Icon: Platinum Silver & Royal Cobalt Neural AI Circuit Chip */
export const AiCircuitIcon: React.FC<{ className?: string }> = ({ className = 'w-16 h-16' }) => (
  <svg
    viewBox="0 0 80 80"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={`drop-shadow-[0_0_14px_rgba(59,130,246,0.45)] ${className}`}
    aria-hidden="true"
  >
    <defs>
      <linearGradient id="ai-grad" x1="12" y1="14" x2="68" y2="66" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stopColor="#f1f5f9" />
        <stop offset="50%" stopColor="#93c5fd" />
        <stop offset="100%" stopColor="#2563eb" />
      </linearGradient>
    </defs>
    <path d="M33 24V15L27 11M40 24V12M47 24V15L53 11" stroke="url(#ai-grad)" strokeWidth="1.7" strokeLinecap="round" />
    <path d="M33 56V65L27 69M40 56V68M47 56V65L53 69" stroke="url(#ai-grad)" strokeWidth="1.7" strokeLinecap="round" />
    <path d="M24 33H15L11 27M24 40H12M24 47H15L11 53" stroke="url(#ai-grad)" strokeWidth="1.7" strokeLinecap="round" />
    <path d="M56 33H65L69 27M56 40H68M56 47H65L69 53" stroke="url(#ai-grad)" strokeWidth="1.7" strokeLinecap="round" />

    {[
      [27, 11], [40, 12], [53, 11],
      [27, 69], [40, 68], [53, 69],
      [11, 27], [12, 40], [11, 53],
      [69, 27], [68, 40], [69, 53],
    ].map(([cx, cy], idx) => (
      <circle key={idx} cx={cx} cy={cy} r="2.2" fill={idx % 2 === 0 ? '#e2e8f0' : '#3b82f6'} />
    ))}

    <rect
      x="24"
      y="24"
      width="32"
      height="32"
      rx="7"
      fill="rgba(37,99,235,0.12)"
      stroke="url(#ai-grad)"
      strokeWidth="2"
    />
    <text
      x="40"
      y="45"
      textAnchor="middle"
      fill="#ffffff"
      fontSize="15"
      fontWeight="700"
      fontFamily="Plus Jakarta Sans, sans-serif"
      letterSpacing="0.04em"
    >
      IA
    </text>
  </svg>
);

/** Card 03 Icon: Brushed Silver & Royal Cobalt Shield with Padlock */
export const ShieldLockIcon: React.FC<{ className?: string }> = ({ className = 'w-16 h-16' }) => (
  <svg
    viewBox="0 0 80 80"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={`drop-shadow-[0_0_14px_rgba(37,99,235,0.42)] ${className}`}
    aria-hidden="true"
  >
    <defs>
      <linearGradient id="shield-grad" x1="16" y1="12" x2="64" y2="70" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stopColor="#e2e8f0" />
        <stop offset="55%" stopColor="#60a5fa" />
        <stop offset="100%" stopColor="#2563eb" />
      </linearGradient>
    </defs>
    <path
      d="M40 11L63 20.5V39.5C63 54 53 64.5 40 70C27 64.5 17 54 17 39.5V20.5L40 11Z"
      stroke="url(#shield-grad)"
      strokeWidth="2"
      fill="rgba(37,99,235,0.06)"
      strokeLinejoin="round"
    />
    <path
      d="M40 17L57.5 24.3V39.2C57.5 50.6 49.8 59 40 63.6C30.2 59 22.5 50.6 22.5 39.2V24.3L40 17Z"
      stroke="#cbd5e1"
      strokeOpacity="0.4"
      strokeWidth="1.2"
      strokeLinejoin="round"
    />
    <path
      d="M34 37V32.5C34 29.2 36.7 26.5 40 26.5C43.3 26.5 46 29.2 46 32.5V37"
      stroke="#f1f5f9"
      strokeWidth="2"
      strokeLinecap="round"
    />
    <rect
      x="31"
      y="37"
      width="18"
      height="14.5"
      rx="3"
      fill="rgba(37,99,235,0.16)"
      stroke="#93c5fd"
      strokeWidth="1.8"
    />
    <circle cx="40" cy="43.5" r="1.9" fill="#ffffff" />
    <path d="M40 45.2V48" stroke="#ffffff" strokeWidth="1.6" strokeLinecap="round" />
  </svg>
);

/** Card 04 Icon: Brushed Silver & Royal Cobalt Browser Window with </> Code Symbol */
export const WebSystemsIcon: React.FC<{ className?: string }> = ({ className = 'w-16 h-16' }) => (
  <svg
    viewBox="0 0 80 80"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={`drop-shadow-[0_0_14px_rgba(37,99,235,0.45)] ${className}`}
    aria-hidden="true"
  >
    <defs>
      <linearGradient id="browser-grad" x1="12" y1="14" x2="68" y2="66" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stopColor="#e2e8f0" />
        <stop offset="52%" stopColor="#60a5fa" />
        <stop offset="100%" stopColor="#2563eb" />
      </linearGradient>
      <linearGradient id="code-slash-grad" x1="24" y1="36" x2="56" y2="56" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stopColor="#f8fafc" />
        <stop offset="50%" stopColor="#93c5fd" />
        <stop offset="100%" stopColor="#3b82f6" />
      </linearGradient>
    </defs>

    {/* Outer Browser Window */}
    <rect
      x="12"
      y="16"
      width="56"
      height="48"
      rx="7"
      fill="rgba(37,99,235,0.08)"
      stroke="url(#browser-grad)"
      strokeWidth="2"
    />

    {/* Subtle Inner Frame */}
    <rect
      x="16.5"
      y="20.5"
      width="47"
      height="39"
      rx="4"
      stroke="#cbd5e1"
      strokeOpacity="0.22"
      strokeWidth="1"
    />

    {/* Top Browser Bar Divider */}
    <line
      x1="12.5"
      y1="28.5"
      x2="67.5"
      y2="28.5"
      stroke="url(#browser-grad)"
      strokeWidth="1.5"
      strokeOpacity="0.75"
    />

    {/* Window Control Dots */}
    <circle cx="20" cy="22.5" r="1.7" fill="#e2e8f0" />
    <circle cx="26" cy="22.5" r="1.7" fill="#60a5fa" />
    <circle cx="32" cy="22.5" r="1.7" fill="#2563eb" />

    {/* Subtle URL Bar Accent */}
    <rect
      x="40"
      y="21"
      width="21"
      height="3"
      rx="1.5"
      fill="rgba(96,165,250,0.22)"
    />

    {/* </> Code Symbol */}
    <path
      d="M31.5 40.5L24.5 46.5L31.5 52.5"
      stroke="url(#code-slash-grad)"
      strokeWidth="2.4"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path
      d="M43 38.5L37 54.5"
      stroke="#ffffff"
      strokeWidth="2.3"
      strokeLinecap="round"
    />
    <path
      d="M48.5 40.5L55.5 46.5L48.5 52.5"
      stroke="url(#code-slash-grad)"
      strokeWidth="2.4"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);
