import { useState, type FormEvent } from "react";
import { Mail, Phone, MapPin, Send } from "lucide-react";
import Layout from "@/components/Layout";
import PageHero from "@/components/PageHero";
import { company } from "@/content/company";
import { services } from "@/content/services";
import { buildMailto } from "@/lib/mailto";

const channels = [
  { icon: Phone, label: "Call us", value: company.phoneDisplay, href: company.phoneHref },
  ...company.emails.map((email) => ({ icon: Mail, label: "Email us", value: email, href: `mailto:${email}` })),
  { icon: MapPin, label: "Visit us", value: company.location },
];

const Contact = () => {
  const [sent, setSent] = useState(false);

  const onSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const d = new FormData(e.currentTarget);
    const get = (k: string) => String(d.get(k) ?? "").trim();
    window.location.href = buildMailto({
      name: get("name"),
      email: get("email"),
      phone: get("phone"),
      topic: get("topic"),
      message: get("message"),
    });
    setSent(true);
  };

  return (
    <Layout>
      <PageHero eyebrow="Contact us" title="Get in touch" intro="Call, email or send a message. Tell us a little about the job and we'll get back to you." />

      <section className="section bg-mist">
        <div className="container grid gap-8 lg:grid-cols-[minmax(0,2fr)_minmax(0,3fr)]">
          <div className="space-y-4">
            {channels.map((c) => {
              const inner = (
                <>
                  <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-brand-light">
                    <c.icon size={20} className="text-brand" aria-hidden />
                  </span>
                  <span>
                    <span className="block text-sm text-muted">{c.label}</span>
                    <span className="block font-heading text-lg font-semibold break-all">{c.value}</span>
                  </span>
                </>
              );
              return c.href ? (
                <a key={c.value} href={c.href} className="card p-5 flex items-center gap-4 hover:border-brand/50 transition">{inner}</a>
              ) : (
                <div key={c.value} className="card p-5 flex items-center gap-4">{inner}</div>
              );
            })}
          </div>

          <form onSubmit={onSubmit} className="card p-6 md:p-9 space-y-5" aria-describedby="form-note">
            <h2 className="text-2xl font-bold">Send us a message</h2>
            <div className="grid gap-5 sm:grid-cols-2">
              <div>
                <label htmlFor="name" className="block text-sm font-medium mb-1.5">Your name</label>
                <input id="name" name="name" required autoComplete="name" className="field" />
              </div>
              <div>
                <label htmlFor="email" className="block text-sm font-medium mb-1.5">Email</label>
                <input id="email" name="email" type="email" required autoComplete="email" className="field" />
              </div>
              <div>
                <label htmlFor="phone" className="block text-sm font-medium mb-1.5">Phone <span className="text-muted font-normal">(optional)</span></label>
                <input id="phone" name="phone" type="tel" autoComplete="tel" className="field" />
              </div>
              <div>
                <label htmlFor="topic" className="block text-sm font-medium mb-1.5">What do you need?</label>
                <select id="topic" name="topic" className="field" defaultValue="General enquiry">
                  <option>General enquiry</option>
                  {services.map((s) => <option key={s.slug}>{s.title}</option>)}
                  <option>IT consulting</option>
                </select>
              </div>
            </div>
            <div>
              <label htmlFor="message" className="block text-sm font-medium mb-1.5">Message</label>
              <textarea id="message" name="message" rows={6} required className="field" placeholder="Tell us about your project" />
            </div>
            <button type="submit" className="btn-primary w-full sm:w-auto">Send message <Send size={16} aria-hidden /></button>
            <p id="form-note" className="text-sm text-muted">
              This opens your email app with your message ready to send to {company.emails.join(" and ")}.
            </p>
            {sent && (
              <p role="status" className="rounded-lg bg-brand-light p-4 text-[15px]">
                Your email app should now be open with your message. Press send there to reach us. If nothing opened, email{" "}
                {company.emails.map((email) => (
                  <span key={email}>
                    <a href={`mailto:${email}`} className="font-semibold text-brand underline break-all">{email}</a> or{" "}
                  </span>
                ))}
                call{" "}
                <a href={company.phoneHref} className="font-semibold text-brand underline">{company.phoneDisplay}</a>.
              </p>
            )}
          </form>
        </div>
      </section>
    </Layout>
  );
};

export default Contact;
