import type { LucideIcon } from "lucide-react";
import { CreditCard, Globe, Smartphone } from "lucide-react";

/** Official logo files, matched to each payment method by file name. See the README in that folder. */
const files = import.meta.glob<string>("../assets/payments/*.{svg,png,webp}", { eager: true, import: "default" });
const logos = Object.fromEntries(Object.entries(files).map(([path, url]) => [path.split("/").pop()!.replace(/\.\w+$/, ""), url]));

export type Payment = { logo?: string;  slug: string; path: string; name: string; icon: LucideIcon; intro: string; topic: string; message: string };

const payment = (slug: string, name: string, icon: LucideIcon, intro: string): Payment => ({
  slug,
  logo: logos[slug],
  path: `/payments/${slug}`,
  name,
  icon,
  intro,
  topic: `${name} payments`,
  message: `Hello EasyTech, I'd like a quote to accept ${name} payments. Please contact me to discuss how it would connect to my website, app or system, how long it would take and the cost.`,
});

/** The payment methods listed on the home page. Each has its own "coming soon" page and ready-written quote request. */
export const payments: Payment[] = [
  payment("airtel-money", "Airtel Money", Smartphone, "Let customers pay your business from their Airtel Money wallet, and have each payment recorded in your system."),
  payment("tnm-mpamba", "TNM Mpamba", Smartphone, "Let customers pay your business from their TNM Mpamba wallet, and have each payment recorded in your system."),
  payment("visa", "Visa", CreditCard, "Let customers pay with a Visa card on your website or app, and have each payment recorded in your system."),
  payment("mastercard", "Mastercard", CreditCard, "Let customers pay with a Mastercard on your website or app, and have each payment recorded in your system."),
  payment("paypal", "PayPal", Globe, "Let customers pay you online with PayPal, and have each payment recorded in your system."),
  payment("stripe", "Stripe", Globe, "Let customers pay you online through Stripe, and have each payment recorded in your system."),
];
