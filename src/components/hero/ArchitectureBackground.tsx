import { memo } from 'react';

/**
 * Subtle, decorative "backend architecture" backdrop for the hero: a grid,
 * connected service nodes, and flowing request paths. Purely visual and
 * marked aria-hidden. Animation is CSS-only so it stays cheap.
 */
function ArchitectureBackgroundBase() {
  return (
    <div aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden">
      {/* Grid + radial fade */}
      <div className="absolute inset-0 bg-grid-lines bg-[size:56px_56px] opacity-[0.35] mask-fade-y" />
      <div className="absolute inset-0 bg-dotgrid opacity-30 mask-fade-y" />

      {/* Ambient accent orbs */}
      <div className="absolute -left-24 top-1/4 h-72 w-72 rounded-full bg-accent/20 blur-[120px]" />
      <div className="absolute right-0 top-10 h-64 w-64 rounded-full bg-cyan-glow/10 blur-[120px]" />

      {/* Connected-service diagram */}
      <svg
        className="absolute inset-0 h-full w-full opacity-[0.5]"
        viewBox="0 0 1200 600"
        preserveAspectRatio="xMidYMid slice"
        fill="none"
      >
        <defs>
          <linearGradient id="edge" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="rgb(var(--accent))" stopOpacity="0.05" />
            <stop offset="50%" stopColor="rgb(var(--accent))" stopOpacity="0.6" />
            <stop offset="100%" stopColor="rgb(var(--cyan))" stopOpacity="0.05" />
          </linearGradient>
        </defs>

        {/* Edges between nodes with flowing dashes */}
        {[
          'M180,180 C360,180 360,300 540,300',
          'M540,300 C720,300 720,160 900,160',
          'M540,300 C720,300 720,440 900,440',
          'M900,160 C1020,160 1020,300 1080,300',
          'M900,440 C1020,440 1020,300 1080,300',
          'M180,420 C360,420 360,300 540,300',
        ].map((d, i) => (
          <path
            key={d}
            d={d}
            stroke="url(#edge)"
            strokeWidth="1.5"
            strokeDasharray="6 6"
            className="animate-dash-flow"
            style={{ animationDelay: `${i * 0.4}s` }}
          />
        ))}

        {/* Nodes */}
        {[
          [180, 180],
          [180, 420],
          [540, 300],
          [900, 160],
          [900, 440],
          [1080, 300],
        ].map(([cx, cy], i) => (
          <g key={`${cx}-${cy}`}>
            <circle cx={cx} cy={cy} r="26" fill="rgb(var(--surface))" stroke="rgb(var(--border-strong))" />
            <circle
              cx={cx}
              cy={cy}
              r="5"
              fill="rgb(var(--accent))"
              className="animate-pulse-glow"
              style={{ animationDelay: `${i * 0.5}s` }}
            />
          </g>
        ))}
      </svg>
    </div>
  );
}

export const ArchitectureBackground = memo(ArchitectureBackgroundBase);
