import { company } from "@/content/company";

/** Builds an email to the EasyTech inbox: the backup when the contact form cannot send. */
export const buildMailto = (f: { name: string; email: string; phone: string; topic: string; message: string }) => {
  const subject = `Website enquiry: ${f.topic}`;
  const lines = [f.message, "", `Name: ${f.name}`, `Email: ${f.email}`];
  if (f.phone) lines.push(`Phone: ${f.phone}`);
  const body = lines.join("\n");
  return `mailto:${company.formInbox}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
};
