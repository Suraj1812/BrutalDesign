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
        <Reveal>
          <SectionHeading
            description="The interaction layer stays intentionally lightweight, but the important behavior is already in place."
            eyebrow="FAQ"
            title="Accessible primitives where behavior matters most."
          />
        </Reveal>

        <Reveal>
          <Accordion className="grid gap-4" collapsible type="single">
            {faqItems.map((item) => (
              <AccordionItem key={item.question} value={item.question}>
                <AccordionTrigger>{item.question}</AccordionTrigger>
                <AccordionContent>{item.answer}</AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </Reveal>
      </Container>
    </section>
  );
}
