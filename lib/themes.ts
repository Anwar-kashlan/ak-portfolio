// [bg, panel, ink, muted, accent, accent2, text-on-accent, code-window]
type P = [string, string, string, string, string, string, string, string];
const fam = (label: string, p: P) => ({ label, p });

export const themes = {
  blue: fam("Midnight mint", ["#070C16", "#0F1626", "#FFFFFF", "#A9B6CC", "#78E1C8", "#E2CDAA", "#070C16", "#0A0F1A"]),
  amber: fam("Amber", ["#120E0A", "#1C1611", "#FFF4E6", "#C9B8A3", "#FFB547", "#FF8A65", "#120E0A", "#0A0705"]),
  violet: fam("Violet neon", ["#0C0A1C", "#151230", "#F5F3FF", "#B9B5DC", "#A78BFA", "#F472B6", "#0C0A1C", "#070514"]),
  ocean: fam("Ocean and sand", ["#071A1F", "#0C262D", "#EAF7F7", "#9DBFC3", "#4FD1C5", "#E8D5B0", "#071A1F", "#051216"]),
  forest: fam("Forest", ["#0A140E", "#111F16", "#EEF7EF", "#A5BBA9", "#6EE7A0", "#F2D479", "#0A140E", "#060D09"]),
  rose: fam("Rose", ["#190A12", "#24101B", "#FFF1F6", "#D1AABB", "#FF7AA8", "#FFC38A", "#190A12", "#12060C"]),
  sunset: fam("Sunset", ["#160C14", "#22121E", "#FFF1EA", "#D1AEA6", "#FF8A5B", "#FFC15E", "#160C14", "#0F060D"]),
  mono: fam("Mono and red", ["#0A0A0A", "#151515", "#F5F5F5", "#A3A3A3", "#FF4D4D", "#D4D4D4", "#0A0A0A", "#050505"]),
};

export type ThemeKey = keyof typeof themes;
export const themeKeys = Object.keys(themes) as ThemeKey[];

const HEX = /^#[0-9a-f]{6}$/i;
export function onColor(hex: string) {
  if (!HEX.test(hex)) return undefined;
  const n = parseInt(hex.slice(1), 16);
  const lum = (0.299 * (n >> 16) + 0.587 * ((n >> 8) & 255) + 0.114 * (n & 255)) / 255;
  return lum > 0.6 ? "#0B0B0B" : "#FFFFFF";
}

/** CSS variables for the chosen theme. Accent is validated as #rrggbb before it is written into CSS. */
export function themeCss(key: string, accent: string) {
  const p = (themes[key as ThemeKey] ?? themes.blue).p;
  let css = `:root{--bg:${p[0]};--panel:${p[1]};--ink:${p[2]};--muted:${p[3]};--acc:${p[4]};--acc2:${p[5]};--on:${p[6]};--code:${p[7]};--line:color-mix(in srgb,var(--ink) 16%,transparent);color-scheme:dark}`;
  if (HEX.test(accent)) css += `:root{--acc:${accent};--on:${onColor(accent)}}`;
  return css;
}
