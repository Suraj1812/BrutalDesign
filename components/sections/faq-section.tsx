import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Container } from "@/components/ui/container";
import { Reveal } from "@/components/ui/reveal";
import { SectionHeading } from "@/components/ui/section-heading";
import { faqItems } from "@/lib/constants";

export function FAQSection() {
  return (
    <section className="py-16 md:py-24" id="faq">
      <Container className="space-y-10">
        <Reveal variant="right">
          <SectionHeading
            description="The interaction layer stays intentionally lightweight, but the important behavior is already in place."
            eyebrow="FAQ"
            title="Accessible primitives where behavior matters most."
          />
        </Reveal>

        <Reveal delay={0.05}>
          <Accordion className="grid gap-4" collapsible type="single">
            {faqItems.map((item, index) => (
              <Reveal
                delay={index * 0.05}
                key={item.question}
                variant={index % 2 === 0 ? "left" : "right"}
              >
                <AccordionItem value={item.question}>
                  <AccordionTrigger>{item.question}</AccordionTrigger>
                  <AccordionContent>{item.answer}</AccordionContent>
                </AccordionItem>
              </Reveal>
            ))}
          </Accordion>
        </Reveal>
      </Container>
    </section>
  );
}
