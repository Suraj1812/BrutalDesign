"use client";

import Image from "next/image";

import { useResolvedThemeOption } from "@/components/branding/theme-brand";

export function LogoMark() {
  const activeTheme = useResolvedThemeOption();

  return (
    <Image
      alt={`${activeTheme.brand.name} logo`}
      className="h-12 w-12 shrink-0"
      height={48}
      priority
      src={activeTheme.brand.iconPath}
      width={48}
    />
  );
}
