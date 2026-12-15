import type { ReactNode } from 'react';
import type { LogEntry } from '../types';

type IconName = 'home' | 'track' | 'insights' | 'learn' | 'profile' | 'drop' | 'meal' | 'walk' | 'plus' | 'check' | 'trash' | 'clock';

const PATHS: Record<IconName, ReactNode> = {
  home: <path d="M4 10.5 12 4l8 6.5V19a1 1 0 0 1-1 1h-4v-6H9v6H5a1 1 0 0 1-1-1z" />,
  track: (
    <>
      <path d="M12 5v14M5 12h14" />
    </>
  ),
  insights: (
    <>
      <path d="M4 19h16" />
      <path d="M7 15l3.5-4 3 2.5L18 7" />
    </>
  ),
  learn: <path d="M5 5.5A1.5 1.5 0 0 1 6.5 4H18v14H6.5A1.5 1.5 0 0 0 5 19.5zM18 18v2H6.5A1.5 1.5 0 0 1 5 18.5" />,
  profile: (
    <>
      <circle cx="12" cy="9" r="3.2" />
      <path d="M5.5 19.5a6.5 6.5 0 0 1 13 0" />
    </>
  ),
  drop: <path d="M12 4c3 3.6 5 6.2 5 8.8a5 5 0 0 1-10 0C7 10.2 9 7.6 12 4z" />,
  meal: (
    <>
      <path d="M7 4v7a2.5 2.5 0 0 0 5 0V4M9.5 13v7" />
      <path d="M17 4c1.6 1.4 1.6 4.6 0 7v9" />
    </>
  ),
  walk: (
    <>
      <circle cx="12" cy="5" r="1.6" />
      <path d="M10 20l1.6-5 -2-3 1.2-5 3 2.4 2.2.8M12.6 12l3 3v5" />
    </>
  ),
  plus: <path d="M12 6v12M6 12h12" />,
  check: <path d="M5 12.5l4.2 4L19 7.5" />,
  trash: (
    <>
      <path d="M5 7h14M10 7V5h4v2M7 7l1 12h8l1-12" />
    </>
  ),
  clock: (
    <>
      <circle cx="12" cy="12" r="8" />
      <path d="M12 8v4.4l2.8 1.8" />
    </>
  ),
};

export function Icon({ name, size = 20, strokeWidth = 1.6 }: { name: IconName; size?: number; strokeWidth?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
    >
      {PATHS[name]}
    </svg>
  );
}

export function ScoreRing({
  score,
  label,
  size = 124,
  stroke = 11,
  tone = 'navy',
}: {
  score: number;
  label?: string;
  size?: number;
  stroke?: number;
  tone?: 'navy' | 'pearl';
}) {
  const radius = (size - stroke) / 2;
  const circumference = 2 * Math.PI * radius;
  const clamped = Math.max(0, Math.min(100, score));
  const dash = (clamped / 100) * circumference;
  const trackColor = tone === 'pearl' ? 'rgba(250,247,241,0.22)' : 'rgba(11,37,69,0.1)';
  const arcColor = tone === 'pearl' ? 'var(--pearl)' : 'var(--navy-700)';
  const textColor = tone === 'pearl' ? 'var(--pearl)' : 'var(--navy-800)';

  return (
    <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`} role="img" aria-label={`Score ${clamped} out of 100`}>
      <circle cx={size / 2} cy={size / 2} r={radius} fill="none" stroke={trackColor} strokeWidth={stroke} />
      <circle
        cx={size / 2}
        cy={size / 2}
        r={radius}
        fill="none"
        stroke={arcColor}
        strokeWidth={stroke}
        strokeLinecap="round"
        strokeDasharray={`${dash} ${circumference - dash}`}
        transform={`rotate(-90 ${size / 2} ${size / 2})`}
      />
      <text
        x="50%"
        y="50%"
        textAnchor="middle"
        dominantBaseline="central"
        fill={textColor}
        fontFamily="var(--font-serif)"
        fontSize={size * 0.29}
      >
        {clamped}
      </text>
      {label ? (
        <text
          x="50%"
          y={size / 2 + size * 0.22}
          textAnchor="middle"
          fill={tone === 'pearl' ? 'rgba(250,247,241,0.7)' : 'var(--muted)'}
          fontFamily="var(--font-sans)"
          fontSize={size * 0.1}
        >
          {label}
        </text>
      ) : null}
    </svg>
  );
}

export function TrendChart({ entries }: { entries: LogEntry[] }) {
  const points = entries
    .filter((entry) => entry.kind === 'glucose' && typeof entry.value === 'number')
    .slice(0, 12)
    .reverse();

  if (points.length < 2) {
    return (
      <div className="empty">
        Log two or more glucose readings and your trend line appears here.
      </div>
    );
  }

  const width = 520;
  const height = 190;
  const padX = 34;
  const padY = 22;
  const values = points.map((point) => point.value as number);
  const rawMin = Math.min(...values);
  const rawMax = Math.max(...values);
  const min = Math.max(0, Math.floor((rawMin - 20) / 10) * 10);
  const max = Math.ceil((rawMax + 20) / 10) * 10;
  const span = Math.max(1, max - min);

  const xFor = (index: number) => padX + (index * (width - padX * 2)) / (points.length - 1);
  const yFor = (value: number) => padY + (1 - (value - min) / span) * (height - padY * 2);

  const line = points.map((point, index) => `${index === 0 ? 'M' : 'L'}${xFor(index).toFixed(1)} ${yFor(point.value as number).toFixed(1)}`).join(' ');
  const area = `${line} L${xFor(points.length - 1).toFixed(1)} ${height - padY} L${xFor(0).toFixed(1)} ${height - padY} Z`;
  const ticks = [max, Math.round((max + min) / 2), min];

  return (
    <svg className="chart" viewBox={`0 0 ${width} ${height}`} role="img" aria-label="Glucose trend for recent readings">
      <defs>
        <linearGradient id="trendFill" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#2f6690" stopOpacity="0.28" />
          <stop offset="100%" stopColor="#2f6690" stopOpacity="0" />
        </linearGradient>
      </defs>
      {ticks.map((tick) => (
        <g key={tick}>
          <line x1={padX} x2={width - padX} y1={yFor(tick)} y2={yFor(tick)} stroke="rgba(11,37,69,0.08)" strokeDasharray="4 6" />
          <text x={padX - 8} y={yFor(tick)} textAnchor="end" dominantBaseline="central" fontSize="10" fill="#5b6b81">
            {tick}
          </text>
        </g>
      ))}
      <path d={area} fill="url(#trendFill)" />
      <path d={line} fill="none" stroke="#13315c" strokeWidth="2.4" strokeLinejoin="round" strokeLinecap="round" />
      {points.map((point, index) => (
        <circle key={point.id} cx={xFor(index)} cy={yFor(point.value as number)} r="3.6" fill="#faf7f1" stroke="#13315c" strokeWidth="2" />
      ))}
      <text x={width - padX} y={height - 6} textAnchor="end" fontSize="10" fill="#5b6b81">
        mg/dL · oldest → newest
      </text>
    </svg>
  );
}
