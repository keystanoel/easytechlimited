import { Eye, Target } from "lucide-react";
import Layout from "@/components/Layout";
import PageHero from "@/components/PageHero";
import CtaBand from "@/components/CtaBand";
import { company } from "@/content/company";
import { commitments } from "@/content/commitments";

const About = () => (
  <Layout>
    <PageHero eyebrow="About us" title="Who we are" intro={company.summary} />

    <section className="section bg-white">
      <div className="container max-w-3xl">
        <div>
          <p className="eyebrow">What we do</p>
          <h2 className="h-section">Software and hardware, from one team</h2>
          <p className="mt-5 lead">
            Our people write software, set up cloud servers, secure networks and connect systems to payment providers. Others install inverters, CCTV and solar cameras on site. Because it's one team, the person who builds your system can talk directly to the person wiring the building.
          </p>
          <p className="mt-4 lead">
            We're based in Lilongwe and work with businesses and public offices across Malawi, and with clients outside the country too.
          </p>
        </div>
      </div>
    </section>

    <section className="section bg-navy text-white">
      <div className="container grid gap-5 md:grid-cols-2">
        {[
          { icon: Eye, title: "Our vision", text: "Every business and community in Malawi using technology that works, lasts, and can grow with them." },
          { icon: Target, title: "Our mission", text: "Give our clients dependable systems, honest advice and modern tools, so their work gets faster and better connected." },
        ].map((v) => (
          <div key={v.title} className="rounded-2xl border border-white/10 bg-navy-800 p-8 md:p-10">
            <v.icon className="w-10 h-10 text-brand-glow mb-5" aria-hidden />
            <h2 className="text-white text-2xl font-semibold mb-3">{v.title}</h2>
            <p className="text-white/75 text-lg leading-relaxed">{v.text}</p>
          </div>
        ))}
      </div>
    </section>

    <section className="section bg-white">
      <div className="container">
        <p className="eyebrow">How we work</p>
        <h2 className="h-section max-w-2xl">What you can expect from us</h2>
        <div className="mt-10 grid gap-5 md:grid-cols-3">
          {commitments.map((c) => (
            <div key={c.title} className="card p-7">
              <c.icon className="w-9 h-9 text-brand mb-4" aria-hidden />
              <h3 className="text-xl font-semibold mb-2">{c.title}</h3>
              <p className="text-muted leading-relaxed">{c.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>

    <CtaBand title="Work with us" text="Call or write to us about your project. We'll tell you honestly whether we're the right people for it." />
  </Layout>
);

export default About;
