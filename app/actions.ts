"use server";

import { contactSchema, type ContactFormValues } from "@/lib/validations";

export type ContactActionState = {
  status: "success" | "error";
  message: string;
  fieldErrors?: Partial<Record<keyof ContactFormValues, string[]>>;
};

export async function submitContactForm(
  values: ContactFormValues,
): Promise<ContactActionState> {
  const parsed = contactSchema.safeParse(values);

  if (!parsed.success) {
    return {
      status: "error",
      message: "A few details need attention before we can send this through.",
      fieldErrors: parsed.error.flatten().fieldErrors,
    };
  }

  await new Promise((resolve) => setTimeout(resolve, 500));

  return {
    status: "success",
    message: `Thanks, ${parsed.data.name.split(" ")[0]}. We'll follow up with next steps within two business days.`,
  };
}
