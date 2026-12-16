import { useEffect } from "react";
import { Routes, Route, useLocation } from "react-router-dom";
import { routes, notFoundMeta } from "@/routes";
import NotFound from "@/pages/NotFound";
import { company } from "@/content/company";

const setMeta = (selector: string, attr: string, value: string) => {
  const el = document.head.querySelector(selector);
  if (el) el.setAttribute(attr, value);
};

/** Keeps the title, description and canonical link in step with the page as people click around. */
const RouteEffects = () => {
  // GitHub Pages opens pages with a trailing slash (/contact/), but routes are listed without one.
  const pathname = useLocation().pathname.replace(/\/+$/, "") || "/";
  useEffect(() => {
    window.scrollTo(0, 0);
    const route = routes.find((r) => r.path === pathname);
    const meta = route?.meta ?? notFoundMeta;
    document.title = meta.title;
    setMeta('meta[name="description"]', "content", meta.description);
    setMeta('meta[property="og:title"]', "content", meta.title);
    setMeta('meta[property="og:description"]', "content", meta.description);
    setMeta('link[rel="canonical"]', "href", company.url + (pathname === "/" ? "/" : pathname));
  }, [pathname]);
  return null;
};

const App = () => (
  <>
    <RouteEffects />
    <Routes>
      {routes.map((r) => (
        <Route key={r.path} path={r.path} element={r.element} />
      ))}
      <Route path="*" element={<NotFound />} />
    </Routes>
  </>
);

export default App;
