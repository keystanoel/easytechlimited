import { Eye, Target } from "lucide-react";
import Layout from "@/components/Layout";
import PageHero from "@/components/PageHero";
import CtaBand from "@/components/CtaBand";
import { company } from "@/content/company";
import { commitments } from "@/content/commitments";
import aboutImg from "@/assets/about-bg.webp";
import teamImg from "@/assets/team.webp";

const About = () => (
  <Layout>
    <PageHero eyebrow="About us" title="Who we are" intro={company.summary} image={aboutImg} />

    <section className="section bg-white">
      <div className="container grid gap-10 lg:grid-cols-2 lg:items-center">
        <div className="overflow-hidden rounded-2xl aspect-[16/10]">
          <img src={teamImg} alt="Consultants reviewing a data dashboard in a meeting" loading="lazy" width={1600} height={900} className="h-full w-full object-cover" />
        </div>
        <div>
          <p className="eyebrow">Our team</p>
          <h2 className="h-section">Expert consultants, real results</h2>
          <p className="mt-5 lead">
            Our team of seasoned technology consultants brings decades of combined experience across software engineering, cloud architecture, cybersecurity, and API integration. We're passionate about solving complex technical challenges and delivering solutions that make a tangible difference.
          </p>
          <p className="mt-4 lead">
            Based in Lilongwe, Malawi, we serve clients across the region and internationally, bringing world-class technology expertise to businesses of all sizes.
          </p>
        </div>
      </div>
    </section>

    <section className="section bg-navy text-white">
      <div className="container grid gap-5 md:grid-cols-2">
        {[
          { icon: Eye, title: "Our vision", text: "Shape a future where technology empowers all communities and businesses through innovative, scalable, and sustainable solutions." },
          { icon: Target, title: "Our mission", text: "Empower clients with exceptional IT infrastructure, consulting services, and cutting-edge technology that boosts efficiency, connectivity, and digital transformation." },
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
        <p className="eyebrow">Our commitment</p>
        <h2 className="h-section max-w-2xl">Quality and support</h2>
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

    <CtaBand title="Work with us" text="Discover how Easy Technologies can help transform your business with innovative technology solutions." />
  </Layout>
);

export default About;
