import { z } from "zod";

const budgetValues = ["starter", "growth", "launch", "enterprise"] as const;

export const contactSchema = z.object({
  name: z.string().trim().min(2, "Please enter at least 2 characters."),
  email: z.string().trim().email("Enter a valid email address."),
  company: z.string().trim().optional(),
  budget: z.enum(budgetValues),
  message: z
    .string()
    .trim()
    .min(20, "Share a bit more detail so we can respond well."),
});

export type ContactFormValues = z.infer<typeof contactSchema>;
