import React, { useState } from "react";
import { AnimatePresence } from "framer-motion";
import Header from "./components/Header";
import Hero from "./components/Hero";
import WhyHitched from "./components/WhyHitched";
import RestaurantPartners from "./components/OurStory";
import Community from "./components/Community";
import Wellness from "./components/Wellness";
import Features from "./components/Features";
import Contact from "./components/Contact";
import FAQs from "./components/FAQs";
import Footer from "./components/Footer";
import SignupModal from "./components/SignupModal";
import ComingSoon from "./components/ComingSoon";
import BottomNav from "./components/BottomNav";

function App() {
  const [isSignupModalOpen, setIsSignupModalOpen] = useState(false);
  const [isComingSoonOpen, setIsComingSoonOpen] = useState(false);
  const [selectedTier, setSelectedTier] = useState(null);

  const openSignupModal = (tier = null) => {
    setSelectedTier(tier);
    setIsSignupModalOpen(true);
  };

  const closeModals = () => {
    setIsSignupModalOpen(false);
    setSelectedTier(null);
  };

  return (
    <div className="min-h-screen bg-sand">
      <Header onSignupClick={() => openSignupModal()} />

      <main className="pb-[max(env(safe-area-inset-bottom)+4.5rem)] lg:pb-0">
        <Hero onSignupClick={() => openSignupModal()} />
        <WhyHitched onSignupClick={() => openSignupModal()} />
        <RestaurantPartners onSignupClick={() => openSignupModal()} />
        <Community onSignupClick={() => openSignupModal()} />
        <Wellness onSignupClick={() => openSignupModal()} />
        <Features onTierSelect={openSignupModal} />
        <Contact />
        <FAQs />
        <Footer onComingSoon={() => setIsComingSoonOpen(true)} />
      </main>

      <BottomNav onJoinClick={() => openSignupModal()} />

      <AnimatePresence>
        {isSignupModalOpen && (
          <SignupModal onClose={closeModals} tier={selectedTier} />
        )}
      </AnimatePresence>

      <ComingSoon
        isOpen={isComingSoonOpen}
        onClose={() => setIsComingSoonOpen(false)}
      />
    </div>
  );
}

export default App;
