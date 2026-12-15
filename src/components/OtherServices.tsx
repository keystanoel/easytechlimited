import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { services } from "@/content/services";

const OtherServices = ({ current }: { current: string }) => (
  <section className="section bg-mist">
    <div className="container">
      <h2 className="text-2xl md:text-3xl font-bold mb-8">Other services</h2>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {services.filter((s) => s.slug !== current).map((s) => (
          <Link key={s.slug} to={s.path} className="group card p-5 hover:border-brand/40 transition">
            <s.icon className="w-6 h-6 text-brand mb-3" aria-hidden />
            <h3 className="text-lg font-semibold">{s.title}</h3>
            <span className="mt-2 inline-flex items-center gap-1 text-sm font-semibold text-brand">
              View <ArrowRight size={14} aria-hidden />
            </span>
          </Link>
        ))}
      </div>
    </div>
  </section>
);

export default OtherServices;
