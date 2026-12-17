import { company } from "@/content/company";
import { thankYouPath } from "@/content/enquiries";

export type Enquiry = { name: string; email: string; phone: string; topic: string; message: string };
export type EnquiryErrors = Partial<Record<keyof Enquiry, string>>;

export const MESSAGE_MAX = 2000;

const TIMEOUT_MS = 30000;

/** Why a message could not be sent. `message` is written for the visitor; `unsure` means it may still have arrived, and `detail` is the service's own words. */
export class SendError extends Error {
  constructor(message: string, readonly unsure = false, readonly detail = "") {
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

/** The customer's name as it appears in the inbox, without characters that could break an email header. */
const senderName = (name: string) => name.replace(/[^\p{L}\p{M}\p{N} .'-]/gu, " ").replace(/\s+/g, " ").trim().slice(0, 60) || "Customer";

/**
 * Emails the enquiry to company.formInbox. Throws a SendError with the reason unless the service
 * confirms it accepted the message, so "Message sent" is never shown by mistake.
 */
export const sendEnquiry = async (f: Enquiry, honeypot = "", humanToken = "") => {
  const body = {
    access_key: company.web3formsKey,
    from_name: `${senderName(f.name)} (EasyTech website)`,
    subject: `${f.topic}: enquiry from ${senderName(f.name)}`,
    replyto: f.email.trim(),
    name: f.name.trim(),
    email: f.email.trim(),
    phone: f.phone.trim() || "Not given",
    topic: f.topic,
    message: f.message.trim(),
    ...(honeypot && { botcheck: honeypot }),
    ...(humanToken && { "h-captcha-response": humanToken }),
  };
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), TIMEOUT_MS);
  try {
    const res = await fetch("https://api.web3forms.com/submit", {
      method: "POST",
      headers: { "Content-Type": "application/json", Accept: "application/json" },
      signal: controller.signal,
      body: JSON.stringify(body),
    });
    // With a Redirect URL set at web3forms.com, an accepted message can answer with our thank-you page instead of JSON.
    if (res.ok && res.redirected && new URL(res.url).pathname.startsWith(thankYouPath)) return;
    const data = await res.json().catch(() => null);
    if (res.ok && String(data?.success) === "true") return;
    const reason = String(data?.message ?? data?.body?.message ?? "").trim().slice(0, 200);
    const detail = `${reason || "No reason given"} (code ${res.status})`;
    console.error("Contact form refused:", detail, res.url);
    // Accepted, but with an answer we can't read: it may well have been delivered.
    if (res.ok && data?.success === undefined) throw new SendError("The mail service gave an unclear answer, so we can't tell if your message arrived.", true, detail);
    if (res.status === 429) throw new SendError("Too many messages were sent in a short time. Please try again in an hour.", false, detail);
    if (res.status >= 500) throw new SendError("The mail service is having a problem right now.", false, detail);
    throw new SendError("The mail service didn't accept the message.", false, detail);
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
