import { company } from "@/content/company";

export type Enquiry = { name: string; email: string; phone: string; topic: string; message: string };
export type EnquiryErrors = Partial<Record<keyof Enquiry, string>>;

export const MESSAGE_MAX = 2000;
const TIMEOUT_MS = 20000;

export const validateEnquiry = (f: Enquiry): EnquiryErrors => {
  const errors: EnquiryErrors = {};
  if (!f.name.trim()) errors.name = "Please enter your name.";
  if (!f.email.trim()) errors.email = "Please enter your email so we can reply.";
  else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(f.email.trim())) errors.email = "That email doesn't look right. Example: name@example.com";
  if (f.phone.trim() && f.phone.replace(/\D/g, "").length < 7) errors.phone = "That phone number looks too short.";
  if (!f.message.trim()) errors.message = "Please write a short message.";
  return errors;
};

/**
 * Sends the enquiry through FormSubmit, which emails it to company.formInbox and copies company.formCopy.
 * Throws unless the service confirms it accepted the message, so "Message sent" is never shown by mistake.
 */
export const sendEnquiry = async (f: Enquiry, honeypot = "") => {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), TIMEOUT_MS);
  try {
    const res = await fetch(`https://formsubmit.co/ajax/${company.formInbox}`, {
      method: "POST",
      headers: { "Content-Type": "application/json", Accept: "application/json" },
      signal: controller.signal,
      body: JSON.stringify({
        name: f.name.trim(),
        email: f.email.trim(),
        phone: f.phone.trim() || "Not given",
        topic: f.topic,
        message: f.message.trim(),
        _subject: `Website enquiry: ${f.topic}`,
        _replyto: f.email.trim(),
        _cc: company.formCopy,
        _template: "table",
        _honey: honeypot,
      }),
    });
    const data = await res.json();
    if (!res.ok || String(data?.success) !== "true") throw new Error(data?.message || "Message not accepted");
  } finally {
    clearTimeout(timer);
  }
};
