import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Header from "./components/Header";
import Hero from "./components/Hero";
import WhyHitched from "./components/WhyHitched";
import Features from "./components/Features";
import OurStory from "./components/OurStory";
import Contact from "./components/Contact";
import FAQs from "./components/FAQs";
import Footer from "./components/Footer";
import LoginModal from "./components/LoginModal";
import SignupModal from "./components/SignupModal";

function App() {
  const [isLoginModalOpen, setIsLoginModalOpen] = useState(false);
  const [isSignupModalOpen, setIsSignupModalOpen] = useState(false);

  const openLoginModal = () => {
    setIsSignupModalOpen(false);
    setIsLoginModalOpen(true);
  };

  const openSignupModal = () => {
    setIsLoginModalOpen(false);
    setIsSignupModalOpen(true);
  };

  const closeModals = () => {
    setIsLoginModalOpen(false);
    setIsSignupModalOpen(false);
  };

  return (
    <div className="min-h-screen bg-white">
      <Header onLoginClick={openLoginModal} onSignupClick={openSignupModal} />

      <main>
        <Hero onLoginClick={openLoginModal} onSignupClick={openSignupModal} />
        <WhyHitched />
        <Features />
        <OurStory />
        <Contact />
        <FAQs />
      </main>

      <Footer />

      <AnimatePresence>
        {isLoginModalOpen && (
          <LoginModal
            onClose={closeModals}
            onSwitchToSignup={openSignupModal}
          />
        )}
        {isSignupModalOpen && (
          <SignupModal onClose={closeModals} onSwitchToLogin={openLoginModal} />
        )}
      </AnimatePresence>
    </div>
  );
}

export default App;
