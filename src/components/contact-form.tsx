import { useState } from "react";
import { useServerFn } from "@tanstack/react-start";
import { useMutation } from "@tanstack/react-query";
import { CheckCircle2 } from "lucide-react";
import { submitContact } from "@/lib/contact.functions";
import { contactSchema, intents } from "@/lib/contact-schema";

const intentLabels: Record<(typeof intents)[number], string> = { buy: "Buy", sell: "Sell", both: "Both", invest: "Invest" };
const field = "w-full rounded-xl border border-border bg-card px-4 py-3 text-base text-navy outline-hidden focus:border-gold focus:ring-2 focus:ring-gold/40";

export function ContactForm() {
  const submit = useServerFn(submitContact);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [intent, setIntent] = useState<(typeof intents)[number]>("buy");
  const m = useMutation({ mutationFn: submit });

  if (m.data?.ok) {
    return (
      <div className="rounded-2xl bg-card p-8 text-center">
        <CheckCircle2 className="mx-auto h-12 w-12 text-bronze" />
        <h3 className="mt-4 font-heading text-2xl font-extrabold text-navy">Thank you!</h3>
        <p className="mt-2 text-navy/75">Your message reached our team. We'll get back to you soon.</p>
      </div>
    );
  }

  return (
    <form
      noValidate
      className="space-y-5 rounded-2xl bg-card p-6 text-left shadow-sm sm:p-8"
      onSubmit={(e) => {
        e.preventDefault();
        const fd = new FormData(e.currentTarget);
        const parsed = contactSchema.safeParse({
          name: fd.get("name") ?? "", phone: fd.get("phone") ?? "", email: fd.get("email") ?? "", intent, message: fd.get("message") ?? "",
        });
        if (!parsed.success) {
          const errs: Record<string, string> = {};
          for (const i of parsed.error.issues) { const k = String(i.path[0]); errs[k] ??= i.message; }
          setErrors(errs);
          return;
        }
        setErrors({});
        m.mutate({ data: parsed.data });
      }}
    >
      <div>
        <label htmlFor="cf-name" className="mb-1.5 block font-heading text-sm font-bold text-navy">Name</label>
        <input id="cf-name" name="name" autoComplete="name" className={field} />
        {errors["name"] && <p className="mt-1 text-sm text-destructive">{errors["name"]}</p>}
      </div>
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="cf-phone" className="mb-1.5 block font-heading text-sm font-bold text-navy">Phone</label>
          <input id="cf-phone" name="phone" type="tel" autoComplete="tel" className={field} />
          {errors["phone"] && <p className="mt-1 text-sm text-destructive">{errors["phone"]}</p>}
        </div>
        <div>
          <label htmlFor="cf-email" className="mb-1.5 block font-heading text-sm font-bold text-navy">Email</label>
          <input id="cf-email" name="email" type="email" autoComplete="email" className={field} />
          {errors["email"] && <p className="mt-1 text-sm text-destructive">{errors["email"]}</p>}
        </div>
      </div>
      <fieldset>
        <legend className="mb-2 font-heading text-sm font-bold text-navy">I want to</legend>
        <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
          {intents.map((v) => (
            <label key={v} className={`cursor-pointer rounded-xl border-2 py-3 text-center font-heading font-bold ${intent === v ? "border-gold bg-gold/15 text-navy" : "border-border text-navy/70"}`}>
              <input type="radio" name="intent" value={v} checked={intent === v} onChange={() => setIntent(v)} className="sr-only" />
              {intentLabels[v]}
            </label>
          ))}
        </div>
      </fieldset>
      <div>
        <label htmlFor="cf-message" className="mb-1.5 block font-heading text-sm font-bold text-navy">Message</label>
        <textarea id="cf-message" name="message" rows={4} className={field} />
      </div>
      {(m.data && !m.data.ok) || m.isError ? (
        <p className="text-sm text-destructive">Sorry, your message didn't send. Please try again or call 412-480-0393.</p>
      ) : null}
      <button type="submit" disabled={m.isPending} className="w-full rounded-full bg-gold-gradient py-4 font-heading text-lg font-extrabold text-navy disabled:opacity-60">
        {m.isPending ? "Sending…" : "Send Message"}
      </button>
    </form>
  );
}
