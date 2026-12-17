import { Link } from "react-router-dom";
import { ArrowRight, Clock, MessageSquareText } from "lucide-react";
import Layout from "@/components/Layout";
import PageHero from "@/components/PageHero";
import PaymentLogo from "@/components/PaymentLogo";
import CheckList from "@/components/CheckList";
import { contactPath } from "@/content/enquiries";
import { payments } from "@/content/payments";

const PaymentDetail = ({ slug }: { slug: string }) => {
  const p = payments.find((x) => x.slug === slug)!;
  return (
    <Layout>
      <PageHero title={p.name} intro={p.intro} back={{ to: "/", label: "Home" }}>
        <p className="mt-6 inline-flex items-center gap-2 rounded-full border border-brand-glow/40 bg-brand/20 px-4 py-1.5 text-sm font-semibold text-white">
          <Clock size={16} aria-hidden /> Open API coming soon
        </p>
      </PageHero>

      <section className="section bg-mist">
        <div className="container grid gap-5 lg:grid-cols-2">
          <div className="card flex flex-col items-start p-6 md:p-8">
            <Clock className="mb-4 h-9 w-9 text-brand" aria-hidden />
            <h2 className="text-2xl font-bold">Coming soon on our portal</h2>
            <p className="mt-3 text-muted">
              We're preparing open APIs for our portal, so developers can connect to {p.name} themselves. They aren't available yet.
            </p>
            <p className="mt-3 text-muted">You don't have to wait for that. Ask for a quote and our team will look at connecting it for you.</p>
          </div>

          <div className="card flex flex-col items-start p-6 md:p-8">
            {p.logo ? (
              <span className="mb-4"><PaymentLogo payment={p} plate="h-14 w-28 border border-line p-2" icon="" /></span>
            ) : (
              <MessageSquareText className="mb-4 h-9 w-9 text-brand" aria-hidden />
            )}
            <h2 className="text-2xl font-bold">Get a quote for {p.name}</h2>
            <p className="mt-3 mb-5 text-muted">Your message is already written for you. It helps if you add:</p>
            <CheckList items={["What you sell, or what people will be paying for", "The website, app or system you use now", "When you'd like to start taking payments"]} />
            <Link to={contactPath(p.slug)} className="btn-primary mt-7 w-full sm:w-auto">Get a quote <ArrowRight size={18} aria-hidden /></Link>
          </div>
        </div>
      </section>

      <section className="section bg-white">
        <div className="container">
          <h2 className="text-2xl font-bold md:text-3xl">Other payments</h2>
          <div className="mt-6 grid gap-3 xs:grid-cols-2 lg:grid-cols-5">
            {payments.filter((x) => x.slug !== slug).map((x) => (
              <Link key={x.slug} to={x.path} className="card flex items-center gap-3 p-4 font-heading font-semibold transition hover:border-brand/50">
                <PaymentLogo payment={x} icon="h-5 w-5 text-brand" /> {x.name}
              </Link>
            ))}
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default PaymentDetail;
