import { renderToString } from "react-dom/server";
import { StaticRouter } from "react-router-dom/server";
import App from "./App";
import { routes, notFoundMeta } from "./routes";

export const render = (url: string) =>
  renderToString(
    <StaticRouter location={url} future={{ v7_startTransition: true, v7_relativeSplatPath: true }}>
      <App />
    </StaticRouter>,
  );

export const pages = routes.map((r) => ({ path: r.path, meta: r.meta, hidden: r.hidden }));
export { notFoundMeta };
