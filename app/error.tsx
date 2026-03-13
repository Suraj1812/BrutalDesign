"use client";

import { useEffect } from "react";
import Link from "next/link";

import { buttonStyles } from "@/components/ui/button";
import { CardShell } from "@/components/ui/card-shell";
import { Container } from "@/components/ui/container";

export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <html lang="en">
      <body>
        <main className="py-16 md:py-24">
          <Container>
            <CardShell className="mx-auto max-w-2xl space-y-6 bg-brand-pink text-center">
              <p className="font-mono-brutal text-xs uppercase tracking-[0.22em] text-foreground/70">
                Unexpected error
              </p>
              <h1 className="font-display text-4xl leading-none sm:text-5xl">
                Something snapped harder than intended.
              </h1>
              <p className="text-base leading-7 text-foreground/75">
                The app hit an unexpected error. You can try the route again or jump back to the homepage.
              </p>
              <div className="flex flex-col justify-center gap-3 sm:flex-row">
                <button
                  className={buttonStyles({ variant: "highlight" })}
                  onClick={() => reset()}
                  type="button"
                >
                  Try again
                </button>
                <Link className={buttonStyles({ variant: "outline" })} href="/">
                  Go home
                </Link>
              </div>
            </CardShell>
          </Container>
        </main>
      </body>
    </html>
  );
}
