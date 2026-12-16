import { renderToString } from "react-dom/server";
import { MemoryRouter } from "react-router-dom";
import { act, fireEvent, render, screen } from "@testing-library/react";
import App from "@/App";
import { routes } from "@/routes";
import ContactForm from "@/components/ContactForm";
import { company } from "@/content/company";
import { messageFor } from "@/content/enquiries";
import { services } from "@/content/services";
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
        expect(known.has(href.split("?")[0]), `${r.path} links to ${href}`).toBe(true);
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
    expect(url.startsWith("mailto:info@easytechlimited.com?subject=Website%20enquiry%3A%20API%20Integration")).toBe(true);
    expect(decodeURIComponent(url)).toContain("Name: Chikondi");
    expect(decodeURIComponent(url)).not.toContain("Phone:");
  });
});

describe("sending from the page", () => {
  const key = company.web3formsKey;
  beforeEach(() => {
    company.web3formsKey = "";
    vi.spyOn(console, "error").mockImplementation(() => {});
  });
  const reply = (body: object, ok = true) => vi.fn().mockResolvedValue({ ok, json: async () => body });
  const fill = () => {
    render(<ContactForm />, { wrapper: MemoryRouter });
    fireEvent.change(screen.getByLabelText("Your name"), { target: { value: "Chikondi" } });
    fireEvent.change(screen.getByLabelText("Email"), { target: { value: "c@example.com" } });
    fireEvent.change(screen.getByLabelText("Message"), { target: { value: "Hello" } });
  };
  const send = () => fireEvent.click(screen.getByRole("button", { name: /send message/i }));
  afterEach(() => {
    vi.unstubAllGlobals();
    vi.useRealTimers();
    company.web3formsKey = key;
  });

  it("sends to the company inbox, then says the message was sent and clears the form", async () => {
    const fetchMock = reply({ success: "true" });
    vi.stubGlobal("fetch", fetchMock);
    fill();
    fireEvent.click(screen.getByLabelText("API Integration"));
    send();
    expect(await screen.findByText("Message sent")).toBeInTheDocument();
    const [url, init] = fetchMock.mock.calls[0];
    expect(url).toBe("https://formsubmit.co/ajax/info@easytechlimited.com");
    expect(JSON.parse(init.body)).toMatchObject({ name: "Chikondi", topic: "API Integration", message: "Hello", _replyto: "c@example.com" });
    expect(screen.getByLabelText("Message")).toHaveValue("");
  });

  it("uses Web3Forms once a key is set", async () => {
    company.web3formsKey = "test-key";
    const fetchMock = reply({ success: true, body: { message: "Email sent successfully!" } });
    vi.stubGlobal("fetch", fetchMock);
    fill();
    send();
    expect(await screen.findByText("Message sent")).toBeInTheDocument();
    const [url, init] = fetchMock.mock.calls[0];
    expect(url).toBe("https://api.web3forms.com/submit");
    expect(JSON.parse(init.body)).toMatchObject({ access_key: "test-key", replyto: "c@example.com", message: "Hello" });
  });

  it.each([
    ["the form is not activated", reply({ success: "false", message: "This form needs Activation." }), /still being set up/],
    ["the service is down", vi.fn().mockResolvedValue({ ok: false, status: 522, json: async () => JSON.parse("<") }), /having a problem/],
    ["the connection drops", vi.fn().mockRejectedValue(new TypeError("Failed to fetch")), /couldn't reach/],
  ])("pops up the reason and keeps the text when %s", async (_, fetchMock, reason) => {
    vi.stubGlobal("fetch", fetchMock);
    fill();
    send();
    expect(await screen.findByText("Message not sent")).toBeInTheDocument();
    expect(screen.getByText(reason)).toBeInTheDocument();
    expect(screen.queryByText("Message sent")).toBeNull();
    expect(screen.getByLabelText("Message")).toHaveValue("Hello");
  });

  it("says it is unsure when the service never answers", async () => {
    vi.useFakeTimers();
    vi.stubGlobal("fetch", (_: string, { signal }: RequestInit) =>
      new Promise((_, no) => signal!.addEventListener("abort", () => no(new DOMException("Aborted", "AbortError")))));
    fill();
    send();
    await act(() => vi.advanceTimersByTimeAsync(9000));
    expect(screen.getByText(/Still sending/)).toBeInTheDocument();
    await act(() => vi.advanceTimersByTimeAsync(70000));
    expect(screen.getByText("Message not confirmed")).toBeInTheDocument();
  });

  it("opens with the service chosen and a message written when coming from a service page", () => {
    render(<MemoryRouter initialEntries={["/contact?service=solar-cameras"]}><ContactForm /></MemoryRouter>);
    expect(screen.getByLabelText("Solar-Powered Cameras")).toBeChecked();
    expect(screen.getByLabelText("Message")).toHaveValue(messageFor("Solar-Powered Cameras"));
  });

  it("changes the prewritten message with the topic, but never replaces the visitor's own words", () => {
    render(<ContactForm />, { wrapper: MemoryRouter });
    const box = screen.getByLabelText("Message");
    for (const s of services) {
      fireEvent.click(screen.getByLabelText(s.title));
      expect(messageFor(s.title)).not.toBe("");
      expect(box).toHaveValue(messageFor(s.title));
    }
    fireEvent.change(box, { target: { value: "My own words" } });
    fireEvent.click(screen.getByLabelText("API Integration"));
    expect(box).toHaveValue("My own words");
  });

  it("points out missing details without sending", () => {
    const fetchMock = reply({ success: "true" });
    vi.stubGlobal("fetch", fetchMock);
    render(<ContactForm />, { wrapper: MemoryRouter });
    send();
    expect(screen.getByText("Please enter your name.")).toBeInTheDocument();
    expect(screen.getByLabelText("Your name")).toHaveFocus();
    expect(fetchMock).not.toHaveBeenCalled();
  });
});
