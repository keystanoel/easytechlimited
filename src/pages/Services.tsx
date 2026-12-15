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
      title="What we offer"
      intro="Technology solutions tailored to your business needs, from custom software to secure infrastructure and seamless API integrations."
    />

    <section className="section bg-mist">
      <div className="container space-y-6">
        {services.map((s) => (
          <Link
            key={s.slug}
            to={s.path}
            className="group card overflow-hidden grid md:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] hover:border-brand/40 hover:shadow-xl hover:shadow-brand/5 transition"
          >
            <div className="relative aspect-[16/9] md:aspect-auto md:min-h-[260px] overflow-hidden bg-navy">
              <img src={s.image} alt="" loading="lazy" width={900} height={900} className="absolute inset-0 h-full w-full object-cover group-hover:scale-[1.03] transition-transform duration-500" />
            </div>
            <div className="p-6 md:p-8">
              <div className="flex flex-wrap items-center gap-3 mb-3">
                <s.icon className="w-7 h-7 text-brand" aria-hidden />
                <h2 className="text-2xl md:text-[28px] font-bold">{s.title}</h2>
                {s.badge && <span className="rounded-full bg-brand-light px-3 py-1 text-xs font-semibold text-brand">{s.badge}</span>}
              </div>
              <p className="text-muted mb-5">{s.short}</p>
              <ul className="grid gap-2.5 sm:grid-cols-2">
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

    <CtaBand title="Need a custom solution?" text="Tell us about your project and we'll put together the right technology for your business." button="Let's talk" />
  </Layout>
);

export default Services;
