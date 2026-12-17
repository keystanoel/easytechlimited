import { Link } from "react-router-dom";
import { ArrowRight, Phone, CheckCircle2 } from "lucide-react";
import Layout from "@/components/Layout";
import CtaBand from "@/components/CtaBand";
import PaymentLogo from "@/components/PaymentLogo";
import { contactPath } from "@/content/enquiries";
import { payments } from "@/content/payments";
import { services } from "@/content/services";
import { company } from "@/content/company";
import { commitments } from "@/content/commitments";
import solarImg from "@/assets/services-solar-camera.webp";

const Home = () => (
  <Layout>
    {/* Hero */}
    <section className="relative overflow-hidden bg-navy bg-dots text-white">
      <div className="relative container py-14 sm:py-20 md:py-28 short:py-10">
        <h1 className="text-white text-[clamp(1.75rem,11vw,2.5rem)] leading-[1.05] sm:text-6xl md:text-7xl font-bold max-w-3xl">
          IT work for Malawian businesses, done properly
        </h1>
        <p className="mt-6 max-w-xl text-lg md:text-xl text-white/80 leading-relaxed">
          We build software, connect your systems to mobile money and card payments, and install the networks, cameras and backup power your business depends on.
        </p>
        <div className="mt-9 flex flex-col sm:flex-row gap-3">
          <Link to="/services" className="btn-primary">See what we do <ArrowRight size={18} aria-hidden /></Link>
          <a href={company.phoneHref} className="btn-outline"><Phone size={17} aria-hidden /> Call {company.phoneDisplay}</a>
        </div>
      </div>
      <div className="relative border-t border-white/10 bg-navy/70">
        <nav aria-label="Payments we connect to" className="container flex flex-col gap-x-6 gap-y-3 py-5 lg:flex-row lg:items-center">
          <p className="shrink-0 font-medium">Payments we connect to:</p>
          <ul className="grid gap-2 xs:grid-cols-2 sm:grid-cols-3 lg:flex lg:flex-wrap">
            {payments.map((p) => (
              <li key={p.slug}>
                <Link to={p.path} className="flex min-h-[44px] items-center gap-2 rounded-lg border border-white/15 px-3.5 text-[0.9375rem] text-white/85 transition-colors hover:border-brand-glow hover:bg-white/10 hover:text-white">
                  <PaymentLogo payment={p} icon="h-[1.0625rem] w-[1.0625rem] text-brand-glow" /> {p.name}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </section>

    {/* Services */}
    <section className="section bg-white">
      <div className="container">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10 md:mb-14">
          <div className="max-w-2xl">
            <h2 className="h-section">We are experts in</h2>
          </div>
          <Link to="/services" className="btn-outline-dark self-start md:self-auto">All services <ArrowRight size={17} aria-hidden /></Link>
        </div>
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((s) => (
            <Link key={s.slug} to={s.path} className="group card overflow-hidden flex flex-col hover:border-brand/40 hover:shadow-xl hover:shadow-brand/5 transition">
              <div className="p-6 flex flex-col flex-1">
                <div className="flex items-center justify-between mb-5">
                  <span className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-brand-light">
                    <s.icon className="w-6 h-6 text-brand" aria-hidden />
                  </span>
                  {s.badge && <span className="rounded-full bg-brand-light px-3 py-1 text-xs font-semibold text-brand">{s.badge}</span>}
                </div>
                <h3 className="text-xl font-semibold mb-2">{s.title}</h3>
                <p className="text-muted text-[0.9375rem] leading-relaxed flex-1">{s.short}</p>
                <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-brand">
                  Learn more <ArrowRight size={15} className="group-hover:translate-x-0.5 transition-transform" aria-hidden />
                </span>
              </div>
            </Link>
          ))}
          <div className="card p-6 bg-mist border-dashed flex flex-col justify-center">
            <h3 className="text-xl font-semibold mb-2">Not sure what you need?</h3>
            <p className="text-muted text-[0.9375rem] mb-5">Tell us the problem. We'll suggest what to fix first and what it will cost.</p>
            <Link to="/contact" className="btn-primary self-start">Ask us</Link>
          </div>
        </div>
      </div>
    </section>

    {/* Featured product */}
    <section className="section bg-navy text-white">
      <div className="container grid gap-10 lg:grid-cols-2 lg:items-center">
        <div className="relative overflow-hidden rounded-2xl aspect-[4/3] lg:aspect-square">
          <img src={solarImg} alt="EasyTech solar-powered security camera" loading="lazy" width={900} height={900} className="h-full w-full object-cover" />
        </div>
        <div>
          <p className="font-heading text-sm font-semibold text-brand-glow mb-3">New · EasyTech V380 solar-powered camera</p>
          <h2 className="text-white h-section">Watch your property from your phone, even with no power on site</h2>
          <p className="mt-5 text-lg text-white/75 leading-relaxed">
            The camera records in 6K, charges from its own solar panel and connects through a SIM card. Open the app and you see what it sees.
          </p>
          <div className="mt-8 flex flex-wrap items-end gap-x-8 gap-y-4">
            <div>
              <p className="text-sm text-white/60">All-inclusive price</p>
              <p className="font-heading text-[clamp(1.5rem,10vw,2.25rem)] md:text-5xl font-bold text-white">MWK 450,000</p>
            </div>
            <ul className="text-sm text-white/80 space-y-1.5">
              {["Camera and solar panel", "Professional installation and setup", "App setup and training"].map((i) => (
                <li key={i} className="flex items-center gap-2"><CheckCircle2 size={16} className="text-brand-glow" aria-hidden />{i}</li>
              ))}
            </ul>
          </div>
          <div className="mt-9 flex flex-col sm:flex-row gap-3">
            <Link to="/services/solar-cameras" className="btn-primary">See camera details <ArrowRight size={18} aria-hidden /></Link>
            <Link to={contactPath("solar-cameras")} className="btn-outline">Order a camera</Link>
          </div>
        </div>
      </div>
    </section>

    {/* About preview */}
    <section className="section bg-mist">
      <div className="container max-w-3xl">
        <div>
          <p className="eyebrow">About us</p>
          <h2 className="h-section">A Lilongwe team that builds and installs</h2>
          <p className="mt-5 lead">
            We do both sides of IT: the software and the equipment. That means one company can build your system, connect it to payments, and install the network and power it runs on.
          </p>
          <Link to="/about" className="btn-outline-dark mt-8">Who we are <ArrowRight size={17} aria-hidden /></Link>
        </div>
      </div>
    </section>

    {/* Commitments */}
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

    <CtaBand title="Tell us what you need" text="A short call is usually enough for us to tell you whether we can help and roughly what it would cost." />
  </Layout>
);

export default Home;
