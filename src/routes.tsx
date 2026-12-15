import type { ReactElement } from "react";
import Home from "@/pages/Home";
import About from "@/pages/About";
import Services from "@/pages/Services";
import ServiceDetail from "@/pages/ServiceDetail";
import SolarCameras from "@/pages/SolarCameras";
import Contact from "@/pages/Contact";
import { services } from "@/content/services";

export type PageMeta = { title: string; description: string };
export type AppRoute = { path: string; element: ReactElement; meta: PageMeta };

const suffix = " | Easy Technologies Limited";

export const routes: AppRoute[] = [
  {
    path: "/",
    element: <Home />,
    meta: {
      title: "Easy Technologies Limited | Software, Payments & IT in Lilongwe, Malawi",
      description:
        "EasyTech is an IT company in Lilongwe, Malawi: custom software, mobile money and card payment integrations, cloud, network security, CCTV, inverters and solar-powered cameras.",
    },
  },
  {
    path: "/about",
    element: <About />,
    meta: {
      title: "About Us" + suffix,
      description:
        "Easy Technologies Limited is an IT company in Lilongwe, Malawi, doing software, payment integrations, networks, CCTV, backup power and solar cameras.",
    },
  },
  {
    path: "/services",
    element: <Services />,
    meta: {
      title: "Our Services" + suffix,
      description:
        "Software and data, infrastructure and security, API integration, systems and hardware, and solar-powered security cameras from EasyTech in Malawi.",
    },
  },
  ...services
    .filter((s) => s.slug !== "solar-cameras")
    .map((s) => ({
      path: s.path,
      element: <ServiceDetail slug={s.slug} />,
      meta: { title: s.title + suffix, description: s.intro },
    })),
  {
    path: "/services/solar-cameras",
    element: <SolarCameras />,
    meta: {
      title: "Solar-Powered 6K Security Cameras" + suffix,
      description:
        "EasyTech V380 solar-powered 6K security camera with SIM connectivity and phone viewing. MWK 450,000 including installation, setup and training.",
    },
  },
  {
    path: "/contact",
    element: <Contact />,
    meta: {
      title: "Contact Us" + suffix,
      description: "Call, email or message Easy Technologies Limited in Lilongwe, Malawi about your next technology project.",
    },
  },
];

export const notFoundMeta: PageMeta = {
  title: "Page not found" + suffix,
  description: "The page you were looking for could not be found.",
};
