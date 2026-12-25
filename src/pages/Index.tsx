import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import ProofStrip from "@/components/ProofStrip";
import InterviewSection from "@/components/InterviewSection";
import StrengthsSection from "@/components/StrengthsSection";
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
      <ProofStrip />
      <InterviewSection />
      <StrengthsSection />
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
