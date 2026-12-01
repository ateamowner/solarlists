import { themeTokens } from "@/theme/tokens";

/**
 * SolarLists logo: a sun disc with eight short rays above a three-cell panel line, inside a rounded square, plus a split wordmark
 * ("SOLAR" in ink, "LISTS" in the accent). The text content
 * stays "SolarLists" for screen readers and crawlers.
 */
export function LogoIcon({ size = 30 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 32 32"
      aria-hidden="true"
      focusable="false"
      className="shrink-0"
    >
      <rect x="1.5" y="1.5" width="29" height="29" rx="8" fill="none" stroke="var(--primary)" strokeWidth="1.6" />
      <circle cx="16" cy="13" r="4.2" fill="var(--primary)" />
      <g stroke="var(--primary)" strokeWidth="1.6" strokeLinecap="round">
        <path d="M16 5.5v1.8M16 18.7v1.3M8.5 13h1.8M21.7 13h1.8M10.7 7.7l1.3 1.3M20 17l1.3 1.3M21.3 7.7 20 9M12 17l-1.3 1.3" />
      </g>
      <path d="M6.5 24.5h19" stroke="var(--primary)" strokeWidth="1.6" opacity=".55" />
      <path d="M12.8 22.5v4M19.2 22.5v4" stroke="var(--primary)" strokeWidth="1.2" opacity=".55" />
    </svg>
  );
}

export function Wordmark({ className = "" }: { className?: string }) {
  const [first, second] = themeTokens.identity.logoWords;
  return (
    <span className={`font-display uppercase leading-none tracking-[0.06em] ${className}`}>
      <span>{first}</span>
      <span className="text-primary">{second}</span>
    </span>
  );
}
