/**
 * SolarLists theme tokens: the ONE file to edit for this site's identity.
 * See docs/theme.md. The shared *lists style system (dark canvas, Anton
 * display type, Instrument Serif italic accents, JetBrains Mono labels,
 * Montserrat body, pill buttons, hairline cards) lives in globals.css and
 * src/theme/theme.css and stays the same on every *lists site.
 */

export const themeTokens = {
  /** Identity: sun gold accent family. */
  identity: {
    /** Main accent: buttons, links, logo half, focus ring. */
    accent: "#F4C430",
    /** Lighter accent: hovers and hero highlights. */
    accentSoft: "#FBE08A",
    /** Deep accent: hero radial glow. */
    accentDeep: "#5C4304",
    /** Text on accent buttons. */
    accentForeground: "#231A00",
    /** Featured (paid placement) badge: leaf green. */
    featured: "#7ED492",
    featuredForeground: "#0B2A12",
    /** Wordmark halves; the second uses the accent. */
    logoWords: ["Solar", "Lists"] as const,
    /** Logo icon: a sun disc with eight short rays above a three-cell panel line, inside a rounded square (see logo-mark.tsx). */
    logoIcon: "sun" as const,
    /** Hero: CSS/SVG illustration, no photo: a large sun with rays and rings over a tilted solar panel grid. */
    heroArt: "panels" as const,
  },
  /** Shared palette (dark canvas). Keep identical across the *lists sites. */
  palette: {
    background: "#0A1016",
    foreground: "#EEF2F5",
    card: "#111A23",
    muted: "#16222D",
    mutedForeground: "#97A6B3",
    border: "#24323F",
    /** Form field borders: a step lighter than hairlines. */
    input: "#34485A",
    shadow: "0 18px 40px rgba(0,0,0,.35)",
    radius: "6px",
  },
} as const;

const t = themeTokens;

/** Flattened shape consumed by layout.tsx and older components (site.theme). */
export const siteTheme = {
  background: t.palette.background,
  foreground: t.palette.foreground,
  card: t.palette.card,
  primary: t.identity.accent,
  primaryForeground: t.identity.accentForeground,
  muted: t.palette.muted,
  mutedForeground: t.palette.mutedForeground,
  accent: t.identity.featured,
  accentForeground: t.identity.featuredForeground,
  border: t.palette.border,
  input: t.palette.input,
  featured: t.identity.featured,
  exclusive: t.identity.accentDeep,
  footerStrip: t.palette.muted,
  ring: t.identity.accent,
  radius: t.palette.radius,
  shadow: t.palette.shadow,
  accentSoft: t.identity.accentSoft,
  accentDeep: t.identity.accentDeep,
} as const;
