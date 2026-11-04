import {pageAlternates} from "../../localization/locales";
import type { Metadata } from "next";
import ContactPage from "../../components/ContactPage";

export const metadata: Metadata = {
  title: "Contact & Registry",
  description:
    "Contact Proxy Society MTÜ, Estonian non-profit association registry code 80679069.",
  alternates: pageAlternates("/contact","en"),
};

export default function Contact() {
  return <ContactPage locale="en" />;
}
