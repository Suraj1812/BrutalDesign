"use client";

import { useSyncExternalStore } from "react";
import * as DropdownMenu from "@radix-ui/react-dropdown-menu";
import { Check, ChevronDown, Palette } from "lucide-react";

import { buttonStyles } from "@/components/ui/button";
import { defaultTheme } from "@/lib/themes";
import { cn } from "@/lib/utils";
import { themeOptions, type ThemeName } from "@/lib/themes";
import { useTheme } from "@/components/theme/theme-provider";

const emptySubscribe = () => () => {};

function ThemePreview({ colors }: { colors: readonly string[] }) {
  return (
    <span className="flex items-center gap-1.5" aria-hidden="true">
      {colors.map((color) => (
        <span
          key={color}
          className="size-3 rounded-full border border-white/40"
          style={{ backgroundColor: color }}
        />
      ))}
    </span>
  );
}

export function ThemeSwitcher({
  className,
  align = "end",
  compact = false,
}: {
  className?: string;
  align?: "start" | "center" | "end";
  compact?: boolean;
}) {
  const { theme, setTheme } = useTheme();
  const isMounted = useSyncExternalStore(emptySubscribe, () => true, () => false);
  const activeTheme = themeOptions.find((option) => option.value === theme) ?? themeOptions[0];
  const fallbackTheme = themeOptions.find((option) => option.value === defaultTheme) ?? themeOptions[0];
  const triggerLabel = isMounted ? activeTheme.label : fallbackTheme.label;
  const triggerText = compact ? "Theme" : `Theme ${triggerLabel}`;

  return (
    <DropdownMenu.Root>
      <DropdownMenu.Trigger asChild>
        <button
          aria-label={`Change theme. Current theme: ${triggerLabel}`}
          className={buttonStyles({
            variant: "outline",
            size: "sm",
            className: cn("min-w-0 justify-between normal-case tracking-[0.08em]", className),
          })}
          type="button"
        >
          <span className="flex items-center gap-2">
            <Palette className="size-4" />
            <span>{triggerText}</span>
          </span>
          <ChevronDown className="size-4" />
        </button>
      </DropdownMenu.Trigger>

      <DropdownMenu.Portal>
        <DropdownMenu.Content
          align={align}
          className="theme-dropdown-panel z-50 w-[22rem] max-w-[calc(100vw-1rem)] p-2 sm:max-w-[calc(100vw-2rem)]"
          collisionPadding={12}
          sideOffset={8}
        >
          <DropdownMenu.Label className="px-3 pb-2 pt-1 text-xs uppercase tracking-[0.18em] text-foreground/55">
            Pick a visual system
          </DropdownMenu.Label>

          <DropdownMenu.RadioGroup
            onValueChange={(value) => setTheme(value as ThemeName)}
            value={theme}
          >
            {themeOptions.map((option) => (
              <DropdownMenu.RadioItem
                className="theme-dropdown-item relative cursor-pointer px-3 py-3 pr-12 outline-none"
                key={option.value}
                value={option.value}
              >
                <div className="min-w-0 space-y-1">
                  <div className="flex items-center gap-3">
                    <ThemePreview colors={option.preview} />
                    <span className="font-display text-sm uppercase tracking-[0.12em]">
                      {option.label}
                    </span>
                  </div>
                  <p className="break-words pr-1 text-sm leading-6 text-foreground/65">
                    {option.description}
                  </p>
                </div>
                <DropdownMenu.ItemIndicator asChild>
                  <span className="theme-icon-disc absolute right-3 top-3 flex size-8 shrink-0 items-center justify-center">
                    <Check className="size-4" />
                  </span>
                </DropdownMenu.ItemIndicator>
              </DropdownMenu.RadioItem>
            ))}
          </DropdownMenu.RadioGroup>
        </DropdownMenu.Content>
      </DropdownMenu.Portal>
    </DropdownMenu.Root>
  );
}
