import { Link } from "react-router-dom";
import { ArrowRight, Phone, MapPin, CheckCircle2 } from "lucide-react";
import Layout from "@/components/Layout";
import CtaBand from "@/components/CtaBand";
import { services } from "@/content/services";
import { company } from "@/content/company";
import { commitments } from "@/content/commitments";
import heroImg from "@/assets/hero-bg.webp";
import heroImgSm from "@/assets/hero-bg-sm.webp";
import teamImg from "@/assets/team-sm.webp";
import solarImg from "@/assets/services-solar-camera.webp";

const partners = ["Airtel Money", "TNM Mpamba", "Visa", "Mastercard", "PayPal", "Stripe"];

const Home = () => (
  <Layout>
    {/* Hero */}
    <section className="relative overflow-hidden bg-navy text-white">
      <img
        src={heroImg}
        srcSet={`${heroImgSm} 800w, ${heroImg} 1600w`}
        sizes="100vw"
        alt=""
        aria-hidden
        {...{ fetchpriority: "high" }}
        className="absolute inset-0 h-full w-full object-cover opacity-60"
      />
      <div className="absolute inset-0 bg-gradient-to-r from-navy via-navy/85 to-navy/20" />
      <div className="relative container py-20 sm:py-24 md:py-32">
        <p className="font-heading text-sm font-semibold text-brand-glow mb-4 flex items-center gap-2">
          <MapPin size={16} aria-hidden /> Easy Technologies Limited · Lilongwe, Malawi
        </p>
        <h1 className="text-white text-[40px] leading-[1.05] sm:text-6xl md:text-7xl font-bold max-w-3xl">
          Technology solutions that empower your business
        </h1>
        <p className="mt-6 max-w-xl text-lg md:text-xl text-white/80 leading-relaxed">
          A consultancy specializing in expert API integrations and digital solutions for businesses and public sector clients across Malawi and beyond.
        </p>
        <div className="mt-9 flex flex-col sm:flex-row gap-3">
          <Link to="/services" className="btn-primary">Explore our services <ArrowRight size={18} aria-hidden /></Link>
          <a href={company.phoneHref} className="btn-outline"><Phone size={17} aria-hidden /> Call {company.phoneDisplay}</a>
        </div>
      </div>
      <div className="relative border-t border-white/10 bg-navy/70">
        <div className="container py-5 flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-white/70">
          <span className="text-white font-medium">Payment integrations we build for:</span>
          {partners.map((p) => <span key={p}>{p}</span>)}
        </div>
      </div>
    </section>

    {/* Services */}
    <section className="section bg-white">
      <div className="container">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10 md:mb-14">
          <div className="max-w-2xl">
            <p className="eyebrow">What we do</p>
            <h2 className="h-section">Five ways we help your business run better</h2>
          </div>
          <Link to="/services" className="btn-outline-dark self-start md:self-auto">All services <ArrowRight size={17} aria-hidden /></Link>
        </div>
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((s) => (
            <Link key={s.slug} to={s.path} className="group card overflow-hidden flex flex-col hover:border-brand/40 hover:shadow-xl hover:shadow-brand/5 transition">
              <div className="relative aspect-[16/9] overflow-hidden bg-navy">
                <img src={s.image} alt="" loading="lazy" width={900} height={900} className="h-full w-full object-cover opacity-90 group-hover:scale-[1.03] transition-transform duration-500" />
                {s.badge && <span className="absolute left-4 top-4 rounded-full bg-white px-3 py-1 text-xs font-semibold text-brand">{s.badge}</span>}
              </div>
              <div className="p-6 flex flex-col flex-1">
                <div className="flex items-center gap-3 mb-2">
                  <s.icon className="w-6 h-6 text-brand" aria-hidden />
                  <h3 className="text-xl font-semibold">{s.title}</h3>
                </div>
                <p className="text-muted text-[15px] leading-relaxed flex-1">{s.short}</p>
                <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-brand">
                  Learn more <ArrowRight size={15} className="group-hover:translate-x-0.5 transition-transform" aria-hidden />
                </span>
              </div>
            </Link>
          ))}
          <div className="card p-6 bg-mist border-dashed flex flex-col justify-center">
            <h3 className="text-xl font-semibold mb-2">Not sure what you need?</h3>
            <p className="text-muted text-[15px] mb-5">Our IT consulting helps you plan the right technology for your goals and budget.</p>
            <Link to="/contact" className="btn-primary self-start">Talk to a consultant</Link>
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
          <h2 className="text-white h-section">Watch your property from anywhere, with no electricity needed</h2>
          <p className="mt-5 text-lg text-white/75 leading-relaxed">
            6K Ultra HD video, powered by its own solar panel and connected by SIM card, so you can view live footage on your phone wherever you are.
          </p>
          <div className="mt-8 flex flex-wrap items-end gap-x-8 gap-y-4">
            <div>
              <p className="text-sm text-white/60">All-inclusive price</p>
              <p className="font-heading text-4xl md:text-5xl font-bold text-white">MWK 450,000</p>
            </div>
            <ul className="text-sm text-white/80 space-y-1.5">
              {["Camera and solar panel", "Professional installation and setup", "App setup and training"].map((i) => (
                <li key={i} className="flex items-center gap-2"><CheckCircle2 size={16} className="text-brand-glow" aria-hidden />{i}</li>
              ))}
            </ul>
          </div>
          <div className="mt-9 flex flex-col sm:flex-row gap-3">
            <Link to="/services/solar-cameras" className="btn-primary">See camera details <ArrowRight size={18} aria-hidden /></Link>
            <Link to="/contact" className="btn-outline">Order a camera</Link>
          </div>
        </div>
      </div>
    </section>

    {/* About preview */}
    <section className="section bg-mist">
      <div className="container grid gap-10 lg:grid-cols-2 lg:items-center">
        <div className="order-2 lg:order-1">
          <p className="eyebrow">About us</p>
          <h2 className="h-section">Innovation-driven consultancy, based in Lilongwe</h2>
          <p className="mt-5 lead">
            We empower clients with exceptional IT infrastructure, consulting services, and cutting-edge technology that drives digital transformation across the region and beyond.
          </p>
          <Link to="/about" className="btn-outline-dark mt-8">Who we are <ArrowRight size={17} aria-hidden /></Link>
        </div>
        <div className="order-1 lg:order-2 overflow-hidden rounded-2xl aspect-[16/10]">
          <img src={teamImg} alt="Consultants reviewing a data dashboard in a meeting" loading="lazy" width={800} height={450} className="h-full w-full object-cover" />
        </div>
      </div>
    </section>

    {/* Commitments */}
    <section className="section bg-white">
      <div className="container">
        <p className="eyebrow">Our commitment</p>
        <h2 className="h-section max-w-2xl">Quality and support you can count on</h2>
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

    <CtaBand title="Ready to transform your business?" text="Let's discuss how our technology solutions can drive your digital transformation and accelerate growth." />
  </Layout>
);

export default Home;
