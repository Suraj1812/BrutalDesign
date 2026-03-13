"use client";

import { useSyncExternalStore } from "react";

import { useTheme } from "@/components/theme/theme-provider";
import { defaultTheme, getThemeOption } from "@/lib/themes";

const emptySubscribe = () => () => {};

export function useResolvedThemeOption() {
  const { theme } = useTheme();
  const isHydrated = useSyncExternalStore(emptySubscribe, () => true, () => false);

  return getThemeOption(isHydrated ? theme : defaultTheme);
}

export function ThemeBrandName() {
  return <>{useResolvedThemeOption().brand.name}</>;
}

export function ThemeBrandCaption() {
  return <>{useResolvedThemeOption().brand.caption}</>;
}
