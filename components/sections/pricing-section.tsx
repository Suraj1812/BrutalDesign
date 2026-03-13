import { Check } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { CardShell } from "@/components/ui/card-shell";
import { Container } from "@/components/ui/container";
import { Reveal } from "@/components/ui/reveal";
import { SectionHeading } from "@/components/ui/section-heading";
import { pricingPlans } from "@/lib/constants";

export function PricingSection() {
  return (
    <section className="py-16 md:py-24" id="pricing">
      <Container className="space-y-10">
        <Reveal>
          <SectionHeading
            description="Each tier is framed around scope and reuse so the site can expand without throwing away the initial system."
            eyebrow="Pricing"
            title="Three offers with one shared visual language."
          />
        </Reveal>

        <div className="grid gap-5 lg:grid-cols-3">
          {pricingPlans.map((plan, index) => (
            <Reveal delay={index * 0.06} key={plan.name}>
              <CardShell className={`flex h-full flex-col ${plan.accent} ${plan.highlight ? "lg:-translate-y-4" : ""}`}>
                <div className="flex items-start justify-between gap-4">
                  <div className="space-y-3">
                    <h3 className="font-display text-3xl leading-none">{plan.name}</h3>
                    <p className="text-sm leading-7 text-foreground/75">{plan.description}</p>
                  </div>
                  {plan.highlight ? <Badge className="bg-card">Best value</Badge> : null}
                </div>

                <div className="my-8 border-y-[4px] border-black py-6">
                  <p className="font-display text-5xl leading-none">{plan.price}</p>
                  <p className="mt-2 font-mono-brutal text-xs uppercase tracking-[0.18em] text-foreground/70">
                    Project base price
                  </p>
                </div>

                <ul className="mt-auto space-y-3">
                  {plan.features.map((feature) => (
                    <li className="flex items-start gap-3 text-sm leading-7" key={feature}>
                      <span className="mt-1 flex size-6 shrink-0 items-center justify-center rounded-full border-[3px] border-black bg-card shadow-brutal-sm">
                        <Check className="size-3" />
                      </span>
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </CardShell>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
