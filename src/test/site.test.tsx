import { renderToString } from "react-dom/server";
import { MemoryRouter } from "react-router-dom";
import { render, screen } from "@testing-library/react";
import App from "@/App";
import { routes } from "@/routes";
import { buildMailto } from "@/lib/mailto";

const html = (path: string) =>
  renderToString(
    <MemoryRouter initialEntries={[path]}>
      <App />
    </MemoryRouter>,
  );

describe("pages", () => {
  it.each(routes.map((r) => r.path))("%s renders one h1 and its own title", (path) => {
    const out = html(path);
    expect(out.match(/<h1/g)?.length).toBe(1);
    const meta = routes.find((r) => r.path === path)!.meta;
    expect(meta.title.length).toBeGreaterThan(10);
    expect(meta.description.length).toBeGreaterThan(50);
  });

  it("gives every page a different title", () => {
    const titles = routes.map((r) => r.meta.title);
    expect(new Set(titles).size).toBe(titles.length);
  });

  it("only links to pages that exist", () => {
    const known = new Set(routes.map((r) => r.path));
    for (const r of routes) {
      for (const [, href] of html(r.path).matchAll(/href="(\/[^"#]*)"/g)) {
        expect(known.has(href), `${r.path} links to ${href}`).toBe(true);
      }
    }
  });

  it("shows a helpful page for unknown addresses", () => {
    render(
      <MemoryRouter initialEntries={["/nope"]}>
        <App />
      </MemoryRouter>,
    );
    expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent("couldn't find");
  });
});

describe("contact details", () => {
  it.each(routes.map((r) => r.path))("%s shows both email addresses", (path) => {
    const out = html(path);
    expect(out).toContain('href="mailto:info@easytechlimited.com"');
    expect(out).toContain('href="mailto:info.easytech@yahoo.com"');
  });
});

describe("contact form", () => {
  it("addresses the email to EasyTech with the visitor's details", () => {
    const url = buildMailto({ name: "Chikondi", email: "c@example.com", phone: "", topic: "API Integration", message: "Hello" });
    expect(url.startsWith("mailto:info@easytechlimited.com,info.easytech@yahoo.com?subject=Website%20enquiry%3A%20API%20Integration")).toBe(true);
    expect(decodeURIComponent(url)).toContain("Name: Chikondi");
    expect(decodeURIComponent(url)).not.toContain("Phone:");
  });
});
