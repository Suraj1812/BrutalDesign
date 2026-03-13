import Link from "next/link";
import { ArrowRight, Sparkles } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { buttonStyles } from "@/components/ui/button";
import { CardShell } from "@/components/ui/card-shell";
import { Container } from "@/components/ui/container";
import { Reveal } from "@/components/ui/reveal";
import { heroStats } from "@/lib/constants";

export function HeroSection() {
  return (
    <section className="overflow-hidden py-12 md:py-20">
      <Container className="grid gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
        <Reveal className="space-y-8">
          <div className="space-y-5">
            <Badge className="bg-brand-cyan">Neobrutal Next.js starter</Badge>
            <h1 className="font-display max-w-4xl text-5xl leading-none sm:text-6xl lg:text-7xl">
              Build loud websites with a real package stack, not a brittle pile of CDN links.
            </h1>
            <p className="max-w-2xl text-lg leading-8 text-foreground/75">
              This foundation uses Next.js App Router, Tailwind, Motion, Lucide, Radix, and Zod in the way modern docs actually recommend, then wraps it in a sharp neobrutal system.
            </p>
          </div>

          <div className="flex flex-col gap-4 sm:flex-row">
            <Link className={buttonStyles({ variant: "highlight", size: "lg" })} href="#contact">
              Start the build
              <ArrowRight className="size-4" />
            </Link>
            <Link className={buttonStyles({ variant: "outline", size: "lg" })} href="#features">
              See the system
            </Link>
          </div>

          <div className="grid gap-4 sm:grid-cols-3">
            {heroStats.map((stat, index) => (
              <Reveal delay={index * 0.06} key={stat.label}>
                <CardShell className="bg-card p-5">
                  <p className="font-mono-brutal text-xs uppercase tracking-[0.2em] text-foreground/60">
                    {stat.label}
                  </p>
                  <p className="font-display mt-3 text-3xl leading-none">{stat.value}</p>
                </CardShell>
              </Reveal>
            ))}
          </div>
        </Reveal>

        <Reveal className="relative" delay={0.12}>
          <div className="absolute -left-6 top-10 hidden size-20 rounded-[1.2rem] border-[4px] border-black bg-brand-pink shadow-brutal-md md:block" />
          <div className="absolute -right-6 bottom-12 hidden size-24 rotate-12 rounded-full border-[4px] border-black bg-brand-yellow shadow-brutal-sm md:block" />

          <CardShell className="relative overflow-hidden bg-canvas p-6 md:p-8">
            <div className="mb-6 flex items-center justify-between rounded-[1rem] border-[4px] border-black bg-card px-4 py-3 shadow-brutal-sm">
              <div>
                <p className="font-display text-sm uppercase tracking-[0.18em]">Build rhythm</p>
                <p className="text-sm text-foreground/65">Foundation to launch polish</p>
              </div>
              <div className="flex items-center gap-2 rounded-full border-[3px] border-black bg-brand-green px-3 py-1 shadow-brutal-sm">
                <Sparkles className="size-4" />
                <span className="font-display text-xs uppercase tracking-[0.18em]">Ready</span>
              </div>
            </div>

            <div className="grid gap-4">
              <CardShell className="-rotate-1 bg-brand-yellow">
                <p className="font-mono-brutal text-xs uppercase tracking-[0.18em] text-foreground/65">
                  Foundation
                </p>
                <p className="font-display mt-3 text-2xl leading-none">
                  Tokens, fonts, utilities, and UI primitives
                </p>
              </CardShell>

              <CardShell className="translate-x-3 rotate-1 bg-brand-cyan">
                <p className="font-mono-brutal text-xs uppercase tracking-[0.18em] text-foreground/65">
                  Sections
                </p>
                <p className="font-display mt-3 text-2xl leading-none">
                  Hero, features, proof, pricing, FAQ, and contact
                </p>
              </CardShell>

              <CardShell className="-rotate-1 bg-brand-pink">
                <p className="font-mono-brutal text-xs uppercase tracking-[0.18em] text-foreground/65">
                  Logic
                </p>
                <p className="font-display mt-3 text-2xl leading-none">
                  Validated forms, mobile nav, motion, and server actions
                </p>
              </CardShell>
            </div>
          </CardShell>
        </Reveal>
      </Container>
    </section>
  );
}
