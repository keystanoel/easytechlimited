import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import Layout from "@/components/Layout";
import PageHero from "@/components/PageHero";
import CtaBand from "@/components/CtaBand";
import { services } from "@/content/services";

const Services = () => (
  <Layout>
    <PageHero
      eyebrow="Our services"
      title="What we do"
      intro="Five kinds of work, from writing software to installing cameras. Pick one to see the details, or call us if you're not sure which fits."
    />

    <section className="section bg-mist">
      <div className="container space-y-6">
        {services.map((s) => (
          <Link
            key={s.slug}
            to={s.path}
            className="group card overflow-hidden block hover:border-brand/40 hover:shadow-xl hover:shadow-brand/5 transition"
          >
            <div className="p-6 md:p-8">
              <div className="flex flex-wrap items-center gap-3 mb-3">
                <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-brand-light">
                  <s.icon className="w-6 h-6 text-brand" aria-hidden />
                </span>
                <h2 className="text-2xl md:text-[28px] font-bold">{s.title}</h2>
                {s.badge && <span className="rounded-full bg-brand-light px-3 py-1 text-xs font-semibold text-brand">{s.badge}</span>}
              </div>
              <p className="text-muted mb-5">{s.short}</p>
              <ul className="grid gap-2.5 sm:grid-cols-2 lg:grid-cols-4">
                {s.items.map((i) => (
                  <li key={i.label} className="flex items-center gap-3 rounded-lg bg-mist px-3 py-2.5 text-[15px]">
                    <i.icon className="w-4 h-4 text-brand shrink-0" aria-hidden /> {i.label}
                  </li>
                ))}
              </ul>
              <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-brand">
                Learn more <ArrowRight size={15} className="group-hover:translate-x-0.5 transition-transform" aria-hidden />
              </span>
            </div>
          </Link>
        ))}
      </div>
    </section>

    <CtaBand title="Not on the list?" text="We take on plenty of jobs that don't fit neatly into these five. Ask us." button="Ask us" />
  </Layout>
);

export default Services;
