import { useState, useEffect } from "react";
import Navigation from "@/components/Navigation";
import ParallaxProvider from "@/components/ParallaxProvider";
import WelcomeScreen from "@/components/sections/WelcomeScreen";
import HomeSection from "@/components/sections/HomeSection";
import PersonalInfoSection from "@/components/sections/PersonalInfoSection";
import ArchiveSection from "@/components/sections/ArchiveSection";
import CompaniesSection from "@/components/sections/CompaniesSection";
import CertificatesSection from "@/components/sections/CertificatesSection";
import JournalSection from "@/components/sections/JournalSection";
import Footer from "@/components/Footer";

const Index = () => {
  const [showWelcome, setShowWelcome] = useState(true);
  const [contentVisible, setContentVisible] = useState(false);

  const handleWelcomeComplete = () => {
    setShowWelcome(false);
    // Small delay before showing content for smooth transition
    setTimeout(() => setContentVisible(true), 100);
  };

  // Prevent scrolling during welcome screen
  useEffect(() => {
    if (showWelcome) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [showWelcome]);

  return (
    <>
      {showWelcome && <WelcomeScreen onComplete={handleWelcomeComplete} />}
      
      <main 
        className={`font-sans transition-opacity duration-700 ${
          contentVisible ? 'opacity-100' : 'opacity-0'
        }`}
      >
        <ParallaxProvider>
          <Navigation />
          <HomeSection />
          <PersonalInfoSection />
          <ArchiveSection />
          <CompaniesSection />
          <CertificatesSection />
          <JournalSection />
          <Footer />
        </ParallaxProvider>
      </main>
    </>
  );
};

export default Index;
