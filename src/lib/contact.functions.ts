import { createServerFn } from "@tanstack/react-start";
import { leadSchema } from "./contact-schema";

export const submitContact = createServerFn({ method: "POST" })
  .inputValidator((d) => leadSchema.parse(d))
  .handler(async ({ data }) => {
    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
    const { error } = await supabaseAdmin.from("contact_submissions").insert({
      name: data.name,
      phone: data.phone || null,
      email: data.email,
      intent: data.intent,
      message: data.message || null,
      source: data.source,
      lead_type: data.lead_type,
      details: data.details,
    });
    if (error) {
      console.error("contact insert failed");
      return { ok: false as const };
    }
    return { ok: true as const };
  });
