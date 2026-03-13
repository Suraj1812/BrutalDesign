"use client";

import { useState, useTransition } from "react";
import { zodResolver } from "@hookform/resolvers/zod";
import { ArrowUpRight, LoaderCircle } from "lucide-react";
import { useForm } from "react-hook-form";

import { submitContactForm } from "@/app/actions";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { contactSchema, type ContactFormValues } from "@/lib/validations";

const budgetOptions = [
  { label: "$3k - $5k", value: "starter" },
  { label: "$5k - $9k", value: "growth" },
  { label: "$9k - $15k", value: "launch" },
  { label: "$15k+", value: "enterprise" },
] as const;

export function ContactForm() {
  const [isPending, startTransition] = useTransition();
  const [serverMessage, setServerMessage] = useState<string | null>(null);
  const [serverState, setServerState] = useState<"idle" | "success" | "error">("idle");

  const form = useForm<ContactFormValues>({
    resolver: zodResolver(contactSchema),
    defaultValues: {
      name: "",
      email: "",
      company: "",
      budget: "growth",
      message: "",
    },
  });

  const onSubmit = form.handleSubmit((values) => {
    setServerMessage(null);
    setServerState("idle");

    startTransition(async () => {
      const result = await submitContactForm(values);

      if (result.status === "success") {
        setServerState("success");
        setServerMessage(result.message);
        form.reset();
        return;
      }

      setServerState("error");
      setServerMessage(result.message);

      Object.entries(result.fieldErrors ?? {}).forEach(([field, messages]) => {
        const message = messages?.[0];

        if (message) {
          form.setError(field as keyof ContactFormValues, { message });
        }
      });
    });
  });

  return (
    <form className="space-y-5" noValidate onSubmit={onSubmit}>
      <div className="grid gap-5 md:grid-cols-2">
        <div className="space-y-2">
          <Label htmlFor="name">Name</Label>
          <Input
            aria-describedby={form.formState.errors.name ? "name-error" : undefined}
            aria-invalid={Boolean(form.formState.errors.name)}
            autoComplete="name"
            id="name"
            placeholder="Avery Stone"
            {...form.register("name")}
          />
          {form.formState.errors.name ? (
            <p className="text-sm text-brand-orange" id="name-error">
              {form.formState.errors.name.message}
            </p>
          ) : null}
        </div>

        <div className="space-y-2">
          <Label htmlFor="email">Email</Label>
          <Input
            aria-describedby={form.formState.errors.email ? "email-error" : undefined}
            aria-invalid={Boolean(form.formState.errors.email)}
            autoComplete="email"
            id="email"
            placeholder="avery@company.com"
            type="email"
            {...form.register("email")}
          />
          {form.formState.errors.email ? (
            <p className="text-sm text-brand-orange" id="email-error">
              {form.formState.errors.email.message}
            </p>
          ) : null}
        </div>
      </div>

      <div className="grid gap-5 md:grid-cols-2">
        <div className="space-y-2">
          <Label htmlFor="company">Company</Label>
          <Input
            autoComplete="organization"
            id="company"
            placeholder="Studio or product name"
            {...form.register("company")}
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="budget">Budget</Label>
          <select
            aria-describedby={form.formState.errors.budget ? "budget-error" : undefined}
            aria-invalid={Boolean(form.formState.errors.budget)}
            id="budget"
            className="min-h-12 w-full rounded-[0.95rem] border-[4px] border-black bg-card px-4 py-3 text-sm text-foreground shadow-brutal-sm focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-brand-cyan focus-visible:ring-offset-4 focus-visible:ring-offset-background"
            {...form.register("budget")}
          >
            {budgetOptions.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
          {form.formState.errors.budget ? (
            <p className="text-sm text-brand-orange" id="budget-error">
              {form.formState.errors.budget.message}
            </p>
          ) : null}
        </div>
      </div>

      <div className="space-y-2">
        <Label htmlFor="message">Project brief</Label>
        <Textarea
          aria-describedby={form.formState.errors.message ? "message-error" : undefined}
          aria-invalid={Boolean(form.formState.errors.message)}
          id="message"
          placeholder="Tell us what you're building, who it's for, and what needs to feel loud."
          spellCheck="true"
          {...form.register("message")}
        />
        {form.formState.errors.message ? (
          <p className="text-sm text-brand-orange" id="message-error">
            {form.formState.errors.message.message}
          </p>
        ) : null}
      </div>

      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div aria-live="polite" className="min-h-6 text-sm">
          {serverMessage ? (
            <p className={serverState === "success" ? "text-brand-green" : "text-brand-orange"}>
              {serverMessage}
            </p>
          ) : (
            <p className="text-foreground/60">Response window: within two business days.</p>
          )}
        </div>

        <Button disabled={isPending} size="lg" type="submit" variant="highlight">
          {isPending ? (
            <>
              <LoaderCircle className="size-4 animate-spin" />
              Sending
            </>
          ) : (
            <>
              Send Brief
              <ArrowUpRight className="size-4" />
            </>
          )}
        </Button>
      </div>
    </form>
  );
}
