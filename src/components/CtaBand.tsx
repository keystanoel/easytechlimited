import { Link } from "react-router-dom";
import { ArrowRight, Phone } from "lucide-react";
import { company } from "@/content/company";
import { contactPath } from "@/content/enquiries";

type Props = { title: string; text: string; button?: string; service?: string };

const CtaBand = ({ title, text, button = "Get in touch", service }: Props) => (
  <section className="bg-brand text-white">
    <div className="container py-14 md:py-16 flex flex-col lg:flex-row lg:items-center gap-8 justify-between">
      <div className="max-w-2xl">
        <h2 className="text-white text-3xl md:text-4xl font-bold">{title}</h2>
        <p className="mt-3 text-white/85 text-lg">{text}</p>
      </div>
      <div className="flex flex-col sm:flex-row gap-3">
        <Link to={contactPath(service)} className="btn-light">{button} <ArrowRight size={18} aria-hidden /></Link>
        <a href={company.phoneHref} className="btn-outline !border-white/50"><Phone size={17} aria-hidden /> {company.phoneDisplay}</a>
      </div>
    </div>
  </section>
);

export default CtaBand;
