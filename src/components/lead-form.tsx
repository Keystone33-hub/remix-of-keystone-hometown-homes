import { useRef, useState, type FormEvent, type ReactNode } from "react";
import { useServerFn } from "@tanstack/react-start";
import { submitContact } from "@/lib/contact.functions";
import { phoneSchema } from "@/lib/contact-schema";
import { FORM_ENDPOINT, THANK_YOU } from "@/lib/leads";

type Props = {
  id: string;
  /** Page the lead came from (Home, Buy, Sell, Careers, Market Snapshot, Coupons). Sent as a hidden "source" field. */
  source: string;
  leadType: string;
  submitLabel: string;
  title?: string;
  note?: string;
  children: ReactNode;
};

const intentMap: Record<string, "buy" | "sell" | "both" | "invest"> = {
  Buy: "buy",
  Sell: "sell",
  "Buy and sell": "both",
  Invest: "invest",
  Buying: "buy",
  Selling: "sell",
  "Buying and selling": "both",
  Investing: "invest",
};

export function PhoneInput({ id }: { id: string }) {
  const [error, setError] = useState("");
  function check(value: string) {
    const parsed = phoneSchema.safeParse(value);
    setError(parsed.success ? "" : parsed.error.issues[0]?.message ?? "Please enter a valid phone number");
  }
  return <>
    <input type="tel" id={id} name="phone" autoComplete="tel" required maxLength={30}
      pattern="[0-9()+.\\s\\-]+" aria-invalid={Boolean(error)} aria-describedby={`${id}-error`}
      onInput={(e) => check(e.currentTarget.value)} onBlur={(e) => check(e.currentTarget.value)} />
    <span id={`${id}-error`} className="form-status error" aria-live="polite">{error}</span>
  </>;
}

export function LeadForm({ id, source, leadType, submitLabel, title, note, children }: Props) {
  const formRef = useRef<HTMLFormElement>(null);
  const [status, setStatus] = useState<{ text: ReactNode; error: boolean } | null>(null);
  const [sending, setSending] = useState(false);
  const [done, setDone] = useState(false);
  const saveContact = useServerFn(submitContact);

  function validate(form: HTMLFormElement) {
    let firstBad: HTMLElement | null = null;
    form.querySelectorAll<HTMLInputElement>("[required]").forEach((field) => {
      let ok = field.checkValidity();
      if (field.type === "radio") ok = !!form.querySelector(`input[name="${field.name}"]:checked`);
      field.setAttribute("aria-invalid", ok ? "false" : "true");
      if (!ok && !firstBad) firstBad = field;
    });
    return firstBad as HTMLElement | null;
  }

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    setStatus(null);
    const bad = validate(form);
    if (bad && !(bad instanceof HTMLInputElement && bad.name === "phone")) {
      setStatus({ text: "Please fill in the highlighted fields.", error: true });
      bad.focus();
      return;
    }
    const data = new FormData(form);
    if (data.get("website")) {
      setDone(true);
      return;
    } // spam trap
    data.append("page_url", window.location.href);
    data.append("submitted_at", new Date().toISOString());

    setSending(true);
    try {
      // Always attempt the server-validated insert, on every page. Never skip a
      // failed validation and then display a success message.
      let saved = false;
      try {
        const res = await saveContact({ data: {
          name: String(data.get("name") ?? ""),
          phone: String(data.get("phone") ?? ""),
          email: String(data.get("email") ?? ""),
          intent: intentMap[String(data.get("intent"))] ?? (source === "Sell" ? "sell" : "buy"),
          message: String(data.get("message") ?? ""),
          source,
          lead_type: leadType,
          details: Object.fromEntries(Array.from(data.entries()).filter(([key]) => key !== "website").map(([key, value]) => [key, String(value)])),
        } });
        saved = res.ok;
      } catch {
        // Optional forwarding can still deliver when saving fails.
      }
      if (!saved && !FORM_ENDPOINT) throw new Error("save failed");
      // Every form: send to Follow Up Boss (via Zapier, Make, etc.) once FORM_ENDPOINT is set.
      if (FORM_ENDPOINT) {
        const params = new URLSearchParams();
        data.forEach((v, k) => params.append(k, String(v)));
        const res = await fetch(FORM_ENDPOINT, {
          method: "POST",
          headers: { "Content-Type": "application/x-www-form-urlencoded" },
          body: params.toString(),
        });
        if (!res.ok && res.type !== "opaque") throw new Error(`HTTP ${res.status}`);
      }
      setDone(true);
    } catch {
      setStatus({
        error: true,
        text: (
          <>
            Sorry, something went wrong sending your message. Please call or text{" "}
            <a href="tel:+14124800393">412-480-0393</a> or email{" "}
            <a href="mailto:stacey.kovaly@gmail.com">stacey.kovaly@gmail.com</a>.
          </>
        ),
      });
    } finally {
      setSending(false);
    }
  }

  if (done) {
    return (
      <div className="form-card">
        <div className="form-success" role="status">
          <div className="check" aria-hidden="true">
            <svg viewBox="0 0 24 24">
              <path d="M5 12l5 5L20 7" />
            </svg>
          </div>
          <h3>Thank you!</h3>
          <p>{THANK_YOU.replace("Thank you, w", "W")}</p>
          <p className="small muted">
            Need us sooner? Call or text Stacey at <a href="tel:+14124800393">412-480-0393</a>.
          </p>
        </div>
      </div>
    );
  }

  return (
    <form
      ref={formRef}
      className="form-card"
      id={id}
      noValidate
      onSubmit={onSubmit}
      onInput={(e) => {
        const t = e.target as HTMLInputElement;
        if (t.getAttribute("aria-invalid") === "true" && t.checkValidity())
          t.setAttribute("aria-invalid", "false");
      }}
      {...(title
        ? { "aria-labelledby": `${id}-title` }
        : { "aria-label": `${source} contact form` })}
    >
      {title && <h3 id={`${id}-title`}>{title}</h3>}
      <input type="hidden" name="source" value={source} />
      <input type="hidden" name="lead_type" value={leadType} />
      <div className="hp-field" aria-hidden="true">
        <label htmlFor={`${id}-website`}>Leave this field empty</label>
        <input type="text" id={`${id}-website`} name="website" tabIndex={-1} autoComplete="off" />
      </div>
      <div className="form-grid">{children}</div>
      <div className="form-actions">
        <button className="btn btn-primary" type="submit" disabled={sending}>
          {sending ? "Sending…" : submitLabel}
        </button>
        <p
          className={`form-status${status?.error ? " error" : ""}`}
          role="alert"
          aria-live="polite"
        >
          {status?.text}
        </p>
      </div>
      <p className="form-note">
        {note ?? "We'll only use your information to reply to you. No spam, ever."} Fields marked{" "}
        <span className="req" aria-hidden="true">
          *
        </span>
        <span className="visually-hidden">with an asterisk</span> are required.
      </p>
    </form>
  );
}
