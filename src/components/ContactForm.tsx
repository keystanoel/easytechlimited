import { useEffect, useRef, useState, type FormEvent, type ReactNode } from "react";
import { useLocation } from "react-router-dom";
import { AlertCircle, LoaderCircle, Send } from "lucide-react";
import SentDialog from "./SentDialog";
import { company } from "@/content/company";
import { generalTopic, isPrewritten, messageFor, topics } from "@/content/enquiries";
import { serviceBySlug } from "@/content/services";
import { buildMailto } from "@/lib/mailto";
import { MESSAGE_MAX, sendEnquiry, validateEnquiry, type Enquiry, type EnquiryErrors } from "@/lib/sendEnquiry";

const empty: Enquiry = { name: "", email: "", phone: "", topic: generalTopic, message: "" };
const order = ["name", "email", "phone", "message"] as const;

const Field = ({ id, label, optional, error, children }: { id: string; label: string; optional?: boolean; error?: string; children: ReactNode }) => (
  <div>
    <label htmlFor={id} className="block text-sm font-medium mb-1.5">
      {label} {optional && <span className="text-muted font-normal">(optional)</span>}
    </label>
    {children}
    {error && (
      <p id={`${id}-error`} className="mt-1.5 flex items-start gap-1.5 text-sm text-red-700">
        <AlertCircle size={16} className="mt-0.5 shrink-0" aria-hidden />{error}
      </p>
    )}
  </div>
);

const ContactForm = () => {
  const [form, setForm] = useState<Enquiry>(empty);
  const [errors, setErrors] = useState<EnquiryErrors>({});
  const [status, setStatus] = useState<"idle" | "sending" | "failed">("idle");
  const [sentTo, setSentTo] = useState<{ name: string; email: string } | null>(null);
  const formRef = useRef<HTMLFormElement>(null);
  const sending = status === "sending";

  /** Picks a topic and writes its message, unless the visitor has already typed their own. */
  const chooseTopic = (topic: string) => {
    setForm((f) => ({ ...f, topic, message: isPrewritten(f.message) ? messageFor(topic) : f.message }));
    setErrors((e) => ({ ...e, message: undefined }));
  };

  // Arriving from a service page (/contact?service=...) chooses that service and goes straight to the form.
  const { search } = useLocation();
  useEffect(() => {
    const service = serviceBySlug(new URLSearchParams(search).get("service") ?? "");
    if (!service) return;
    chooseTopic(service.title);
    formRef.current?.scrollIntoView?.({ block: "start" });
  }, [search]);

  const set = (key: keyof Enquiry, value: string) => {
    setForm((f) => ({ ...f, [key]: value }));
    if (errors[key]) setErrors((e) => ({ ...e, [key]: undefined }));
  };

  /** Checks a field once the visitor leaves it, but doesn't nag about ones still empty. */
  const check = (key: keyof Enquiry) => {
    if (form[key].trim()) setErrors((e) => ({ ...e, [key]: validateEnquiry(form)[key] }));
  };

  const inputProps = (key: (typeof order)[number]) => ({
    id: key,
    name: key,
    value: form[key],
    onBlur: () => check(key),
    "aria-invalid": errors[key] ? true : undefined,
    "aria-describedby": errors[key] ? `${key}-error` : undefined,
    className: `field ${errors[key] ? "!border-red-600" : ""}`,
  });

  const onSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (sending) return;
    const honeypot = String(new FormData(e.currentTarget).get("_honey") ?? "");
    const found = validateEnquiry(form);
    setErrors(found);
    const first = order.find((k) => found[k]);
    if (first) {
      formRef.current?.querySelector<HTMLElement>(`#${first}`)?.focus();
      return;
    }
    setStatus("sending");
    try {
      await sendEnquiry(form, honeypot);
      setSentTo({ name: form.name.trim(), email: form.email.trim() });
      setForm(empty);
      setStatus("idle");
    } catch {
      setStatus("failed");
    }
  };

  return (
    <>
      <form ref={formRef} onSubmit={onSubmit} noValidate aria-busy={sending} className="card scroll-mt-24 p-6 md:p-9 shadow-xl shadow-navy/5">
        <h2 className="text-2xl font-bold">Send us a message</h2>
        <p className="mt-2 text-muted">Fill this in and it comes straight to our inbox.</p>

        <fieldset disabled={sending} className="mt-7 min-w-0 space-y-6 transition-opacity disabled:opacity-60">
          <fieldset className="min-w-0">
            <legend className="text-sm font-medium mb-2.5">What do you need?</legend>
            <div className="flex flex-wrap gap-2">
              {topics.map(({ title: t }) => (
                <label key={t} className="cursor-pointer">
                  <input type="radio" name="topic" value={t} checked={form.topic === t} onChange={() => chooseTopic(t)} className="peer sr-only" />
                  <span className="inline-flex min-h-[42px] items-center rounded-full border border-line px-3 text-sm sm:px-4 sm:text-[15px] transition-colors hover:border-brand peer-checked:border-brand peer-checked:bg-brand peer-checked:text-white peer-focus-visible:outline peer-focus-visible:outline-[3px] peer-focus-visible:outline-offset-2 peer-focus-visible:outline-brand-glow">
                    {t}
                  </span>
                </label>
              ))}
            </div>
          </fieldset>

          <Field id="name" label="Your name" error={errors.name}>
            <input {...inputProps("name")} onChange={(e) => set("name", e.target.value)} required autoComplete="name" maxLength={100} />
          </Field>

          <div className="grid gap-6 sm:grid-cols-2">
            <Field id="email" label="Email" error={errors.email}>
              <input {...inputProps("email")} onChange={(e) => set("email", e.target.value)} type="email" required autoComplete="email" maxLength={200} />
            </Field>
            <Field id="phone" label="Phone" optional error={errors.phone}>
              <input {...inputProps("phone")} onChange={(e) => set("phone", e.target.value)} type="tel" autoComplete="tel" maxLength={30} />
            </Field>
          </div>

          <Field id="message" label="Message" error={errors.message}>
            <textarea {...inputProps("message")} onChange={(e) => set("message", e.target.value)} rows={6} required maxLength={MESSAGE_MAX} placeholder="Tell us about your project" />
            <p className="mt-1 text-right text-sm text-muted tabular-nums" aria-hidden>{form.message.length} / {MESSAGE_MAX}</p>
          </Field>

          {/* Hidden from people; bots that fill it in are dropped. */}
          <input type="text" name="_honey" tabIndex={-1} autoComplete="off" aria-hidden className="hidden" />
        </fieldset>

        <div role="alert">
          {status === "failed" && (
            <div className="mt-6 rounded-lg border border-red-200 bg-red-50 p-4 text-[15px]">
              <p className="font-semibold">Your message wasn't sent.</p>
              <p className="mt-1">
                What you typed is still here, so you can try again. You can also{" "}
                <a href={buildMailto(form)} className="font-semibold text-brand underline">send it from your email app</a> or call{" "}
                <a href={company.phoneHref} className="font-semibold text-brand underline whitespace-nowrap">{company.phoneDisplay}</a>.
              </p>
            </div>
          )}
        </div>

        <button type="submit" disabled={sending} className="btn-primary mt-6 w-full !min-h-[52px] disabled:cursor-wait">
          {sending ? <>Sending <LoaderCircle size={18} className="animate-spin" aria-hidden /></> : <>Send message <Send size={16} aria-hidden /></>}
        </button>
      </form>

      {sentTo && <SentDialog {...sentTo} onClose={() => setSentTo(null)} />}
    </>
  );
};

export default ContactForm;
