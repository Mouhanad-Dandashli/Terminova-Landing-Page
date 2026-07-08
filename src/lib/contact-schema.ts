import { z } from "zod";

type ValidationMessages = {
  nameRequired: string;
  emailInvalid: string;
  messageMin: string;
};

export function buildContactSchema(v: ValidationMessages) {
  return z.object({
    name: z.string().trim().min(2, v.nameRequired),
    email: z.string().trim().email(v.emailInvalid),
    message: z.string().trim().min(10, v.messageMin),
    // Honeypot — humans never see it, bots fill it.
    companyWebsite: z.string().max(0).optional().or(z.literal("")),
  });
}

export type ContactInput = z.infer<ReturnType<typeof buildContactSchema>>;

/** Server-side schema with generic messages (client localizes UX errors). */
export const contactSchema = buildContactSchema({
  nameRequired: "name too short",
  emailInvalid: "invalid email",
  messageMin: "message too short",
});
