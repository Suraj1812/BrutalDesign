import Link from "next/link";

import { buttonStyles } from "@/components/ui/button";
import { CardShell } from "@/components/ui/card-shell";
import { Container } from "@/components/ui/container";

export default function NotFound() {
  return (
    <main className="py-16 md:py-24">
      <Container>
        <CardShell className="mx-auto max-w-2xl space-y-6 bg-brand-yellow text-center">
          <p className="font-mono-brutal text-xs uppercase tracking-[0.22em] text-foreground/70">
            404
          </p>
          <h1 className="font-display text-4xl leading-none sm:text-5xl">
            This page wandered off the grid.
          </h1>
          <p className="text-base leading-7 text-foreground/75">
            The route does not exist yet, but the rest of the starter is still ready to ship.
          </p>
          <div className="flex flex-col justify-center gap-3 sm:flex-row">
            <Link className={buttonStyles({ variant: "highlight" })} href="/">
              Back home
            </Link>
            <Link className={buttonStyles({ variant: "outline" })} href="/#contact">
              Start a project
            </Link>
          </div>
        </CardShell>
      </Container>
    </main>
  );
}
