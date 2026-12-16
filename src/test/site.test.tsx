import { renderToString } from "react-dom/server";
import { MemoryRouter } from "react-router-dom";
import { fireEvent, render, screen } from "@testing-library/react";
import App from "@/App";
import { routes } from "@/routes";
import ContactForm from "@/components/ContactForm";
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

describe("sending from the page", () => {
  const reply = (body: object, ok = true) => vi.fn().mockResolvedValue({ ok, json: async () => body });
  const fill = () => {
    render(<ContactForm />);
    fireEvent.change(screen.getByLabelText("Your name"), { target: { value: "Chikondi" } });
    fireEvent.change(screen.getByLabelText("Email"), { target: { value: "c@example.com" } });
    fireEvent.change(screen.getByLabelText("Message"), { target: { value: "Hello" } });
  };
  const send = () => fireEvent.click(screen.getByRole("button", { name: /send message/i }));
  afterEach(() => vi.unstubAllGlobals());

  it("sends to both inboxes, then says the message was sent and clears the form", async () => {
    const fetchMock = reply({ success: "true" });
    vi.stubGlobal("fetch", fetchMock);
    fill();
    fireEvent.click(screen.getByLabelText("API Integration"));
    send();
    expect(await screen.findByText("Message sent")).toBeInTheDocument();
    const [url, init] = fetchMock.mock.calls[0];
    expect(url).toBe("https://formsubmit.co/ajax/info.easytech@yahoo.com");
    expect(JSON.parse(init.body)).toMatchObject({ name: "Chikondi", topic: "API Integration", message: "Hello", _replyto: "c@example.com", _cc: "info@easytechlimited.com" });
    expect(screen.getByLabelText("Message")).toHaveValue("");
  });

  it.each([
    ["the service refuses it", reply({ success: "false", message: "needs activation" })],
    ["the connection drops", vi.fn().mockRejectedValue(new TypeError("Failed to fetch"))],
  ])("keeps the text and never claims success when %s", async (_, fetchMock) => {
    vi.stubGlobal("fetch", fetchMock);
    fill();
    send();
    expect(await screen.findByText("Your message wasn't sent.")).toBeInTheDocument();
    expect(screen.queryByText("Message sent")).toBeNull();
    expect(screen.getByLabelText("Message")).toHaveValue("Hello");
  });

  it("points out missing details without sending", () => {
    const fetchMock = reply({ success: "true" });
    vi.stubGlobal("fetch", fetchMock);
    render(<ContactForm />);
    send();
    expect(screen.getByText("Please enter your name.")).toBeInTheDocument();
    expect(screen.getByLabelText("Your name")).toHaveFocus();
    expect(fetchMock).not.toHaveBeenCalled();
  });
});
