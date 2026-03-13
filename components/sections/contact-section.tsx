import { socialLinks } from "@/lib/constants";
import { ContactForm } from "@/components/forms/contact-form";
import { CardShell } from "@/components/ui/card-shell";
import { Container } from "@/components/ui/container";
import { Float, Reveal } from "@/components/ui/reveal";
import { SectionHeading } from "@/components/ui/section-heading";

export function ContactSection() {
  return (
    <section className="py-16 md:py-24" id="contact">
      <Container className="grid gap-8 lg:grid-cols-[0.9fr_1.1fr] lg:items-start">
        <Reveal className="space-y-6" variant="left">
          <SectionHeading
            description="The form is already wired with React Hook Form, Zod validation, and a server action stub so we can connect real delivery next."
            eyebrow="Contact"
            title="Put the project brief in motion."
          />

          <div className="grid gap-4">
            {socialLinks.map((item, index) => (
              <Reveal
                delay={index * 0.06}
                key={item.label}
                variant={index % 2 === 0 ? "left" : "right"}
              >
                <a href={item.href}>
                  <CardShell className="flex items-center justify-between gap-4 bg-brand-yellow">
                    <div>
                      <p className="font-display text-xl uppercase tracking-[0.12em]">{item.label}</p>
                      <p className="font-mono-brutal text-xs uppercase tracking-[0.18em] text-foreground/60">
                        Sharp handoff, fast response
                      </p>
                    </div>
                    <Float amplitude={4} delay={index * 0.08} duration={4 + index * 0.2}>
                      <span className="theme-icon-disc flex size-12 items-center justify-center bg-card">
                        <item.icon className="size-5" />
                      </span>
                    </Float>
                  </CardShell>
                </a>
              </Reveal>
            ))}
          </div>
        </Reveal>

        <Reveal delay={0.12} variant="right">
          <CardShell className="bg-card">
            <ContactForm />
          </CardShell>
        </Reveal>
      </Container>
    </section>
  );
}
