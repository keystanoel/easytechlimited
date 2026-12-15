import {
  Code, Database, Smartphone, Brain, Cloud, Network, Shield, Monitor,
  Zap, CreditCard, Plug, RefreshCw, Cpu, BatteryCharging, Camera, Wrench, Sun, Signal,
  type LucideIcon,
} from "lucide-react";
import softwareImg from "@/assets/services-software.webp";
import cloudImg from "@/assets/services-cloud.webp";
import apiImg from "@/assets/services-api.webp";
import hardwareImg from "@/assets/services-hardware.webp";
import solarImg from "@/assets/services-solar-camera.webp";

export type Feature = { icon: LucideIcon; title: string; desc: string; benefits: string[] };

export type Service = {
  slug: string;
  path: string;
  title: string;
  short: string;
  intro: string;
  icon: LucideIcon;
  image: string;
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
    short: "Custom software, web and mobile apps, data analytics, and AI/ML integration.",
    intro:
      "From custom applications to intelligent data solutions, we build the digital tools that power modern businesses and drive measurable results.",
    icon: Code,
    image: softwareImg,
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
        desc: "We build tailor-made software solutions designed to address your unique business challenges. From enterprise resource planning (ERP) systems to customer relationship management (CRM) platforms, our team delivers robust, scalable applications that grow with your organization.",
        benefits: ["Bespoke solutions aligned to your workflows", "Agile development methodology", "Full-stack expertise across modern technologies", "Ongoing maintenance and support"],
      },
      {
        icon: Smartphone,
        title: "Web & Mobile Applications",
        desc: "Reach your customers wherever they are with responsive web applications and native mobile apps for iOS and Android. We design intuitive user experiences backed by powerful backend systems to ensure seamless performance across all devices.",
        benefits: ["Cross-platform development (React Native, Flutter)", "Progressive Web Apps (PWA)", "UI/UX design and prototyping", "App store submission and management"],
      },
      {
        icon: Database,
        title: "Data Analytics & Business Intelligence",
        desc: "Turn raw data into actionable insights with our data analytics and BI solutions. We help businesses collect, process, and visualize data to make informed strategic decisions, optimize operations, and identify growth opportunities.",
        benefits: ["Dashboard design and implementation", "ETL pipeline development", "Predictive analytics models", "Real-time reporting systems"],
      },
      {
        icon: Brain,
        title: "AI & Machine Learning Integration",
        desc: "Leverage the power of artificial intelligence and machine learning to automate processes, enhance customer experiences, and uncover hidden patterns in your data. Our AI solutions are practical, deployable, and designed for real business impact.",
        benefits: ["Natural language processing (NLP)", "Computer vision solutions", "Recommendation engines", "Process automation with ML"],
      },
    ],
    cta: { title: "Ready to build your solution?", text: "Let's discuss your software and data needs. Our team is ready to turn your vision into reality.", button: "Get a quote" },
  },
  {
    slug: "infrastructure-security",
    path: "/services/infrastructure-security",
    title: "Infrastructure & Security",
    short: "Cloud setup and migration, network design, cybersecurity, and remote workspace tools.",
    intro:
      "Reliable infrastructure and robust security form the backbone of every successful digital operation. We build and protect yours.",
    icon: Shield,
    image: cloudImg,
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
        desc: "We help businesses move to the cloud with confidence. Whether you're migrating from on-premises infrastructure or optimizing your existing cloud environment, our certified engineers ensure zero-downtime transitions and cost-efficient architectures across AWS, Azure, and Google Cloud.",
        benefits: ["Multi-cloud strategy planning", "Lift-and-shift and re-architecture migrations", "Cost optimization and resource monitoring", "24/7 cloud infrastructure management"],
      },
      {
        icon: Network,
        title: "Network Design & Optimization",
        desc: "Build reliable, high-performance networks that connect your teams and systems. We design, implement, and optimize LAN, WAN, and wireless networks to ensure maximum uptime, throughput, and security for your organization.",
        benefits: ["Network architecture and topology design", "SD-WAN implementation", "Performance monitoring and optimization", "VPN and secure remote access"],
      },
      {
        icon: Shield,
        title: "Cybersecurity Solutions",
        desc: "Protect your business from evolving threats with our comprehensive cybersecurity services. From vulnerability assessments to incident response, we provide multi-layered security strategies that safeguard your data, applications, and reputation.",
        benefits: ["Penetration testing and vulnerability assessments", "Firewall and intrusion detection systems", "Security awareness training", "Compliance and regulatory support (ISO 27001, GDPR)"],
      },
      {
        icon: Monitor,
        title: "Remote Workspace Tools",
        desc: "Empower your workforce with secure, productive remote work environments. We deploy and manage collaboration platforms, virtual desktops, and unified communications tools that keep your teams connected and efficient from anywhere.",
        benefits: ["Microsoft 365 and Google Workspace deployment", "Virtual Desktop Infrastructure (VDI)", "Video conferencing and unified communications", "Endpoint security for remote devices"],
      },
    ],
    cta: { title: "Secure your infrastructure today", text: "Let us assess your current setup and build a stronger, safer digital foundation.", button: "Get started" },
  },
  {
    slug: "api-integration",
    path: "/services/api-integration",
    title: "API Integration",
    short: "Payment gateways, third-party APIs, custom API development, and system interoperability.",
    intro:
      "Seamlessly connect your systems, platforms, and payment gateways. API integration is at the heart of what we do, making your technology ecosystem work as one.",
    icon: Zap,
    image: apiImg,
    badge: "Core expertise",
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
        desc: "We connect your platforms with leading payment providers including Airtel Money, TNM Mpamba, Visa, Mastercard, PayPal, Stripe, and local banking APIs. Our integrations ensure secure, PCI-compliant transactions with real-time processing and comprehensive reconciliation systems.",
        benefits: ["Mobile money integration (Airtel, TNM)", "International payment gateways (Stripe, PayPal)", "PCI DSS compliance implementation", "Transaction monitoring and reconciliation dashboards"],
      },
      {
        icon: Plug,
        title: "Third-Party API Connections",
        desc: "Extend your platform's capabilities by connecting with third-party services, from social media platforms and messaging services to logistics providers and government databases. We handle authentication, rate limiting, error handling, and data mapping for reliable integrations.",
        benefits: ["Social media and messaging API integration", "Logistics and shipping provider connections", "Government and regulatory system integrations", "OAuth 2.0 and secure authentication flows"],
      },
      {
        icon: Code,
        title: "Custom API Development",
        desc: "We design and build RESTful and GraphQL APIs that serve as the communication backbone for your digital ecosystem. Our APIs are documented, versioned, secured, and built to handle enterprise-scale traffic with comprehensive monitoring.",
        benefits: ["RESTful and GraphQL API design", "OpenAPI/Swagger documentation", "API versioning and lifecycle management", "Rate limiting, caching, and load balancing"],
      },
      {
        icon: RefreshCw,
        title: "System Interoperability",
        desc: "Break down data silos by connecting legacy systems with modern applications. We create middleware solutions, message queues, and data transformation pipelines that enable seamless communication between disparate systems, no matter how old or new they are.",
        benefits: ["Legacy system modernization bridges", "Message queue implementation (RabbitMQ, Kafka)", "Data transformation and ETL pipelines", "Real-time synchronization across platforms"],
      },
    ],
    cta: { title: "Need an integration?", text: "Tell us what systems you need connected and we'll architect the right integration solution.", button: "Discuss your project" },
  },
  {
    slug: "systems-hardware",
    path: "/services/systems-hardware",
    title: "Systems & Hardware",
    short: "IoT automation, inverter and UPS installation, CCTV and access control, and IT hardware servicing.",
    intro:
      "From IoT automation to security systems and IT equipment, we provide the physical technology layer that keeps your business operational and secure.",
    icon: Cpu,
    image: hardwareImg,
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
        desc: "Transform your facilities with intelligent IoT solutions that monitor, control, and optimize your environment in real time. From smart building automation to industrial IoT deployments, we design end-to-end systems that reduce costs, improve efficiency, and provide actionable insights.",
        benefits: ["Smart building management systems", "Environmental monitoring (temperature, humidity, air quality)", "Industrial sensor networks and SCADA integration", "Automated alerts and real-time dashboards"],
      },
      {
        icon: BatteryCharging,
        title: "Inverter & UPS Installation",
        desc: "Protect your critical systems from power disruptions with professional inverter and UPS solutions. We assess your power requirements, recommend optimal equipment, and handle complete installation, configuration, and ongoing maintenance to ensure uninterrupted operations.",
        benefits: ["Power audit and load assessment", "Commercial and industrial UPS systems", "Solar inverter installation and integration", "Preventive maintenance and battery replacement programs"],
      },
      {
        icon: Camera,
        title: "CCTV & Access Control",
        desc: "Secure your premises with state-of-the-art surveillance and access control systems. We design, install, and maintain comprehensive security solutions with remote viewing capabilities, motion detection, and integration with existing security infrastructure.",
        benefits: ["HD and 4K IP camera systems", "Biometric and card-based access control", "Remote monitoring via mobile and web apps", "Integration with alarm and fire safety systems"],
      },
      {
        icon: Wrench,
        title: "IT Hardware & Servicing",
        desc: "Keep your IT infrastructure running at peak performance with our hardware procurement and servicing solutions. We supply, install, configure, and maintain computers, servers, printers, networking equipment, and other IT hardware for businesses of all sizes.",
        benefits: ["Hardware procurement and vendor management", "Server setup and rack installation", "Preventive maintenance schedules", "On-site and remote technical support"],
      },
    ],
    cta: { title: "Power and protect your premises", text: "Tell us about your site and we'll recommend the right systems and hardware.", button: "Talk to us" },
  },
  {
    slug: "solar-cameras",
    path: "/services/solar-cameras",
    title: "Solar-Powered Cameras",
    short: "6K solar-powered security cameras with SIM connectivity and remote viewing on your phone.",
    intro:
      "Secure your home or business with reliable, high-definition surveillance, with no electricity required. Powered by solar and connected via SIM, monitor your property anytime, anywhere from your smartphone.",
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
    cta: { title: "Ready to secure your property?", text: "Get in touch to order your EasyTech Solar-Powered 6K Security Camera today.", button: "Order a camera" },
  },
];

export const serviceBySlug = (slug: string) => services.find((s) => s.slug === slug);
