import { z } from "zod";

export const projectTypes = ["Web app", "Mobile app", "Web + mobile", "Something else"] as const;

export const contactSchema = z.object({
  name: z.string().trim().min(2, "Abeg, enter your full name").max(100),
  email: z.string().trim().email("That email doesn't look right"),
  projectType: z.enum(projectTypes).optional(),
  message: z
    .string()
    .trim()
    .min(10, "Tell me a little more — at least 10 characters")
    .max(5000, "That's a lot! Keep it under 5,000 characters"),
  // Honeypot: hidden from people, bots fill it in.
  company: z.string().max(200).optional(),
});

export type ContactValues = z.infer<typeof contactSchema>;
