import Link from "next/link";

import { ThemeBrandCaption, ThemeBrandName } from "@/components/branding/theme-brand";
import { LogoMark } from "@/components/icons/logo-mark";
import { MobileNav } from "@/components/layout/mobile-nav";
import { ThemeSwitcher } from "@/components/theme/theme-switcher";
import { buttonStyles } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { navItems } from "@/lib/constants";

export function SiteHeader() {
  return (
    <header className="theme-header sticky top-0 z-30">
      <Container className="flex h-20 items-center gap-3 sm:gap-4 xl:gap-6">
        <Link className="mr-auto flex min-w-0 shrink-0 items-center gap-3" href="/">
          <LogoMark />
          <div className="min-w-0">
            <p className="font-display whitespace-nowrap text-base uppercase tracking-[0.18em] sm:text-lg">
              <ThemeBrandName />
            </p>
            <p className="font-mono-brutal hidden whitespace-nowrap text-xs uppercase tracking-[0.2em] text-foreground/60 2xl:block">
              <ThemeBrandCaption />
            </p>
          </div>
        </Link>

        <nav
          aria-label="Primary"
          className="hidden min-w-0 flex-1 items-center justify-center gap-2 xl:flex"
        >
          {navItems.map((item) => (
            <a
              key={item.href}
              className={buttonStyles({
                variant: "outline",
                size: "sm",
                className: "px-3 xl:px-4",
              })}
              href={item.href}
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="flex shrink-0 items-center gap-2 sm:gap-3">
          <ThemeSwitcher className="hidden xl:inline-flex" compact />
          <a
            className={buttonStyles({
              variant: "highlight",
              size: "sm",
              className: "hidden sm:inline-flex px-3 xl:px-4",
            })}
            href="#contact"
          >
            Start Project
          </a>
          <MobileNav />
        </div>
      </Container>
    </header>
  );
}
