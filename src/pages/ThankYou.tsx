import { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { Check, Phone } from "lucide-react";
import Layout from "@/components/Layout";
import { company } from "@/content/company";

type Sent = { name: string; email: string };

/** Where visitors land after the contact form is sent. Also safe to open directly, without the visitor's details. */
const ThankYou = () => {
  const { state } = useLocation();
  const [sent, setSent] = useState<Sent | null>(null);
  // Read after the first render, so the page matches its ready-made HTML file.
  useEffect(() => setSent((state as { sent?: Sent } | null)?.sent ?? null), [state]);

  return (
    <Layout>
      <section className="section bg-mist">
        <div className="container max-w-2xl">
          <div className="card p-8 text-center shadow-xl shadow-navy/5 md:p-12">
            <span className="sent-tick mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-green-600">
              <Check size={40} strokeWidth={3} className="text-white" aria-hidden />
            </span>
            <p role="status" className="mt-7 font-heading font-semibold text-green-700">Message sent</p>
            <h1 className="mt-2 text-4xl font-bold break-words md:text-5xl">Thank you{sent && `, ${sent.name}`}</h1>
            <p className="mt-5 lead break-words">
              We've got your message and will reply to{" "}
              {sent ? <strong className="font-semibold text-ink">{sent.email}</strong> : "the email address you gave us"}.
            </p>
            <div className="mt-9 flex flex-col justify-center gap-3 sm:flex-row">
              <Link to="/" className="btn-primary">Back to home</Link>
              <Link to="/services" className="btn-outline-dark">See our services</Link>
            </div>
            <p className="mt-8 text-[15px] text-muted">
              Need us sooner? Call{" "}
              <a href={company.phoneHref} className="inline-flex items-center gap-1.5 font-semibold text-brand underline whitespace-nowrap">
                <Phone size={15} aria-hidden />{company.phoneDisplay}
              </a>
            </p>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default ThankYou;
