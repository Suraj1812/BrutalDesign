import { socialLinks } from "@/lib/constants";
import { ContactForm } from "@/components/forms/contact-form";
import { CardShell } from "@/components/ui/card-shell";
import { Container } from "@/components/ui/container";
import { Reveal } from "@/components/ui/reveal";
import { SectionHeading } from "@/components/ui/section-heading";

export function ContactSection() {
  return (
    <section className="py-16 md:py-24" id="contact">
      <Container className="grid gap-8 lg:grid-cols-[0.9fr_1.1fr] lg:items-start">
        <Reveal className="space-y-6">
          <SectionHeading
            description="The form is already wired with React Hook Form, Zod validation, and a server action stub so we can connect real delivery next."
            eyebrow="Contact"
            title="Put the project brief in motion."
          />

          <div className="grid gap-4">
            {socialLinks.map((item, index) => (
              <Reveal delay={index * 0.05} key={item.label}>
                <a href={item.href}>
                  <CardShell className="flex items-center justify-between gap-4 bg-brand-yellow">
                    <div>
                      <p className="font-display text-xl uppercase tracking-[0.12em]">{item.label}</p>
                      <p className="font-mono-brutal text-xs uppercase tracking-[0.18em] text-foreground/60">
                        Sharp handoff, fast response
                      </p>
                    </div>
                    <span className="flex size-12 items-center justify-center rounded-full border-[4px] border-black bg-card shadow-brutal-sm">
                      <item.icon className="size-5" />
                    </span>
                  </CardShell>
                </a>
              </Reveal>
            ))}
          </div>
        </Reveal>

        <Reveal delay={0.08}>
          <CardShell className="bg-card">
            <ContactForm />
          </CardShell>
        </Reveal>
      </Container>
    </section>
  );
}
