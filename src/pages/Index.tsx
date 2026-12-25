import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import ImpactMetricsSection from "@/components/ImpactMetricsSection";
import AboutSection from "@/components/AboutSection";
import LeadershipPhilosophySection from "@/components/LeadershipPhilosophySection";
import TechStackSection from "@/components/TechStackSection";
import ExperienceSection from "@/components/ExperienceSection";
import GitHubProjectsSection from "@/components/GitHubProjectsSection";
import PlatformHighlightSection from "@/components/PlatformHighlightSection";
import BlogSection from "@/components/BlogSection";
import SpeakingSection from "@/components/SpeakingSection";
import CertificationsSection from "@/components/CertificationsSection";
import BookRecommendationsSection from "@/components/BookRecommendationsSection";
import ContactSection from "@/components/ContactSection";
import Footer from "@/components/Footer";

export default function Index() {
  return (
    <div className="min-h-screen">
      <Navbar />
      <HeroSection />
      <ImpactMetricsSection />
      <AboutSection />
      <LeadershipPhilosophySection />
      <TechStackSection />
      <ExperienceSection />
      <GitHubProjectsSection />
      <PlatformHighlightSection />
      <BlogSection />
      <SpeakingSection />
      <CertificationsSection />
      <BookRecommendationsSection />
      
      <ContactSection />
      <Footer />
    </div>
  );
}
