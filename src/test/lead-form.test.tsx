import { cleanup, fireEvent, render, screen, waitFor } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { LeadForm, PhoneInput } from "@/components/lead-form";
import { contactSchema, leadSchema } from "@/lib/contact-schema";

const { save } = vi.hoisted(() => ({ save: vi.fn() }));
vi.mock("@tanstack/react-start", () => ({ useServerFn: () => save }));
vi.mock("@/lib/contact.functions", () => ({ submitContact: vi.fn() }));

function renderForm(source = "Home", phone = "412-480-0393") {
  const view = render(<LeadForm id="test-form" source={source} leadType="General Inquiry" submitLabel="Send">
    <input name="name" defaultValue="Launch test" required />
    <PhoneInput id="test-phone" />
    <input name="email" type="email" defaultValue="launch@example.com" required />
    <input name="intent" defaultValue="Buy" />
    <input name="town" defaultValue="Valencia" />
  </LeadForm>);
  const input = view.container.querySelector('input[name="phone"]');
  const form = view.container.querySelector("form");
  if (!input || !form) throw new Error("Missing test form");
  fireEvent.input(input, { target: { value: phone } });
  return { ...view, input, form };
}

beforeEach(() => {
  save.mockReset();
  save.mockImplementation(async ({ data }) => { leadSchema.parse(data); return { ok: true }; });
});
afterEach(cleanup);

describe("Private lead saving", () => {
  it("requires the Home phone in the shared schema", () => {
    expect(contactSchema.safeParse({ name: "Test", email: "test@example.com", phone: "", intent: "buy", message: "" }).success).toBe(false);
  });
  it("blocks an invalid phone with an inline error and does not save", async () => {
    const { form, input } = renderForm("Home", "letters");
    fireEvent.submit(form);
    await waitFor(() => expect(screen.getByRole("alert").textContent).toMatch(/highlighted fields/i));
    expect(save).not.toHaveBeenCalled();
    expect(form.isConnected).toBe(true);
    expect(input.getAttribute("aria-invalid")).toBe("true");
  });
  it("blocks a blank required phone on any form", async () => {
    const { form } = renderForm("Sell", "");
    fireEvent.submit(form);
    await waitFor(() => expect(screen.getByRole("alert").textContent).toMatch(/highlighted fields/i));
    expect(save).not.toHaveBeenCalled();
  });
  it("keeps Home open on a failed save with forwarding disabled", async () => {
    save.mockResolvedValue({ ok: false });
    const { form } = renderForm();
    fireEvent.submit(form);
    await waitFor(() => expect(screen.getByRole("alert").querySelector("a")).not.toBeNull());
    expect(form.isConnected).toBe(true);
  });
  it.each(["Home", "Sell", "Buy", "Careers", "Market Snapshot", "Coupons", "Communities", "Butler County", "Stacey Kovaly"])("saves %s inquiries without a forwarding endpoint", async (source) => {
    const { form } = renderForm(source);
    fireEvent.submit(form);
    await waitFor(() => expect(form.isConnected).toBe(false));
    expect(save).toHaveBeenCalledTimes(1);
    expect(save.mock.calls[0]?.[0].data).toMatchObject({ source, lead_type: "General Inquiry", phone: "412-480-0393", details: { town: "Valencia" } });
  });
  it("allows a form that does not ask for a phone to save", () => {
    expect(leadSchema.safeParse({ name: "Test", email: "test@example.com", phone: "", intent: "buy", message: "", source: "Market Snapshot", lead_type: "Market Report Request", details: { neighborhood: "Valencia" } }).success).toBe(true);
  });
});