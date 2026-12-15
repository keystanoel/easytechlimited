import type { ReactNode } from "react";
import Navbar from "./Navbar";
import Footer from "./Footer";

const Layout = ({ children }: { children: ReactNode }) => (
  <div className="min-h-screen flex flex-col">
    <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-lg focus:bg-white focus:px-4 focus:py-2 focus:text-ink">
      Skip to content
    </a>
    {__PREVIEW__ && (
      <p className="bg-brand-light px-4 py-2 text-center text-sm text-ink">
        Preview of the new EasyTech site. Not live yet.
      </p>
    )}
    <Navbar />
    <main id="main" className="flex-1">
      {children}
    </main>
    <Footer />
  </div>
);

export default Layout;
