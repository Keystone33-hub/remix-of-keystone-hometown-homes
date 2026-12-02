import { z } from "zod";

export const intents = ["buy", "sell", "both", "invest"] as const;

export const contactSchema = z.object({
  name: z.string().trim().min(1, "Please enter your name").max(100),
  phone: z.string().trim().max(30).regex(/^[0-9()+\-.\s]*$/, "Please enter a valid phone number"),
  email: z.string().trim().email("Please enter a valid email").max(255),
  intent: z.enum(intents),
  message: z.string().trim().max(2000),
});

export type ContactInput = z.infer<typeof contactSchema>;
