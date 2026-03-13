export const themeStorageKey = "brutal-design-theme";

export const defaultTheme = "neo" as const;

export const themeOptions = [
  {
    value: "neo",
    label: "Neo-brutalism",
    description: "Hard borders, offset shadows, loud color hits.",
    preview: ["#ffd84d", "#00c2ff", "#ff8ed8"],
    brand: {
      name: "Brutal Neo",
      shortName: "Neo",
      monogram: "BN",
      caption: "Neo-brutal package stack",
      iconBackground: "#ff5a36",
      iconForeground: "#ffffff",
      iconAccent: "#ffd84d",
      iconPath: "/theme-icons/neo.svg",
    },
    meta: {
      applicationName: "Brutal Neo",
      title: "Brutal Neo | Neo-brutalism Next.js starter",
      description:
        "Brutal Neo brings hard borders, offset shadows, loud colors, and a punchy package-first Next.js stack.",
      themeColor: "#ff5a36",
    },
  },
  {
    value: "glass",
    label: "Glassmorphism",
    description: "Translucent panels, blur, and airy layered color.",
    preview: ["rgba(255,255,255,0.82)", "rgba(0,194,255,0.4)", "rgba(255,142,216,0.45)"],
    brand: {
      name: "Brutal Glass",
      shortName: "Glass",
      monogram: "BG",
      caption: "Glass-first package stack",
      iconBackground: "#dff4ff",
      iconForeground: "#16324a",
      iconAccent: "#ff8ed8",
      iconPath: "/theme-icons/glass.svg",
    },
    meta: {
      applicationName: "Brutal Glass",
      title: "Brutal Glass | Glassmorphism Next.js starter",
      description:
        "Brutal Glass layers translucent panels, airy color, and the same package-first Next.js foundation underneath.",
      themeColor: "#8ac7ee",
    },
  },
  {
    value: "soft",
    label: "Neumorphism",
    description: "Soft UI surfaces with dual shadows and rounded depth.",
    preview: ["#eef2f8", "#bfd7ec", "#f2d2df"],
    brand: {
      name: "Brutal Soft",
      shortName: "Soft",
      monogram: "BS",
      caption: "Soft UI package stack",
      iconBackground: "#e8eef6",
      iconForeground: "#314255",
      iconAccent: "#f0d0de",
      iconPath: "/theme-icons/soft.svg",
    },
    meta: {
      applicationName: "Brutal Soft",
      title: "Brutal Soft | Neumorphism Next.js starter",
      description:
        "Brutal Soft wraps the starter in soft surfaces, inset depth cues, and a calm neumorphism system.",
      themeColor: "#dfe7f2",
    },
  },
] as const;

export type ThemeName = (typeof themeOptions)[number]["value"];
export type ThemeOption = (typeof themeOptions)[number];

const themeNames = new Set<ThemeName>(themeOptions.map((theme) => theme.value));
const themesByName = Object.fromEntries(
  themeOptions.map((theme) => [theme.value, theme]),
) as Record<ThemeName, ThemeOption>;

export function isThemeName(value: string | null | undefined): value is ThemeName {
  return Boolean(value && themeNames.has(value as ThemeName));
}

export function getThemeOption(theme: ThemeName) {
  return themesByName[theme];
}

export function getThemeIconHref(theme: ThemeName) {
  return getThemeOption(theme).brand.iconPath;
}
