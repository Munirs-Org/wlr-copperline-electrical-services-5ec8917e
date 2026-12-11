import type { Metadata } from "next";
import ContactHero from "../components/contact-hero";
import ContactForm from "../components/contact-form";
import ContactServiceAreaBand from "../components/contact-service-area-band";

export const metadata: Metadata = {
  title: "Contact Copperline Electrical Services: Copperline",
  description:
    "Discover contact copperline electrical services with Copperline Electrical Services. Offering verified quality and support in Raleigh. Call us now.",
};

export default function ContactPage() {
  return (
    <>
      <ContactHero />
      <ContactForm />
      <ContactServiceAreaBand />
    </>
  );
}
