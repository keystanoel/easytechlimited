import { company } from "@/content/company";

export type Enquiry = { name: string; email: string; phone: string; topic: string; message: string };
export type EnquiryErrors = Partial<Record<keyof Enquiry, string>>;

export const MESSAGE_MAX = 2000;

/** FormSubmit can take over 40 seconds on a bad day, so it gets longer before we give up. */
const timeoutMs = () => (company.web3formsKey ? 20000 : 75000);

/** Why a message could not be sent. `message` is written for the visitor; `unsure` means it may still have arrived. */
export class SendError extends Error {
  constructor(message: string, readonly unsure = false) {
    super(message);
  }
}

export const validateEnquiry = (f: Enquiry): EnquiryErrors => {
  const errors: EnquiryErrors = {};
  if (!f.name.trim()) errors.name = "Please enter your name.";
  if (!f.email.trim()) errors.email = "Please enter your email so we can reply.";
  else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(f.email.trim())) errors.email = "That email doesn't look right. Example: name@example.com";
  if (f.phone.trim() && f.phone.replace(/\D/g, "").length < 7) errors.phone = "That phone number looks too short.";
  if (!f.message.trim()) errors.message = "Please write a short message.";
  return errors;
};

const buildRequest = (f: Enquiry, honeypot: string) => {
  const fields = {
    name: f.name.trim(),
    email: f.email.trim(),
    phone: f.phone.trim() || "Not given",
    topic: f.topic,
    message: f.message.trim(),
  };
  const subject = `Website enquiry: ${f.topic}`;
  return company.web3formsKey
    ? {
        url: "https://api.web3forms.com/submit",
        body: { access_key: company.web3formsKey, subject, replyto: fields.email, ...fields, ...(honeypot && { botcheck: honeypot }) },
      }
    : {
        url: `https://formsubmit.co/ajax/${company.formInbox}`,
        body: { ...fields, _subject: subject, _replyto: fields.email, _template: "table", _honey: honeypot },
      };
};

/**
 * Emails the enquiry to company.formInbox. Throws a SendError with the reason unless the service
 * confirms it accepted the message, so "Message sent" is never shown by mistake.
 */
export const sendEnquiry = async (f: Enquiry, honeypot = "") => {
  const { url, body } = buildRequest(f, honeypot);
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs());
  try {
    const res = await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json", Accept: "application/json" },
      signal: controller.signal,
      body: JSON.stringify(body),
    });
    const data = await res.json().catch(() => null);
    if (res.ok && String(data?.success) === "true") return;
    const reason = String(data?.message ?? data?.body?.message ?? "");
    console.error("Contact form refused:", res.status, reason);
    if (/activat/i.test(reason)) throw new SendError("This form is still being set up and can't take messages yet.");
    if (res.status === 429) throw new SendError("Too many messages were sent in a short time. Please wait a few minutes.");
    if (res.status >= 500) throw new SendError("The mail service is having a problem right now.");
    throw new SendError("The mail service didn't accept the message.");
  } catch (e) {
    if (e instanceof SendError) throw e;
    console.error("Contact form got no reply:", e);
    if (controller.signal.aborted) throw new SendError("The mail service took too long to answer, so we can't tell if your message arrived.", true);
    if (typeof navigator !== "undefined" && navigator.onLine === false) throw new SendError("You seem to be offline. Check your internet connection.");
    throw new SendError("We couldn't reach the mail service.");
  } finally {
    clearTimeout(timer);
  }
};
