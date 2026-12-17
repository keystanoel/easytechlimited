import { useEffect, useRef, useState, type FormEvent, type ReactNode } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { AlertCircle, LoaderCircle, Send } from "lucide-react";
import HumanCheck, { type HumanCheckHandle } from "./HumanCheck";
import ResultDialog from "./ResultDialog";
import { company } from "@/content/company";
import { generalTopic, isPrewritten, messageFor, thankYouPath, topicBySlug, topicGroups } from "@/content/enquiries";
import { buildMailto } from "@/lib/mailto";
import { MESSAGE_MAX, SendError, sendEnquiry, validateEnquiry, type Enquiry, type EnquiryErrors } from "@/lib/sendEnquiry";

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
  const [status, setStatus] = useState<"idle" | "sending">("idle");
  const [slow, setSlow] = useState(false);
  const [failure, setFailure] = useState<{ reason: string; unsure: boolean; detail: string } | null>(null);
  const [humanToken, setHumanToken] = useState("");
  const [humanError, setHumanError] = useState("");
  const [humanCheckDown, setHumanCheckDown] = useState(false);
  const humanCheck = useRef<HumanCheckHandle>(null);
  const navigate = useNavigate();
  const formRef = useRef<HTMLFormElement>(null);
  const sending = status === "sending";

  /** Picks a topic and writes its message, unless the visitor has already typed their own. */
  const chooseTopic = (topic: string) => {
    setForm((f) => ({ ...f, topic, message: isPrewritten(f.message) ? messageFor(topic) : f.message }));
    setErrors((e) => ({ ...e, message: undefined }));
  };

  // Arriving from a service or payment page (/contact?service=...) chooses that topic and goes straight to the form.
  const { search } = useLocation();
  useEffect(() => {
    const topic = topicBySlug(new URLSearchParams(search).get("service"));
    if (!topic) return;
    chooseTopic(topic.title);
    formRef.current?.scrollIntoView?.({ block: "start" });
  }, [search]);

  // Reassures the visitor when the mail service is slow to answer.
  useEffect(() => {
    if (!sending) return setSlow(false);
    const timer = setTimeout(() => setSlow(true), 8000);
    return () => clearTimeout(timer);
  }, [sending]);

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
    className: `field ${key === "message" ? "min-h-[13rem] sm:min-h-0" : ""} ${errors[key] ? "!border-red-600" : ""}`,
  });

  const onSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (sending) return;
    setFailure(null);
    const honeypot = String(new FormData(e.currentTarget).get("botcheck") ?? "");
    const found = validateEnquiry(form);
    setErrors(found);
    const first = order.find((k) => found[k]);
    if (first) {
      formRef.current?.querySelector<HTMLElement>(`#${first}`)?.focus();
      return;
    }
    // If the check itself could not load, try anyway: the mail service has the last word.
    if (!humanToken && !humanCheckDown) return setHumanError("Please tick the box above to show you're not a robot.");
    setStatus("sending");
    try {
      await sendEnquiry(form, honeypot, humanToken);
      setForm(empty);
      navigate(thankYouPath, { state: { sent: { name: form.name.trim(), email: form.email.trim() } } });
    } catch (err) {
      const known = err instanceof SendError;
      setFailure({ reason: known ? err.message : "Something went wrong on this page.", unsure: known && err.unsure, detail: known ? err.detail : "" });
      // Each tick can only be used once.
      humanCheck.current?.reset();
      setHumanToken("");
    } finally {
      setStatus("idle");
    }
  };

  return (
    <>
      <form ref={formRef} onSubmit={onSubmit} noValidate aria-busy={sending} className="card scroll-mt-24 p-5 sm:p-6 shadow-xl shadow-navy/5">
        <h2 className="text-xl font-bold">Send us a message</h2>
        <p className="mt-1 text-[0.9375rem] text-muted">Fill this in and it comes straight to our inbox.</p>

        <fieldset disabled={sending} className="mt-5 min-w-0 space-y-4 transition-opacity disabled:opacity-60">
          <div className="grid gap-4 sm:grid-cols-2">
            <Field id="name" label="Your name" error={errors.name}>
              <input {...inputProps("name")} onChange={(e) => set("name", e.target.value)} required autoComplete="name" maxLength={100} />
            </Field>
            <Field id="email" label="Email" error={errors.email}>
              <input {...inputProps("email")} onChange={(e) => set("email", e.target.value)} type="email" required autoComplete="email" maxLength={200} />
            </Field>
            <Field id="phone" label="Phone" optional error={errors.phone}>
              <input {...inputProps("phone")} onChange={(e) => set("phone", e.target.value)} type="tel" autoComplete="tel" maxLength={30} />
            </Field>
            <Field id="topic" label="What do you need?">
              <select id="topic" name="topic" value={form.topic} onChange={(e) => chooseTopic(e.target.value)} className="field field-select">
                {topicGroups.map((g) => {
                  const options = g.topics.map((t) => <option key={t.title}>{t.title}</option>);
                  return g.label ? <optgroup key={g.label} label={g.label}>{options}</optgroup> : options;
                })}
              </select>
            </Field>
          </div>

          <Field id="message" label="Message" error={errors.message}>
            <textarea {...inputProps("message")} onChange={(e) => set("message", e.target.value)} rows={4} required maxLength={MESSAGE_MAX} placeholder="Tell us about your project" />
            <p className="mt-1 text-right text-sm text-muted tabular-nums" aria-hidden>{form.message.length} / {MESSAGE_MAX}</p>
          </Field>

          <HumanCheck
            ref={humanCheck}
            error={humanError}
            onToken={(token) => {
              setHumanToken(token);
              if (token) setHumanError("");
            }}
            onUnavailable={() => setHumanCheckDown(true)}
          />

          {/* Hidden from people; bots that fill it in are dropped. */}
          <input type="text" name="botcheck" tabIndex={-1} autoComplete="off" aria-hidden className="hidden" />
        </fieldset>

        <button type="submit" disabled={sending} className="btn-primary mt-3 w-full disabled:cursor-wait">
          {sending ? <>Sending <LoaderCircle size={18} className="animate-spin" aria-hidden /></> : <>Send message <Send size={16} aria-hidden /></>}
        </button>
        <p role="status" className="text-center text-sm text-muted">
          {slow && <span className="mt-3 block">Still sending. This is taking longer than usual, so please keep this page open.</span>}
        </p>
      </form>

      {failure && (
        <ResultDialog
          title={failure.unsure ? "Message not confirmed" : "Message not sent"}
          onClose={() => setFailure(null)}
          actions={
            <>
              <button type="button" onClick={() => formRef.current?.requestSubmit()} className="btn-primary w-full">Try again</button>
              <a href={buildMailto(form)} className="btn-outline-dark w-full">Send from my email app</a>
              <button type="button" onClick={() => setFailure(null)} className="btn w-full text-muted hover:text-ink">Close</button>
            </>
          }
        >
          <p>{failure.reason}</p>
          {failure.detail && <p className="mt-3 rounded-lg bg-mist px-3 py-2 text-sm text-ink">Reason given: {failure.detail}</p>}
          <p className="mt-2">
            What you typed is still in the form. You can also call{" "}
            <a href={company.phoneHref} className="font-semibold text-brand underline whitespace-nowrap">{company.phoneDisplay}</a>.
          </p>
        </ResultDialog>
      )}
    </>
  );
};

export default ContactForm;
