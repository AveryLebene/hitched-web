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

function App() {
  const [isSignupModalOpen, setIsSignupModalOpen] = useState(false);

  const openSignupModal = () => setIsSignupModalOpen(true);
  const closeModals = () => setIsSignupModalOpen(false);

  return (
    <div className="min-h-screen bg-sand">
      <Header onSignupClick={openSignupModal} />

      <main>
        <Hero onSignupClick={openSignupModal} />
        <WhyHitched onSignupClick={openSignupModal} />
        <RestaurantPartners onSignupClick={openSignupModal} />
        <Community onSignupClick={openSignupModal} />
        <Wellness onSignupClick={openSignupModal} />
        <Features onSignupClick={openSignupModal} />
        <Contact />
        <FAQs onSignupClick={openSignupModal} />
      </main>

      <Footer />

      <AnimatePresence>
        {isSignupModalOpen && (
          <SignupModal onClose={closeModals} />
        )}
      </AnimatePresence>
    </div>
  );
}

export default App;
