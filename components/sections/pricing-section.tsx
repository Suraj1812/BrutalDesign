import { Check } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { CardShell } from "@/components/ui/card-shell";
import { Container } from "@/components/ui/container";
import { Float, Reveal, RevealList, RevealListItem } from "@/components/ui/reveal";
import { SectionHeading } from "@/components/ui/section-heading";
import { pricingPlans } from "@/lib/constants";

export function PricingSection() {
  return (
    <section className="py-16 md:py-24" id="pricing">
      <Container className="space-y-10">
        <Reveal variant="left">
          <SectionHeading
            description="Each tier is framed around scope and reuse so the site can expand without throwing away the initial system."
            eyebrow="Pricing"
            title="Three offers with one shared visual language."
          />
        </Reveal>

        <div className="grid gap-5 lg:grid-cols-3">
          {pricingPlans.map((plan, index) => (
            <Reveal
              delay={index * 0.08}
              key={plan.name}
              variant={plan.highlight ? "pop" : index === 0 ? "left" : "right"}
            >
              <CardShell className={`flex h-full flex-col ${plan.accent} ${plan.highlight ? "lg:-translate-y-4" : ""}`}>
                <div className="flex items-start justify-between gap-4">
                  <div className="space-y-3">
                    <h3 className="font-display text-3xl leading-none">{plan.name}</h3>
                    <p className="text-sm leading-7 text-foreground/75">{plan.description}</p>
                  </div>
                  {plan.highlight ? (
                    <Float amplitude={4} duration={4.1}>
                      <Badge className="bg-card">Best value</Badge>
                    </Float>
                  ) : null}
                </div>

                <div className="theme-divider-y my-8 py-6">
                  <p className="font-display text-5xl leading-none">{plan.price}</p>
                  <p className="mt-2 font-mono-brutal text-xs uppercase tracking-[0.18em] text-foreground/70">
                    Project base price
                  </p>
                </div>

                <RevealList className="mt-auto space-y-3">
                  {plan.features.map((feature) => (
                    <RevealListItem
                      className="flex items-start gap-3 text-sm leading-7"
                      key={feature}
                      variant="left"
                    >
                      <span className="theme-icon-disc mt-1 flex size-6 shrink-0 items-center justify-center bg-card">
                        <Check className="size-3" />
                      </span>
                      <span>{feature}</span>
                    </RevealListItem>
                  ))}
                </RevealList>
              </CardShell>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
