import { Link } from "react-router-dom";
import Layout from "@/components/Layout";

const NotFound = () => (
  <Layout>
    <section className="section bg-white">
      <div className="container max-w-xl text-center py-10">
        <p className="eyebrow">Error 404</p>
        <h1 className="text-4xl md:text-5xl font-bold">We couldn't find that page</h1>
        <p className="mt-4 lead">The link may be old or mistyped. These pages might help:</p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Link to="/" className="btn-primary">Home</Link>
          <Link to="/services" className="btn-outline-dark">Services</Link>
          <Link to="/contact" className="btn-outline-dark">Contact</Link>
        </div>
      </div>
    </section>
  </Layout>
);

export default NotFound;
