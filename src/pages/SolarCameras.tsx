import { Link } from "react-router-dom";
import {
  ArrowRight, Camera, Sun, Smartphone, Signal, Mic, Bell, Moon, Cloud, HardDrive, Eye,
} from "lucide-react";
import Layout from "@/components/Layout";
import PageHero from "@/components/PageHero";
import CtaBand from "@/components/CtaBand";
import CheckList from "@/components/CheckList";
import OtherServices from "@/components/OtherServices";
import { contactPath } from "@/content/enquiries";
import { serviceBySlug } from "@/content/services";

const features = [
  { icon: Camera, title: "6K Ultra HD resolution", desc: "Sharp, detailed video, day and night." },
  { icon: Sun, title: "100% solar powered", desc: "Operates using the included solar panel, so no electricity connection is required." },
  { icon: Smartphone, title: "Remote viewing anywhere", desc: "View live footage from your smartphone via the V380 app, from anywhere in the world." },
  { icon: Signal, title: "SIM card connectivity", desc: "The camera uses a SIM card for internet access and works with mobile data from your preferred network." },
  { icon: Mic, title: "Two-way audio", desc: "Listen and speak through the camera using your phone." },
  { icon: Bell, title: "Motion detection and alerts", desc: "Receive instant notifications when movement is detected." },
  { icon: Moon, title: "Day and night vision", desc: "Clear visibility during both daytime and nighttime." },
  { icon: Cloud, title: "Cloud storage support", desc: "Record and save footage to the cloud, accessible remotely through the app." },
  { icon: HardDrive, title: "SD card support", desc: "Optional Micro SD card for local recording, with continuous storage and no cloud subscription." },
  { icon: Eye, title: "Wide-angle coverage", desc: "Multiple lenses provide extensive surveillance coverage around your property." },
];

const included = [
  "Camera unit",
  "Solar panel",
  "Professional installation and setup",
  "Mobile app configuration",
  "Customer training on how to use the camera",
];

const installation = [
  "Install the camera in the optimal location",
  "Mount the solar panel for maximum sunlight exposure",
  "Configure the SIM card connection",
  "Connect the camera to your smartphone",
  "Test live viewing and recording functions",
  "Provide user guidance before completion",
];

const appSteps = [
  "Download the V380 Pro app from the Google Play Store (Android) or Apple App Store (iPhone).",
  "Create an account.",
  "Scan the QR code on the camera.",
  "Follow the setup instructions provided by our technician.",
  "Start monitoring your property instantly.",
];

const SolarCameras = () => {
  const s = serviceBySlug("solar-cameras")!;
  return (
    <Layout>
      <PageHero
        eyebrow="EasyTech V380 solar-powered camera"
        title="Solar-powered 6K security cameras"
        intro={s.intro}
        image={s.image}
        back={{ to: "/services", label: "All services" }}
      >
        <div className="mt-8 flex flex-col sm:flex-row gap-3">
          <Link to={contactPath(s.slug)} className="btn-primary">Order a camera <ArrowRight size={18} aria-hidden /></Link>
          <a href="#price" className="btn-outline">See price and what's included</a>
        </div>
      </PageHero>

      {/* Price */}
      <section id="price" className="section bg-white scroll-mt-16">
        <div className="container grid gap-6 lg:grid-cols-2">
          <div className="rounded-2xl bg-navy text-white p-6 sm:p-8 md:p-10 flex flex-col justify-between">
            <div>
              <p className="font-heading text-sm font-semibold text-brand-glow mb-3">Price</p>
              <p className="font-heading text-[clamp(1.5rem,10.5vw,3rem)] md:text-6xl font-bold">MWK 450,000</p>
              <p className="mt-3 text-white/75 text-lg">All-inclusive package with installation and training.</p>
            </div>
            <Link to={contactPath(s.slug)} className="btn-primary mt-8 self-start">Order a camera <ArrowRight size={18} aria-hidden /></Link>
          </div>
          <div className="card p-6 sm:p-8 md:p-10">
            <h2 className="text-2xl font-bold mb-5">Price includes</h2>
            <CheckList items={included} />
            <p className="mt-6 rounded-xl bg-brand-light p-4 text-[0.9375rem]">
              <Signal className="inline w-4 h-4 text-brand mr-2 align-[-2px]" aria-hidden />
              <strong>Data bundle required.</strong> Because the camera streams live video to your phone, a SIM card with an active data bundle is required.
            </p>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="section bg-mist">
        <div className="container">
          <p className="eyebrow">Features</p>
          <h2 className="h-section mb-10">Key features</h2>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {features.map((f) => (
              <div key={f.title} className="card p-6">
                <f.icon className="w-8 h-8 text-brand mb-3" aria-hidden />
                <h3 className="text-lg font-semibold mb-1.5">{f.title}</h3>
                <p className="text-muted text-[0.9375rem] leading-relaxed">{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Recording options */}
      <section className="section bg-white">
        <div className="container">
          <p className="eyebrow">How it works</p>
          <h2 className="h-section">Two recording options</h2>
          <p className="mt-3 lead">Both options can be used at the same time.</p>
          <div className="mt-10 grid gap-5 md:grid-cols-2">
            <div className="card p-6 sm:p-8">
              <Cloud className="w-9 h-9 text-brand mb-4" aria-hidden />
              <h3 className="text-xl font-bold mb-4">Option 1: Cloud recording</h3>
              <ol className="list-decimal pl-5 space-y-2 text-muted">
                <li>Insert a SIM card with an active data bundle.</li>
                <li>Connect the camera to the V380 mobile app.</li>
                <li>Subscribe to cloud storage (if required).</li>
                <li>View live footage and recordings from anywhere.</li>
              </ol>
            </div>
            <div className="card p-6 sm:p-8">
              <HardDrive className="w-9 h-9 text-brand mb-4" aria-hidden />
              <h3 className="text-xl font-bold mb-4">Option 2: SD card recording</h3>
              <ol className="list-decimal pl-5 space-y-2 text-muted">
                <li>Insert a Micro SD card into the camera.</li>
                <li>Footage is recorded directly onto the SD card.</li>
                <li>Access recordings through the mobile app.</li>
              </ol>
            </div>
          </div>
        </div>
      </section>

      {/* App setup + installation */}
      <section className="section bg-mist">
        <div className="container grid gap-6 lg:grid-cols-2">
          <div className="card p-6 sm:p-8 md:p-10">
            <h2 className="text-2xl font-bold mb-6">Mobile app setup</h2>
            <ol className="space-y-4">
              {appSteps.map((step, i) => (
                <li key={step} className="flex gap-4">
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-brand font-heading text-sm font-bold text-white">{i + 1}</span>
                  <span className="pt-1">{step}</span>
                </li>
              ))}
            </ol>
          </div>
          <div className="card p-6 sm:p-8 md:p-10">
            <h2 className="text-2xl font-bold mb-2">Installation by EasyTech</h2>
            <p className="text-muted mb-5">Our team handles everything end to end:</p>
            <CheckList items={installation} />
            <h3 className="text-xl font-bold mt-8 mb-2">Support for 3 months</h3>
            <p className="text-muted leading-relaxed">
              EasyTech provides installation support and guidance to make sure your camera is working correctly. Our team is available to help with setup questions and basic troubleshooting for the first 3 months.
            </p>
          </div>
        </div>
      </section>

      <OtherServices current={s.slug} />
      <CtaBand title={s.cta.title} text={s.cta.text} button={s.cta.button} service={s.slug} />
    </Layout>
  );
};

export default SolarCameras;
