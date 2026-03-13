import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "left",
}: {
  eyebrow: string;
  title: string;
  description: string;
  align?: "left" | "center";
}) {
  return (
    <div className={cn("space-y-4", align === "center" && "mx-auto max-w-2xl text-center")}>
      <Badge className="bg-brand-yellow">{eyebrow}</Badge>
      <div className="space-y-3">
        <h2 className="font-display text-3xl leading-none sm:text-4xl md:text-5xl">
          {title}
        </h2>
        <p className="max-w-2xl text-base leading-7 text-foreground/75">{description}</p>
      </div>
    </div>
  );
}
