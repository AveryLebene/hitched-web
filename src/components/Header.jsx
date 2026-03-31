import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Heart, Menu, X } from "lucide-react";

const Header = ({ onSignupClick }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navItems = [
    { name: "Vision", href: "#vision" },
    { name: "Restaurants", href: "#restaurants" },
    { name: "Community", href: "#community" },
    { name: "Wellness", href: "#wellness" },
    { name: "Membership", href: "#features" },
    { name: "FAQs", href: "#faqs" },
  ];

  return (
    <motion.header
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? "bg-white/95 backdrop-blur-md shadow-lg"
          : "bg-transparent"
      }`}
    >
      <nav className="container-custom px-4">
        <div className="flex items-center justify-between h-16 lg:h-20">
          <motion.a
            href="#"
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            whileHover={{ scale: 1.05 }}
            className="flex items-center space-x-2"
          >
            <div className="relative">
              <Heart className="h-7 w-7 text-sage fill-current" />
              <motion.div
                animate={{ rotate: [0, 10, -10, 0] }}
                transition={{ duration: 2, repeat: Infinity, repeatDelay: 3 }}
                className="absolute -top-1 -right-1 h-3 w-3 bg-olive-400 rounded-full"
              />
            </div>
            <span className="text-2xl lg:text-3xl font-serif font-bold text-sage">
              Hitched
            </span>
          </motion.a>

          <div className="hidden lg:flex items-center space-x-6">
            {navItems.map((item) => (
              <motion.a
                key={item.name}
                href={item.href}
                whileHover={{ y: -2 }}
                className="text-gray-600 hover:text-sage-700 font-medium text-sm transition-colors duration-300"
              >
                {item.name}
              </motion.a>
            ))}
          </div>

          <div className="hidden lg:flex items-center">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={onSignupClick}
              className="btn-gradient text-sm px-5 py-2.5 rounded-lg text-white"
            >
              Join Waitlist
            </motion.button>
          </div>

          {/* Mobile: just a subtle menu toggle for when bottom nav isn't enough */}
          <motion.button
            whileTap={{ scale: 0.95 }}
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="lg:hidden p-2 rounded-lg hover:bg-gray-100 transition-colors duration-300"
          >
            {isMobileMenuOpen ? (
              <X className="h-5 w-5 text-gray-700" />
            ) : (
              <Menu className="h-5 w-5 text-gray-700" />
            )}
          </motion.button>
        </div>

        {/* Mobile expandable menu */}
        <motion.div
          initial={false}
          animate={{
            height: isMobileMenuOpen ? "auto" : 0,
            opacity: isMobileMenuOpen ? 1 : 0,
          }}
          transition={{ duration: 0.3 }}
          className="lg:hidden overflow-hidden bg-white/95 backdrop-blur-md rounded-b-2xl"
        >
          <div className="px-4 py-4 space-y-3">
            {navItems.map((item) => (
              <motion.a
                key={item.name}
                href={item.href}
                onClick={() => setIsMobileMenuOpen(false)}
                whileHover={{ x: 8 }}
                className="block text-gray-700 hover:text-sage-700 font-medium text-sm transition-colors duration-300 py-1"
              >
                {item.name}
              </motion.a>
            ))}
            <div className="pt-3 border-t border-gray-100">
              <motion.button
                whileTap={{ scale: 0.95 }}
                onClick={() => {
                  onSignupClick();
                  setIsMobileMenuOpen(false);
                }}
                className="w-full btn-gradient rounded-lg text-white text-sm py-2.5"
              >
                Join the Waitlist
              </motion.button>
            </div>
          </div>
        </motion.div>
      </nav>
    </motion.header>
  );
};

export default Header;
