import Link from "next/link";

import { LogoMark } from "@/components/icons/logo-mark";
import { MobileNav } from "@/components/layout/mobile-nav";
import { ThemeSwitcher } from "@/components/theme/theme-switcher";
import { buttonStyles } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { navItems } from "@/lib/constants";

export function SiteHeader() {
  return (
    <header className="theme-header sticky top-0 z-30">
      <Container className="flex h-20 items-center justify-between gap-6">
        <Link className="flex items-center gap-3" href="/">
          <LogoMark />
          <div>
            <p className="font-display text-lg uppercase tracking-[0.18em]">Brutal Design</p>
            <p className="font-mono-brutal text-xs uppercase tracking-[0.2em] text-foreground/60">
              Next.js package stack
            </p>
          </div>
        </Link>

        <nav aria-label="Primary" className="hidden items-center gap-2 md:flex">
          {navItems.map((item) => (
            <Link
              key={item.href}
              className={buttonStyles({ variant: "outline", size: "sm" })}
              href={item.href}
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <ThemeSwitcher className="hidden md:inline-flex" />
          <Link
            className={buttonStyles({ variant: "highlight", size: "sm", className: "hidden md:inline-flex" })}
            href="#contact"
          >
            Start Project
          </Link>
          <MobileNav />
        </div>
      </Container>
    </header>
  );
}
