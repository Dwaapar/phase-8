import React from "react";
import CinematicHero from "../components/homepage/CinematicHero";
import WisdomLayer from "../components/homepage/WisdomLayer";
import ServicesSection from "../components/homepage/ServicesSection";
import SevenEngines from "../components/homepage/SevenEngines";
import WorkShowcase from "../components/homepage/WorkShowcase";
import ClientsSection from "../components/homepage/ClientsSection";
import LivePreviewTabs from "../components/homepage/LivePreviewTabs";
import HowItWorks from "../components/homepage/HowItWorks";
import Testimonials from "../components/homepage/Testimonials";
import InsightsSection from "../components/homepage/InsightsSection";
import ContactSection from "../components/homepage/ContactSection";
import TrustSection from "../components/homepage/TrustSection";
import FinalCTA from "../components/homepage/FinalCTA";

export default function HomePage() {
  return (
    <>
      <CinematicHero />
      <WisdomLayer />
      <ServicesSection />
      <SevenEngines />
      <WorkShowcase />
      <ClientsSection />
      <LivePreviewTabs />
      <HowItWorks />
      <Testimonials />
      <InsightsSection />
      <ContactSection />
      <TrustSection />
      <FinalCTA />
    </>
  );
}