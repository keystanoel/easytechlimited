import {
  Code, Database, Smartphone, Brain, Cloud, Network, Shield, Monitor,
  Zap, CreditCard, Plug, RefreshCw, Cpu, BatteryCharging, Camera, Wrench, Sun, Signal,
  type LucideIcon,
} from "lucide-react";
import solarImg from "@/assets/services-solar-camera.webp";

export type Feature = { icon: LucideIcon; title: string; desc: string; benefits: string[] };

export type Service = {
  slug: string;
  path: string;
  title: string;
  short: string;
  intro: string;
  icon: LucideIcon;
  image?: string;
  badge?: string;
  items: { icon: LucideIcon; label: string }[];
  features: Feature[];
  cta: { title: string; text: string; button: string };
};

export const services: Service[] = [
  {
    slug: "software-data",
    path: "/services/software-data",
    title: "Software & Data",
    short: "Business software, websites and phone apps, reports and dashboards, and AI features.",
    intro:
      "We write software for the way your business already works: systems for staff, apps for customers, and reports that show you what's happening.",
    icon: Code,
    items: [
      { icon: Code, label: "Custom Software Development" },
      { icon: Smartphone, label: "Web & Mobile Applications" },
      { icon: Database, label: "Data Analytics & BI" },
      { icon: Brain, label: "AI & ML Integration" },
    ],
    features: [
      {
        icon: Code,
        title: "Custom Software Development",
        desc: "If off-the-shelf software doesn't fit, we build something that does. That can be a stock and sales system (ERP), a customer database (CRM), or a smaller tool for one job. We start from how your team works today and build around it.",
        benefits: ["Built around how your team works", "Short build cycles so you see progress often", "Front end, back end and database", "Fixes and updates after launch"],
      },
      {
        icon: Smartphone,
        title: "Web & Mobile Applications",
        desc: "Websites and apps that work on a cheap Android phone as well as on a laptop. We design the screens, build the system behind them, and publish the app on Android and iPhone.",
        benefits: ["Cross-platform development (React Native, Flutter)", "Progressive Web Apps (PWA)", "UI/UX design and prototyping", "App store submission and management"],
      },
      {
        icon: Database,
        title: "Data Analytics & Business Intelligence",
        desc: "Most businesses already have the numbers they need, spread across spreadsheets and systems. We pull them together into reports and dashboards, so you can see sales, stock or costs without asking anyone to put a report together.",
        benefits: ["Dashboard design and implementation", "ETL pipeline development", "Predictive analytics models", "Real-time reporting systems"],
      },
      {
        icon: Brain,
        title: "AI & Machine Learning Integration",
        desc: "We add AI where it saves real time: reading documents, answering common customer questions, spotting patterns in sales, or checking images. If a simpler fix does the job, we'll tell you.",
        benefits: ["Natural language processing (NLP)", "Computer vision solutions", "Recommendation engines", "Process automation with ML"],
      },
    ],
    cta: { title: "Got something you want built?", text: "Tell us what it should do. We'll come back with how we'd build it and what it costs.", button: "Get a quote" },
  },
  {
    slug: "infrastructure-security",
    path: "/services/infrastructure-security",
    title: "Infrastructure & Security",
    short: "Cloud servers, office networks, security checks, and email and tools for remote staff.",
    intro:
      "We set up the servers, networks and accounts your business runs on, and help keep them safe from break-ins and outages.",
    icon: Shield,
    items: [
      { icon: Cloud, label: "Cloud Setup, Migration & Management" },
      { icon: Network, label: "Network Design & Optimization" },
      { icon: Shield, label: "Cybersecurity Solutions" },
      { icon: Monitor, label: "Remote Workspace Tools" },
    ],
    features: [
      {
        icon: Cloud,
        title: "Cloud Setup, Migration & Management",
        desc: "We move systems from a server in your office to the cloud, or tidy up a cloud setup that costs more than it should. We work with AWS, Azure and Google Cloud, and plan the move so your staff can keep working.",
        benefits: ["Multi-cloud strategy planning", "Lift-and-shift and re-architecture migrations", "Cost optimization and resource monitoring", "Ongoing cloud management"],
      },
      {
        icon: Network,
        title: "Network Design & Optimization",
        desc: "Slow Wi-Fi and dropped connections cost hours. We plan and install office networks (wired, wireless, and links between branches) and fix the ones that keep giving trouble.",
        benefits: ["Network architecture and topology design", "SD-WAN implementation", "Performance monitoring and optimization", "VPN and secure remote access"],
      },
      {
        icon: Shield,
        title: "Cybersecurity Solutions",
        desc: "We look for the weak points in your systems before someone else does, then fix them. If something has already gone wrong, we help you contain it and get back to work.",
        benefits: ["Penetration testing and vulnerability assessments", "Firewall and intrusion detection systems", "Security awareness training", "Compliance and regulatory support (ISO 27001, GDPR)"],
      },
      {
        icon: Monitor,
        title: "Remote Workspace Tools",
        desc: "Staff who work from home or travel still need email, files and meetings that just work. We set up Microsoft 365 or Google Workspace, video calls and secure access to office systems.",
        benefits: ["Microsoft 365 and Google Workspace deployment", "Virtual Desktop Infrastructure (VDI)", "Video conferencing and unified communications", "Endpoint security for remote devices"],
      },
    ],
    cta: { title: "Not sure how safe your setup is?", text: "We can look over your current systems and tell you plainly what needs fixing first.", button: "Ask for a check" },
  },
  {
    slug: "api-integration",
    path: "/services/api-integration",
    title: "API Integration",
    short: "Mobile money and card payments, links to other services, and APIs for your own systems.",
    intro:
      "This is the work we do most. We connect your website, app or system to payment providers and other services, so data moves between them without anyone copying it by hand.",
    icon: Zap,
    badge: "Our main work",
    items: [
      { icon: CreditCard, label: "Payment Gateway Integrations" },
      { icon: Plug, label: "Third-Party API Connections" },
      { icon: Code, label: "Custom API Development" },
      { icon: RefreshCw, label: "System Interoperability" },
    ],
    features: [
      {
        icon: CreditCard,
        title: "Payment Gateway Integrations",
        desc: "We connect your platform to Airtel Money, TNM Mpamba, Visa, Mastercard, PayPal, Stripe and local bank APIs, so customers can pay the way they prefer. We also build the records that let your accounts team match every payment.",
        benefits: ["Mobile money integration (Airtel, TNM)", "International payment gateways (Stripe, PayPal)", "PCI DSS compliance implementation", "Transaction monitoring and reconciliation dashboards"],
      },
      {
        icon: Plug,
        title: "Third-Party API Connections",
        desc: "Send SMS and chat messages from your system, pull in delivery tracking, or link to government systems. We take care of the logins, limits and error handling that make these links break when done in a hurry.",
        benefits: ["Social media and messaging API integration", "Logistics and shipping provider connections", "Government and regulatory system integrations", "OAuth 2.0 and secure authentication flows"],
      },
      {
        icon: Code,
        title: "Custom API Development",
        desc: "When partners or your own apps need to talk to your system, we build the API for it, write the documentation, and keep it secure and monitored.",
        benefits: ["RESTful and GraphQL API design", "OpenAPI/Swagger documentation", "API versioning and lifecycle management", "Rate limiting, caching, and load balancing"],
      },
      {
        icon: RefreshCw,
        title: "System Interoperability",
        desc: "Older systems often hold the data your newer ones need. We build the link between them, so records stay in step and nobody has to type the same thing twice.",
        benefits: ["Legacy system modernization bridges", "Message queue implementation (RabbitMQ, Kafka)", "Data transformation and ETL pipelines", "Real-time synchronization across platforms"],
      },
    ],
    cta: { title: "Need two systems connected?", text: "Tell us what you're using and what should talk to what. We'll tell you how we'd do it.", button: "Discuss your project" },
  },
  {
    slug: "systems-hardware",
    path: "/services/systems-hardware",
    title: "Systems & Hardware",
    short: "Sensors and automation, inverters and UPS, CCTV and door access, and computer repairs.",
    intro:
      "We supply and install the equipment on site: backup power for blackouts, cameras and door locks, sensors, and the computers and printers your staff use every day.",
    icon: Cpu,
    items: [
      { icon: Cpu, label: "IoT Smart Systems & Automation" },
      { icon: BatteryCharging, label: "Inverter & UPS Installation" },
      { icon: Camera, label: "CCTV & Access Control" },
      { icon: Wrench, label: "IT Hardware & Servicing" },
    ],
    features: [
      {
        icon: Cpu,
        title: "IoT Smart Systems & Automation",
        desc: "Sensors that watch temperature, humidity or machine status, and send you an alert when something is off. We install them in offices, stores and factories, with a screen that shows the readings.",
        benefits: ["Smart building management systems", "Environmental monitoring (temperature, humidity, air quality)", "Industrial sensor networks and SCADA integration", "Automated alerts and real-time dashboards"],
      },
      {
        icon: BatteryCharging,
        title: "Inverter & UPS Installation",
        desc: "Power cuts shouldn't stop your business. We work out what needs to stay on, recommend the right inverter, UPS or solar setup, install it, and come back to service the batteries.",
        benefits: ["Power audit and load assessment", "Commercial and industrial UPS systems", "Solar inverter installation and integration", "Preventive maintenance and battery replacement programs"],
      },
      {
        icon: Camera,
        title: "CCTV & Access Control",
        desc: "Cameras you can watch from your phone, and doors that open with a card or fingerprint. We plan where everything goes, install it, and link it to any alarm you already have.",
        benefits: ["HD and 4K IP camera systems", "Biometric and card-based access control", "Remote monitoring via mobile and web apps", "Integration with alarm and fire safety systems"],
      },
      {
        icon: Wrench,
        title: "IT Hardware & Servicing",
        desc: "We supply, set up and repair computers, servers, printers and network equipment, and can look after them on a regular schedule so problems get caught early.",
        benefits: ["Hardware procurement and vendor management", "Server setup and rack installation", "Preventive maintenance schedules", "On-site and remote technical support"],
      },
    ],
    cta: { title: "Planning equipment for a site?", text: "Tell us about the building and what you need. We'll recommend what to buy and give you a price.", button: "Talk to us" },
  },
  {
    slug: "solar-cameras",
    path: "/services/solar-cameras",
    title: "Solar-Powered Cameras",
    short: "6K solar-powered security cameras with SIM connectivity and remote viewing on your phone.",
    intro:
      "A security camera that runs on its own solar panel and connects through a SIM card, so it works where there's no power or Wi-Fi. You watch it live on your phone.",
    icon: Sun,
    image: solarImg,
    badge: "New",
    items: [
      { icon: Camera, label: "6K Ultra HD Resolution" },
      { icon: Sun, label: "100% Solar Powered, No Electricity" },
      { icon: Signal, label: "SIM Card Connectivity" },
      { icon: Smartphone, label: "Remote Viewing via Mobile App" },
    ],
    features: [],
    cta: { title: "Ready to secure your property?", text: "Call or message us to order. We'll install it, set up the app on your phone and show you how it works.", button: "Order a camera" },
  },
];

export const serviceBySlug = (slug: string) => services.find((s) => s.slug === slug);
