import { CardShell } from "@/components/ui/card-shell";
import { Container } from "@/components/ui/container";
import { Reveal } from "@/components/ui/reveal";
import { SectionHeading } from "@/components/ui/section-heading";
import { testimonials } from "@/lib/constants";

export function TestimonialsSection() {
  return (
    <section className="py-16 md:py-24" id="proof">
      <Container className="space-y-10">
        <Reveal variant="right">
          <SectionHeading
            description="The layout leaves room for social proof without smoothing out the sharp visual personality."
            eyebrow="Proof"
            title="Bold design still needs trust-building blocks."
          />
        </Reveal>

        <div className="grid gap-5 lg:grid-cols-3">
          {testimonials.map((item, index) => (
            <Reveal
              delay={index * 0.07}
              key={item.name}
              variant={index === 1 ? "pop" : "tilt"}
            >
              <CardShell className={`h-full space-y-5 ${item.accent}`}>
                <p className="text-lg leading-8 text-foreground">“{item.quote}”</p>
                <div className="theme-divider-top pt-4">
                  <p className="font-display text-xl uppercase tracking-[0.12em]">{item.name}</p>
                  <p className="font-mono-brutal text-xs uppercase tracking-[0.18em] text-foreground/70">
                    {item.role}
                  </p>
                </div>
              </CardShell>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
