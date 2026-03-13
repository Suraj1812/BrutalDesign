"use client";

import * as Dialog from "@radix-ui/react-dialog";
import { Menu, X } from "lucide-react";
import Link from "next/link";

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
          className="md:hidden"
          size="sm"
          variant="outline"
        >
          <Menu className="size-4" />
          Menu
        </Button>
      </Dialog.Trigger>
      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 z-40 bg-black/35" />
        <Dialog.Content className="theme-dropdown-panel fixed inset-x-4 top-4 z-50 p-5 focus:outline-none md:hidden">
          <div className="flex items-center justify-between gap-4">
            <Dialog.Title asChild>
              <div className="flex items-center gap-3">
                <LogoMark />
                <div>
                  <p className="font-display text-lg uppercase tracking-[0.18em]">Brutal Design</p>
                  <p className="font-mono-brutal text-xs uppercase tracking-[0.2em] text-foreground/60">
                    Package-based starter
                  </p>
                </div>
              </div>
            </Dialog.Title>
            <Dialog.Close asChild>
              <Button aria-label="Close navigation" size="sm" variant="secondary">
                <X className="size-4" />
                Close
              </Button>
            </Dialog.Close>
          </div>

          <div className="mt-6">
            <ThemeSwitcher align="start" className="w-full" />
          </div>

          <div className="mt-5 flex flex-col gap-3">
            {navItems.map((item) => (
              <Dialog.Close asChild key={item.href}>
                <Link className={buttonStyles({ variant: "outline", className: "justify-between" })} href={item.href}>
                  {item.label}
                </Link>
              </Dialog.Close>
            ))}
          </div>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
