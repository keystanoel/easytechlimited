import { useEffect, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { Menu, X, Phone } from "lucide-react";
import Logo from "./Logo";
import { company } from "@/content/company";

const links = [
  { label: "Home", to: "/" },
  { label: "Services", to: "/services" },
  { label: "Solar cameras", to: "/services/solar-cameras" },
  { label: "About", to: "/about" },
  { label: "Contact", to: "/contact" },
];

const linkClass = ({ isActive }: { isActive: boolean }) =>
  `font-heading text-[15px] font-medium transition-colors hover:text-white ${isActive ? "text-white" : "text-white/70"}`;

const Navbar = () => {
  const [open, setOpen] = useState(false);
  const { pathname } = useLocation();
  useEffect(() => setOpen(false), [pathname]);

  return (
    <header className="sticky top-0 z-50 bg-navy/95 backdrop-blur border-b border-white/10">
      <nav className="container flex h-16 items-center justify-between gap-6" aria-label="Main">
        <Link to="/" className="shrink-0" aria-label="EasyTech home">
          <Logo className="h-7 sm:h-8 w-auto" />
        </Link>

        <div className="hidden lg:flex items-center gap-7">
          {links.map((l) => (
            <NavLink key={l.to} to={l.to} end={l.to === "/" || l.to === "/services"} className={linkClass}>
              {l.label}
            </NavLink>
          ))}
        </div>

        <div className="hidden lg:flex items-center gap-4">
          <a href={company.phoneHref} className="flex items-center gap-2 text-sm text-white/80 hover:text-white">
            <Phone size={16} aria-hidden /> {company.phoneDisplay}
          </a>
          <Link to="/contact" className="btn-primary !min-h-[40px] !px-4">Get a quote</Link>
        </div>

        <button
          type="button"
          className="lg:hidden -mr-2 p-2.5 text-white"
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label={open ? "Close menu" : "Open menu"}
          onClick={() => setOpen((o) => !o)}
        >
          {open ? <X size={26} /> : <Menu size={26} />}
        </button>
      </nav>

      {open && (
        <div id="mobile-menu" className="lg:hidden border-t border-white/10 bg-navy">
          <div className="container py-4 flex flex-col">
            {links.map((l) => (
              <NavLink
                key={l.to}
                to={l.to}
                end={l.to === "/" || l.to === "/services"}
                className={({ isActive }) =>
                  `py-3 font-heading text-lg border-b border-white/5 ${isActive ? "text-white" : "text-white/75"}`
                }
              >
                {l.label}
              </NavLink>
            ))}
            <div className="grid grid-cols-2 gap-3 pt-5">
              <a href={company.phoneHref} className="btn-outline"><Phone size={16} aria-hidden /> Call us</a>
              <Link to="/contact" className="btn-primary">Get a quote</Link>
            </div>
          </div>
        </div>
      )}
    </header>
  );
};

export default Navbar;
