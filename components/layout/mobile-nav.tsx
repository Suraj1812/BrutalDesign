"use client";

import * as Dialog from "@radix-ui/react-dialog";
import { Menu, X } from "lucide-react";

import { ThemeBrandCaption, ThemeBrandName } from "@/components/branding/theme-brand";
import { LogoMark } from "@/components/icons/logo-mark";
import { ThemeSwitcher } from "@/components/theme/theme-switcher";
import { Button, buttonStyles } from "@/components/ui/button";
import { navItems } from "@/lib/constants";

export function MobileNav() {
  return (
    <Dialog.Root>
      <Dialog.Trigger asChild>
        <Button
          aria-label="Open navigation"
          className="xl:hidden"
          size="sm"
          variant="outline"
        >
          <Menu className="size-4" />
          <span className="hidden sm:inline">Menu</span>
        </Button>
      </Dialog.Trigger>
      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 z-40 bg-black/35" />
        <Dialog.Content className="theme-dropdown-panel fixed inset-x-3 top-3 z-50 max-h-[calc(100vh-1.5rem)] overflow-y-auto p-4 focus:outline-none sm:inset-x-4 sm:top-4 sm:p-5 xl:hidden">
          <div className="flex items-center justify-between gap-4">
            <Dialog.Title asChild>
              <div className="flex items-center gap-3">
                <LogoMark />
                <div className="min-w-0">
                  <p className="font-display text-base uppercase tracking-[0.18em] sm:text-lg">
                    <ThemeBrandName />
                  </p>
                  <p className="font-mono-brutal hidden text-xs uppercase tracking-[0.2em] text-foreground/60 sm:block">
                    <ThemeBrandCaption />
                  </p>
                </div>
              </div>
            </Dialog.Title>
            <Dialog.Close asChild>
              <Button aria-label="Close navigation" size="sm" variant="secondary">
                <X className="size-4" />
                <span className="hidden sm:inline">Close</span>
              </Button>
            </Dialog.Close>
          </div>

          <div className="mt-6">
            <ThemeSwitcher align="center" className="w-full" />
          </div>

          <div className="mt-5 flex flex-col gap-3">
            <Dialog.Close asChild>
              <a className={buttonStyles({ variant: "highlight", className: "justify-between" })} href="#contact">
                Start Project
              </a>
            </Dialog.Close>
            {navItems.map((item) => (
              <Dialog.Close asChild key={item.href}>
                <a className={buttonStyles({ variant: "outline", className: "justify-between" })} href={item.href}>
                  {item.label}
                </a>
              </Dialog.Close>
            ))}
          </div>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
