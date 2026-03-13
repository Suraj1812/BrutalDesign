import { ArrowRight, Sparkles } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { buttonStyles } from "@/components/ui/button";
import { CardShell } from "@/components/ui/card-shell";
import { Container } from "@/components/ui/container";
import { Float, Reveal } from "@/components/ui/reveal";
import { heroStats } from "@/lib/constants";

export function HeroSection() {
  const buildCards = [
    {
      title: "Foundation",
      description: "Tokens, fonts, utilities, and UI primitives",
      className: "-rotate-1 bg-brand-yellow",
      variant: "left" as const,
    },
    {
      title: "Sections",
      description: "Hero, features, proof, pricing, FAQ, and contact",
      className: "translate-x-3 rotate-1 bg-brand-cyan",
      variant: "right" as const,
    },
    {
      title: "Logic",
      description: "Validated forms, mobile nav, motion, and server actions",
      className: "-rotate-1 bg-brand-pink",
      variant: "left" as const,
    },
  ];

  return (
    <section className="overflow-hidden py-12 md:py-20">
      <Container className="grid gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
        <div className="space-y-8">
          <div className="space-y-5">
            <Reveal variant="pop">
              <Badge className="bg-brand-cyan">Neobrutal Next.js starter</Badge>
            </Reveal>
            <Reveal delay={0.05}>
              <h1 className="font-display max-w-4xl text-5xl leading-none sm:text-6xl lg:text-7xl">
                Build loud websites with a real package stack, not a brittle pile of CDN links.
              </h1>
            </Reveal>
            <Reveal delay={0.12}>
              <p className="max-w-2xl text-lg leading-8 text-foreground/75">
                This foundation uses Next.js App Router, Tailwind, Motion, Lucide, Radix, and Zod in the way modern docs actually recommend, then wraps it in a sharp neobrutal system.
              </p>
            </Reveal>
          </div>

          <Reveal className="flex flex-col gap-4 sm:flex-row" delay={0.18} variant="pop">
            <a className={buttonStyles({ variant: "highlight", size: "lg" })} href="#contact">
              Start the build
              <ArrowRight className="size-4" />
            </a>
            <a className={buttonStyles({ variant: "outline", size: "lg" })} href="#features">
              See the system
            </a>
          </Reveal>

          <div className="grid gap-4 sm:grid-cols-3">
            {heroStats.map((stat, index) => (
              <Reveal delay={0.22 + index * 0.06} key={stat.label} variant={index === 1 ? "pop" : "up"}>
                <CardShell className="bg-card p-5">
                  <p className="font-mono-brutal text-xs uppercase tracking-[0.2em] text-foreground/60">
                    {stat.label}
                  </p>
                  <p className="font-display mt-3 text-3xl leading-none">{stat.value}</p>
                </CardShell>
              </Reveal>
            ))}
          </div>
        </div>

        <div className="relative">
          <Float
            amplitude={7}
            className="theme-ornament absolute -left-6 top-10 hidden size-20 rounded-[1.2rem] bg-brand-pink md:block"
            duration={4.6}
          />
          <Float
            amplitude={10}
            className="theme-ornament absolute -right-6 bottom-12 hidden size-24 rounded-full bg-brand-yellow md:block"
            delay={0.3}
            duration={5.3}
            rotate={3}
          />

          <Reveal className="relative" delay={0.12} variant="left">
            <CardShell className="relative overflow-hidden bg-canvas p-6 md:p-8">
              <Reveal delay={0.08} variant="right">
                <div className="theme-panel mb-6 flex items-center justify-between bg-card px-4 py-3">
                  <div>
                    <p className="font-display text-sm uppercase tracking-[0.18em]">Build rhythm</p>
                    <p className="text-sm text-foreground/65">Foundation to launch polish</p>
                  </div>
                  <Float amplitude={4} duration={4.2}>
                    <div className="theme-chip flex items-center gap-2 bg-brand-green px-3 py-1">
                      <Sparkles className="size-4" />
                      <span className="font-display text-xs uppercase tracking-[0.18em]">Ready</span>
                    </div>
                  </Float>
                </div>
              </Reveal>

              <div className="grid gap-4">
                {buildCards.map((card, index) => (
                  <Reveal
                    delay={0.14 + index * 0.08}
                    key={card.title}
                    variant={card.variant}
                  >
                    <CardShell className={card.className}>
                      <p className="font-mono-brutal text-xs uppercase tracking-[0.18em] text-foreground/65">
                        {card.title}
                      </p>
                      <p className="font-display mt-3 text-2xl leading-none">
                        {card.description}
                      </p>
                    </CardShell>
                  </Reveal>
                ))}
              </div>
            </CardShell>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
