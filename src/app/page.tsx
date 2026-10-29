import { HeroSlider } from "@/sections/hero-slider";
import { CompanyIntroduction } from "@/sections/company-introduction";
import { Solutions } from "@/sections/solutions";
import { TechnologyPartners } from "@/sections/technology-partners";
import { ServiceOfferings } from "@/sections/service-offerings";
import { ContactSection } from "@/sections/contact-section";

export default function HomePage() {
  return <>
    <HeroSlider />
    <CompanyIntroduction />
    <Solutions />
    <TechnologyPartners />
    <ServiceOfferings />
    <ContactSection />
  </>;
}
