import { z } from "zod";

export const projectTypes = ["Web app", "Mobile app", "Web + mobile", "Something else"] as const;

export const contactSchema = z.object({
  name: z.string().trim().min(2, "Kindly enter your full name").max(100),
  email: z.string().trim().email("Kindly enter a valid email address"),
  projectType: z.enum(projectTypes).optional(),
  message: z
    .string()
    .trim()
    .min(10, "Kindly provide a few more details (at least 10 characters)")
    .max(5000, "Kindly keep your message under 5,000 characters"),
  // Honeypot: hidden from people, bots fill it in.
  company: z.string().max(200).optional(),
});

export type ContactValues = z.infer<typeof contactSchema>;
