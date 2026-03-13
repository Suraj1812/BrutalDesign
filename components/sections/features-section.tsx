import { SectionHeading } from "@/components/ui/section-heading";
import { CardShell } from "@/components/ui/card-shell";
import { Container } from "@/components/ui/container";
import { Reveal } from "@/components/ui/reveal";
import { featureItems } from "@/lib/constants";

export function FeaturesSection() {
  return (
    <section className="py-16 md:py-24" id="features">
      <Container className="space-y-10">
        <Reveal>
          <SectionHeading
            description="The stack and styling rules are intentionally opinionated so the site feels consistent from the first component onward."
            eyebrow="Core system"
            title="Small reusable pieces first, bigger page blocks second."
          />
        </Reveal>

        <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {featureItems.map((item, index) => (
            <Reveal delay={index * 0.05} key={item.title}>
              <CardShell className="h-full space-y-5">
                <div
                  className={`theme-ornament flex size-14 items-center justify-center rounded-[1rem] ${item.accent}`}
                >
                  <item.icon className="size-6" />
                </div>
                <div className="space-y-3">
                  <h3 className="font-display text-2xl leading-none">{item.title}</h3>
                  <p className="text-sm leading-7 text-foreground/75">{item.description}</p>
                </div>
              </CardShell>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
