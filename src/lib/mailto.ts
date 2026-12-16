import { company } from "@/content/company";

/** Builds an email to EasyTech from the form, so messages go to both inboxes. */
export const buildMailto = (f: { name: string; email: string; phone: string; topic: string; message: string }) => {
  const subject = `Website enquiry: ${f.topic}`;
  const lines = [f.message, "", `Name: ${f.name}`, `Email: ${f.email}`];
  if (f.phone) lines.push(`Phone: ${f.phone}`);
  const body = lines.join("\n");
  return `mailto:${company.emails.join(",")}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
};
