import Layout from "@/components/Layout";
import PageHero from "@/components/PageHero";
import CtaBand from "@/components/CtaBand";
import CheckList from "@/components/CheckList";
import OtherServices from "@/components/OtherServices";
import { serviceBySlug } from "@/content/services";

const ServiceDetail = ({ slug }: { slug: string }) => {
  const s = serviceBySlug(slug)!;
  return (
    <Layout>
      <PageHero title={s.title} intro={s.intro} image={s.image} back={{ to: "/services", label: "All services" }}>
        {s.badge && (
          <span className="mt-6 inline-block rounded-full border border-brand-glow/40 bg-brand/20 px-3 py-1 text-xs font-semibold text-white">
            {s.badge}
          </span>
        )}
      </PageHero>

      <section className="section bg-white">
        <div className="container">
          <nav aria-label="On this page" className="mb-10 flex flex-wrap gap-2">
            {s.features.map((f, i) => (
              <a key={f.title} href={`#f${i + 1}`} className="rounded-full border border-line px-4 py-2 text-sm hover:border-brand hover:text-brand">
                {f.title}
              </a>
            ))}
          </nav>
          <div className="grid gap-6 lg:grid-cols-2">
            {s.features.map((f, i) => (
              <article key={f.title} id={`f${i + 1}`} className="card p-7 md:p-9 scroll-mt-24">
                <div className="mb-5 inline-flex h-12 w-12 items-center justify-center rounded-xl bg-brand-light">
                  <f.icon className="w-6 h-6 text-brand" aria-hidden />
                </div>
                <h2 className="text-2xl md:text-[28px] font-bold mb-3">{f.title}</h2>
                <p className="text-muted leading-relaxed mb-6">{f.desc}</p>
                <CheckList items={f.benefits} className="text-[15px]" />
              </article>
            ))}
          </div>
        </div>
      </section>

      <OtherServices current={s.slug} />
      <CtaBand title={s.cta.title} text={s.cta.text} button={s.cta.button} service={s.slug} />
    </Layout>
  );
};

export default ServiceDetail;
