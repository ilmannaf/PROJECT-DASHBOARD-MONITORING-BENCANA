import { useState } from "react";
import TrackStatus from "./TrackStatus";
import "./landing/landing.css";
import ScrollProgress from "./landing/ScrollProgress";
import LandingNav from "./landing/LandingNav";
import HeroScene from "./landing/HeroScene";
import FeaturesSection from "./landing/FeaturesSection";
import StorySection from "./landing/StorySection";
import EmergencyCta from "./landing/EmergencyCta";
import ContactSection from "./landing/ContactSection";
import GalleryShowcase from "./landing/GalleryShowcase";
import LandingFooter from "./landing/LandingFooter";

export { LatestReportCard } from "./landing/LatestReportCard";

export default function LandingPage() {
  const [trackingModalOpen, setTrackingModalOpen] = useState(false);

  return (
    <div className="landing-page ln-root">
      <ScrollProgress />
      <LandingNav />
      <main>
        <HeroScene onOpenTracking={() => setTrackingModalOpen(true)} />
        <FeaturesSection />
        <StorySection />
        <EmergencyCta />
        <ContactSection />
        <GalleryShowcase />
      </main>
      <LandingFooter onOpenTracking={() => setTrackingModalOpen(true)} />
      {trackingModalOpen && (
        <TrackStatus isModal onClose={() => setTrackingModalOpen(false)} />
      )}
    </div>
  );
}
