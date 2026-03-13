export const themeStorageKey = "brutal-design-theme";

export const defaultTheme = "neo" as const;

export const themeOptions = [
  {
    value: "neo",
    label: "Neo-brutalism",
    description: "Hard borders, offset shadows, loud color hits.",
    preview: ["#ffd84d", "#00c2ff", "#ff8ed8"],
  },
  {
    value: "glass",
    label: "Glassmorphism",
    description: "Translucent panels, blur, and airy layered color.",
    preview: ["rgba(255,255,255,0.82)", "rgba(0,194,255,0.4)", "rgba(255,142,216,0.45)"],
  },
  {
    value: "soft",
    label: "Neumorphism",
    description: "Soft UI surfaces with dual shadows and rounded depth.",
    preview: ["#eef2f8", "#bfd7ec", "#f2d2df"],
  },
] as const;

export type ThemeName = (typeof themeOptions)[number]["value"];

const themeNames = new Set<ThemeName>(themeOptions.map((theme) => theme.value));

export function isThemeName(value: string | null | undefined): value is ThemeName {
  return Boolean(value && themeNames.has(value as ThemeName));
}
