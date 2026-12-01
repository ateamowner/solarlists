/**
 * SolarLists hero illustration: pure CSS/SVG (no photos, no licensing).
 * A large sun with rays and rings over a tilted solar panel grid, over an accent radial glow
 * and static grain, all drawn from theme tokens. Decorative only.
 */
export function HeroArt() {
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
      <div className="hero-glow absolute inset-0" />
      <svg
        className="absolute right-[-30%] top-1/2 h-[115%] w-auto -translate-y-1/2 opacity-[0.45] sm:right-[-8%] lg:right-[2%]"
        viewBox="0 0 600 600"
        fill="none"
        preserveAspectRatio="xMidYMid meet"
      >
        <g transform="translate(430 190)">
          <circle r="70" fill="var(--primary)" opacity=".38" />
          <circle r="70" stroke="var(--primary)" strokeWidth="1.6" opacity=".8" />
          <circle r="110" stroke="var(--primary)" strokeWidth="1.2" opacity=".45" />
          <circle r="160" stroke="var(--primary)" strokeWidth="1" opacity=".25" />
          <circle r="220" stroke="var(--primary)" strokeWidth="1" opacity=".14" />
          <g stroke="var(--accent-soft)" strokeWidth="2" strokeLinecap="round" opacity=".5">
            <path d="M0 -88v-14M0 88v14M-88 0h-14M88 0h14M62 62l10 10M-62 -62l-10 -10M62 -62l10 -10M-62 62l-10 10" />
          </g>
        </g>
        <g transform="translate(110 360) skewX(-18)" stroke="var(--primary)" strokeWidth="1.3" opacity=".55">
          <rect x="0" y="0" width="420" height="190" rx="4" />
          <path d="M105 0v190M210 0v190M315 0v190M0 63h420M0 126h420" opacity=".7" />
        </g>
        <g transform="translate(110 360) skewX(-18)" fill="var(--primary)" opacity=".07">
          <rect x="0" y="0" width="420" height="190" rx="4" />
        </g>
      </svg>
      <div className="grain absolute inset-0" />
      <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-b from-transparent to-background" />
    </div>
  );
}
