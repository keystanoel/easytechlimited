import { Mail, Phone, MapPin } from "lucide-react";
import Layout from "@/components/Layout";
import PageHero from "@/components/PageHero";
import ContactForm from "@/components/ContactForm";
import { company } from "@/content/company";

const channels = [
  { icon: Phone, label: "Call us", value: company.phoneDisplay, href: company.phoneHref },
  ...company.emails.map((email) => ({ icon: Mail, label: "Email us", value: email, href: `mailto:${email}` })),
  { icon: MapPin, label: "Visit us", value: company.location },
];

const Contact = () => (
  <Layout>
    <PageHero eyebrow="Contact us" title="Get in touch" intro="Call, email or send a message. Tell us a little about the job and we'll get back to you." />

    <section className="section bg-mist">
      <div className="container max-w-5xl grid gap-5 lg:grid-cols-2">
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-1 lg:auto-rows-fr">
          {channels.map((c) => {
            const inner = (
              <>
                <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-brand-light">
                  <c.icon className="h-5 w-5 text-brand" aria-hidden />
                </span>
                <span className="min-w-0">
                  <span className="block text-sm text-muted">{c.label}</span>
                  <span className="block font-heading text-base lg:text-lg font-semibold [overflow-wrap:anywhere]">{c.value}</span>
                </span>
              </>
            );
            return c.href ? (
              <a key={c.value} href={c.href} className="card shadow-xl shadow-navy/5 p-4 lg:px-6 flex items-center gap-3 lg:gap-4 hover:border-brand/50 transition">{inner}</a>
            ) : (
              <div key={c.value} className="card shadow-xl shadow-navy/5 p-4 lg:px-6 flex items-center gap-3 lg:gap-4">{inner}</div>
            );
          })}
        </div>

        <ContactForm />
      </div>
    </section>
  </Layout>
);

export default Contact;
