import { CardShell } from "@/components/ui/card-shell";
import { Container } from "@/components/ui/container";

export default function Loading() {
  return (
    <main className="py-12 md:py-20">
      <Container className="space-y-6">
        <CardShell className="h-16 animate-pulse bg-brand-yellow" />
        <div className="grid gap-5 lg:grid-cols-2">
          <CardShell className="h-80 animate-pulse bg-brand-cyan" />
          <CardShell className="h-80 animate-pulse bg-brand-pink" />
        </div>
        <div className="grid gap-5 md:grid-cols-3">
          <CardShell className="h-40 animate-pulse bg-brand-green" />
          <CardShell className="h-40 animate-pulse bg-brand-yellow" />
          <CardShell className="h-40 animate-pulse bg-brand-orange" />
        </div>
      </Container>
    </main>
  );
}
