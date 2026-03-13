import { ThemeBrandName } from "@/components/branding/theme-brand";
import { Container } from "@/components/ui/container";
import { navItems } from "@/lib/constants";

export function SiteFooter() {
  const year = new Date().getFullYear();

  return (
    <footer className="theme-footer py-10">
      <Container className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
        <div className="space-y-3">
          <p className="font-display text-2xl uppercase tracking-[0.18em]">
            <ThemeBrandName />
          </p>
          <p className="max-w-xl text-sm leading-7 text-foreground/70">
            A bold Next.js starter built around packages, tokens, reusable sections, and accessible interaction patterns.
          </p>
          <p className="font-mono-brutal text-xs uppercase tracking-[0.18em] text-foreground/55">
            © {year} <ThemeBrandName />
          </p>
        </div>

        <div className="flex flex-wrap gap-3">
          {navItems.map((item) => (
            <a
              key={item.href}
              className="theme-chip theme-lift font-display bg-brand-yellow px-4 py-2 text-xs uppercase tracking-[0.18em]"
              href={item.href}
            >
              {item.label}
            </a>
          ))}
        </div>
      </Container>
    </footer>
  );
}
