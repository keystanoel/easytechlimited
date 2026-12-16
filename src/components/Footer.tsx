import { Link } from "react-router-dom";
import { Mail, Phone, MapPin } from "lucide-react";
import Logo from "./Logo";
import { company } from "@/content/company";
import { services } from "@/content/services";

const Footer = () => (
  <footer className="bg-navy text-white/70">
    <div className="container py-14 grid gap-10 sm:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1.2fr_1.3fr]">
      <div>
        <Logo className="h-8 w-auto mb-4" />
        <p className="text-sm leading-relaxed max-w-xs">
          Software, payment integrations, networks and security systems, from a team in Lilongwe.
        </p>
      </div>

      <div>
        <h2 className="text-white text-sm font-semibold mb-4">Company</h2>
        <ul className="space-y-2.5 text-sm">
          <li><Link to="/" className="hover:text-white">Home</Link></li>
          <li><Link to="/about" className="hover:text-white">About us</Link></li>
          <li><Link to="/services" className="hover:text-white">Services</Link></li>
          <li><Link to="/contact" className="hover:text-white">Contact</Link></li>
        </ul>
      </div>

      <div>
        <h2 className="text-white text-sm font-semibold mb-4">Services</h2>
        <ul className="space-y-2.5 text-sm">
          {services.map((s) => (
            <li key={s.slug}><Link to={s.path} className="hover:text-white">{s.title}</Link></li>
          ))}
        </ul>
      </div>

      <div>
        <h2 className="text-white text-sm font-semibold mb-4">Contact</h2>
        <ul className="space-y-3 text-sm">
          <li className="flex gap-3"><MapPin size={17} className="text-brand-glow shrink-0 mt-0.5" aria-hidden />{company.location}</li>
          {company.emails.map((email) => (
            <li key={email} className="flex gap-3"><Mail size={17} className="text-brand-glow shrink-0 mt-0.5" aria-hidden />
              <a href={`mailto:${email}`} className="hover:text-white break-all">{email}</a></li>
          ))}
          <li className="flex gap-3"><Phone size={17} className="text-brand-glow shrink-0 mt-0.5" aria-hidden />
            <a href={company.phoneHref} className="hover:text-white">{company.phoneDisplay}</a></li>
        </ul>
      </div>
    </div>
    <div className="border-t border-white/10">
      <div className="container py-6 text-xs text-white/50">
        © {new Date().getFullYear()} {company.name}. All rights reserved.
      </div>
    </div>
  </footer>
);

export default Footer;
