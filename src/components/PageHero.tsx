import type { ReactNode } from "react";
import { Link } from "react-router-dom";
import { ArrowLeft } from "lucide-react";

type Props = {
  eyebrow?: string;
  title: string;
  intro?: ReactNode;
  image?: string;
  back?: { to: string; label: string };
  children?: ReactNode;
};

const PageHero = ({ eyebrow, title, intro, image, back, children }: Props) => (
  <section className="relative overflow-hidden bg-navy bg-dots text-white">
    {image && (
      <>
        <img src={image} alt="" aria-hidden className="absolute inset-0 h-full w-full object-cover opacity-40" />
        <div className="absolute inset-0 bg-gradient-to-r from-navy via-navy/90 to-navy/40" />
      </>
    )}
    <div className="relative container py-12 sm:py-16 md:py-20 short:py-8">
      {back && (
        <Link to={back.to} className="inline-flex items-center gap-2 text-sm text-white/75 hover:text-white mb-6">
          <ArrowLeft size={16} aria-hidden /> {back.label}
        </Link>
      )}
      {eyebrow && <p className="font-heading text-sm font-semibold text-brand-glow mb-3">{eyebrow}</p>}
      <h1 className="text-white text-[clamp(1.625rem,10vw,2.25rem)] sm:text-5xl md:text-6xl font-bold max-w-3xl">{title}</h1>
      {intro && <p className="mt-5 max-w-2xl text-lg text-white/75 leading-relaxed">{intro}</p>}
      {children}
    </div>
  </section>
);

export default PageHero;
