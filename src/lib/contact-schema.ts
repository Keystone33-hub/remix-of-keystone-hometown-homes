import { z } from "zod";

export const intents = ["buy", "sell", "both", "invest"] as const;

export const phoneSchema = z.string().trim().min(1, "Please enter your phone number").max(30)
  .regex(/^[0-9()+\-.\s]+$/, "Use numbers and phone punctuation only")
  .refine((value) => /[0-9]/.test(value), "Please enter a valid phone number");

export const contactSchema = z.object({
  name: z.string().trim().min(1, "Please enter your name").max(100),
  phone: phoneSchema,
  email: z.string().trim().email("Please enter a valid email").max(255),
  intent: z.enum(intents),
  message: z.string().trim().max(2000),
});

export type ContactInput = z.infer<typeof contactSchema>;

// Some forms (such as market updates) do not ask for a phone number.
export const leadSchema = contactSchema.extend({
  phone: z.union([phoneSchema, z.literal("")]),
  source: z.string().trim().min(1).max(100),
  lead_type: z.string().trim().min(1).max(100),
  details: z.record(z.string().max(100), z.string().max(4000))
    .refine((value) => Object.keys(value).length <= 50, "Too many form fields"),
}).superRefine((data, context) => {
  if (data.source === "Home" && !data.phone) {
    context.addIssue({ code: "custom", path: ["phone"], message: "Please enter your phone number" });
  }
});
