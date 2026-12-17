import { renderToString } from "react-dom/server";
import { MemoryRouter } from "react-router-dom";
import { act, fireEvent, render, screen, within } from "@testing-library/react";
import App from "@/App";
import { routes } from "@/routes";
import ContactForm from "@/components/ContactForm";
import { company } from "@/content/company";
import { messageFor } from "@/content/enquiries";
import { payments } from "@/content/payments";
import { services } from "@/content/services";
import { buildMailto } from "@/lib/mailto";

// The real box comes from hcaptcha.com, so tests use a stand-in button that passes the check.
vi.mock("@hcaptcha/react-hcaptcha", async () => {
  const { forwardRef, useImperativeHandle } = await import("react");
  return {
    default: forwardRef<unknown, { onVerify: (t: string) => void; onError: (c: string) => void }>((props, ref) => {
      useImperativeHandle(ref, () => ({ resetCaptcha: () => {} }));
      return (
        <>
          <button type="button" onClick={() => props.onVerify("human-token")}>I am human</button>
          <button type="button" onClick={() => props.onError("script-error")}>Break the check</button>
        </>
      );
    }),
  };
});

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

  it.each(routes.map((r) => r.path))("%s keeps its own title when opened with a trailing slash", (path) => {
    render(<MemoryRouter initialEntries={[path === "/" ? path : `${path}/`]}><App /></MemoryRouter>);
    expect(document.title).toBe(routes.find((r) => r.path === path)!.meta.title);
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

describe("thank-you page", () => {
  beforeEach(() => void vi.useFakeTimers());
  afterEach(() => void vi.useRealTimers());
  const open = () => render(<MemoryRouter initialEntries={["/contact/thankyou"]}><App /></MemoryRouter>);
  const wait = async (seconds: number) => {
    for (let i = 0; i < seconds; i++) await act(() => vi.advanceTimersByTimeAsync(1000));
  };

  it("counts down and goes to the home page after 5 seconds", async () => {
    open();
    await wait(4);
    expect(screen.getByText(/in 1 second\./)).toBeInTheDocument();
    await wait(1);
    expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent("IT work for Malawian businesses");
  });

  it("stops the countdown when the visitor goes somewhere else", async () => {
    open();
    await wait(2);
    fireEvent.click(screen.getByText("See our services"));
    await wait(6);
    expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent("We are experts in");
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
  beforeEach(() => {
    vi.spyOn(console, "error").mockImplementation(() => {});
  });
  const reply = (body: object, ok = true) => vi.fn().mockResolvedValue({ ok, json: async () => body });
  const fill = (human = true) => {
    render(<MemoryRouter initialEntries={["/contact"]}><App /></MemoryRouter>);
    fireEvent.change(screen.getByLabelText("Your name"), { target: { value: "Chikondi" } });
    fireEvent.change(screen.getByLabelText("Email"), { target: { value: "c@example.com" } });
    fireEvent.change(screen.getByLabelText("Message"), { target: { value: "Hello" } });
    if (human) fireEvent.click(screen.getByText("I am human"));
  };
  const pick = (topic: string) => fireEvent.change(screen.getByLabelText("What do you need?"), { target: { value: topic } });
  const send = () => fireEvent.click(screen.getByRole("button", { name: /send message/i }));
  afterEach(() => {
    vi.unstubAllGlobals();
    vi.useRealTimers();
  });

  it("sends to the company inbox, then opens the thank-you page and clears the form", async () => {
    const fetchMock = reply({ success: true });
    vi.stubGlobal("fetch", fetchMock);
    fill();
    pick("API Integration");
    send();
    expect(await screen.findByText("Message sent")).toBeInTheDocument();
    const [url, init] = fetchMock.mock.calls[0];
    expect(url).toBe("https://api.web3forms.com/submit");
    expect(JSON.parse(init.body)).toMatchObject({ name: "Chikondi", topic: "API Integration", message: "Hello", replyto: "c@example.com", from_name: "Chikondi (EasyTech website)", subject: "API Integration: enquiry from Chikondi", access_key: company.web3formsKey, "h-captcha-response": "human-token" });
    expect(await screen.findByRole("heading", { level: 1, name: "Thank you, Chikondi" })).toBeInTheDocument();
    fireEvent.click(screen.getAllByRole("link", { name: "Contact" })[0]);
    expect(screen.getByLabelText("Message")).toHaveValue("");
  });

  it("counts a redirect to the thank-you page as sent", async () => {
    vi.stubGlobal("fetch", vi.fn().mockResolvedValue({
      ok: true, redirected: true, url: "https://easytechlimited.com/contact/thankyou/", json: async () => JSON.parse("<html>"),
    }));
    fill();
    send();
    expect(await screen.findByText("Message sent")).toBeInTheDocument();
  });

  it.each([
    ["the service refuses it", reply({ success: false, message: "Invalid access key" }, false), /didn't accept/],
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

  it("asks for the human check before sending", () => {
    const fetchMock = reply({ success: true });
    vi.stubGlobal("fetch", fetchMock);
    fill(false);
    send();
    expect(screen.getByText(/not a robot/)).toBeInTheDocument();
    expect(fetchMock).not.toHaveBeenCalled();
  });

  it("still tries to send when the human check can't load", async () => {
    vi.stubGlobal("fetch", reply({ success: true }));
    fill(false);
    fireEvent.click(screen.getByText("Break the check"));
    send();
    expect(await screen.findByText("Message sent")).toBeInTheDocument();
  });

  it("needs a new human check after a refusal", async () => {
    const fetchMock = reply({ success: false, message: "No" }, false);
    vi.stubGlobal("fetch", fetchMock);
    fill();
    send();
    fireEvent.click(await screen.findByText("Close"));
    send();
    expect(screen.getByText(/not a robot/)).toBeInTheDocument();
    expect(fetchMock).toHaveBeenCalledTimes(1);
  });

  it("shows the service's own reason for a refusal", async () => {
    vi.stubGlobal("fetch", vi.fn().mockResolvedValue({ ok: false, status: 400, json: async () => ({ success: false, message: "Domain not allowed" }) }));
    fill();
    send();
    expect(await screen.findByText("Reason given: Domain not allowed (code 400)")).toBeInTheDocument();
  });

  it("says it is unsure when an accepted message gets an unreadable answer", async () => {
    vi.stubGlobal("fetch", vi.fn().mockResolvedValue({ ok: true, status: 200, url: "", json: async () => JSON.parse("<html>") }));
    fill();
    send();
    expect(await screen.findByText("Message not confirmed")).toBeInTheDocument();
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
    expect(screen.getByLabelText("What do you need?")).toHaveValue("Solar-Powered Cameras");
    expect(screen.getByLabelText("Message")).toHaveValue(messageFor("Solar-Powered Cameras"));
  });

  it.each(payments.map((p) => [p.name, p] as const))("goes from %s on the home page to its own page, then to a written quote request", (_, p) => {
    render(<MemoryRouter initialEntries={["/"]}><App /></MemoryRouter>);
    fireEvent.click(screen.getByRole("link", { name: p.name }));
    expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent(p.name);
    expect(screen.getByText("Coming soon on our portal")).toBeInTheDocument();
    fireEvent.click(within(screen.getByRole("main")).getByRole("link", { name: "Get a quote" }));
    expect(screen.getByLabelText("What do you need?")).toHaveValue(p.topic);
    expect(screen.getByLabelText("Message")).toHaveValue(p.message);
  });

  it("changes the prewritten message with the topic, but never replaces the visitor's own words", () => {
    render(<ContactForm />, { wrapper: MemoryRouter });
    const box = screen.getByLabelText("Message");
    for (const s of services) {
      pick(s.title);
      expect(messageFor(s.title)).not.toBe("");
      expect(box).toHaveValue(messageFor(s.title));
    }
    fireEvent.change(box, { target: { value: "My own words" } });
    pick("API Integration");
    expect(box).toHaveValue("My own words");
  });

  it("points out missing details without sending", () => {
    const fetchMock = reply({ success: true });
    vi.stubGlobal("fetch", fetchMock);
    render(<ContactForm />, { wrapper: MemoryRouter });
    send();
    expect(screen.getByText("Please enter your name.")).toBeInTheDocument();
    expect(screen.getByLabelText("Your name")).toHaveFocus();
    expect(fetchMock).not.toHaveBeenCalled();
  });
});
