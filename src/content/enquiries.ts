import { payments } from "@/content/payments";
import { services } from "@/content/services";

/** The message already written in the contact form for each topic. Visitors can edit it before sending. */
const serviceMessages: Record<string, string> = {
  "software-data":
    "Hello EasyTech, I'm interested in your Software & Data services. I'd like a system, website or app built for my business. Please contact me to discuss what I need, how long it would take and the cost.",
  "infrastructure-security":
    "Hello EasyTech, I'm interested in your Infrastructure & Security services. I'd like help with our network, cloud setup or system security. Please contact me to arrange a check and a quotation.",
  "api-integration":
    "Hello EasyTech, I'm interested in your API Integration service. I'd like to connect my system to mobile money, card payments or another service. Please contact me to discuss what is needed and the cost.",
  "systems-hardware":
    "Hello EasyTech, I'm interested in your Systems & Hardware services. I'd like a quotation for equipment, installation or repairs at my site. Please contact me to discuss the details.",
  "solar-cameras":
    "Hello EasyTech, I'd like to order a solar-powered camera. Please contact me to confirm the price, availability and when you can install it.",
};

export const generalTopic = "General enquiry";

export type Topic = { title: string; message: string; slug?: string };

const serviceTopics: Topic[] = services.map((s) => ({ slug: s.slug, title: s.title, message: serviceMessages[s.slug] ?? "" }));
const paymentTopics: Topic[] = payments.map((p) => ({ slug: p.slug, title: p.topic, message: p.message }));

/** The choices in the contact form, in the groups they are listed under. */
export const topicGroups: { label?: string; topics: Topic[] }[] = [
  { topics: [{ title: generalTopic, message: "" }] },
  {
    label: "Services",
    topics: [
      ...serviceTopics,
      { title: "IT consulting", message: "Hello EasyTech, I'd like advice on an IT project. Please contact me to arrange a time to talk." },
    ],
  },
  { label: "Payments", topics: paymentTopics },
];

const topics = topicGroups.flatMap((g) => g.topics);

export const topicBySlug = (slug: string | null) => (slug ? topics.find((t) => t.slug === slug) : undefined);

export const messageFor = (title: string) => topics.find((t) => t.title === title)?.message ?? "";

/** True when the visitor hasn't written anything of their own, so the message can be swapped safely. */
export const isPrewritten = (text: string) => !text.trim() || topics.some((t) => t.message === text);

/** The page shown after a message is sent. The same address is set as the Redirect URL at web3forms.com. */
export const thankYouPath = "/contact/thankyou";

/** Link to the contact form with a service or payment method already chosen. */
export const contactPath = (slug?: string) => (slug ? `/contact?service=${slug}` : "/contact");
