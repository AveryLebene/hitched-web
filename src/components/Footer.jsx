import React from "react";
import { motion } from "framer-motion";
import { Heart, Mail, Phone, MapPin, MessageCircle } from "lucide-react";
import { CONTACT_EMAIL, CONTACT_PHONE, SOCIAL_LINKS, WHATSAPP_LINK } from "../config";

const InstagramIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-5 w-5">
    <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
    <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
  </svg>
);

const XIcon = () => (
  <svg viewBox="0 0 24 24" fill="currentColor" className="h-4 w-4">
    <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
  </svg>
);

const Footer = ({ onComingSoon }) => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1, delayChildren: 0.2 },
    },
  };

  const itemVariants = {
    hidden: { y: 30, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: { duration: 0.6, ease: "easeOut" },
    },
  };

  const footerLinks = {
    Explore: [
      { name: "The Vision", href: "#vision" },
      { name: "Restaurant Partners", href: "#restaurants" },
      { name: "Community", href: "#community" },
      { name: "Wellness", href: "#wellness" },
    ],
    Membership: [
      { name: "Gold Tier", href: "#features" },
      { name: "Silver Tier", href: "#features" },
      { name: "Platinum Tier", href: "#features" },
      { name: "Roadmap", href: "#features" },
    ],
    Support: [
      { name: "FAQs", href: "#faqs" },
      { name: "Contact Us", href: "#contact" },
      { name: "Community Guidelines", href: "coming-soon" },
    ],
    Legal: [
      { name: "Privacy Policy", href: "coming-soon" },
      { name: "Terms of Service", href: "coming-soon" },
      { name: "Cookie Policy", href: "coming-soon" },
    ],
  };

  const socialLinks = [
    { icon: InstagramIcon, href: SOCIAL_LINKS.instagram, label: "Instagram" },
    { icon: XIcon, href: SOCIAL_LINKS.twitter, label: "X (Twitter)" },
    { icon: MessageCircle, href: WHATSAPP_LINK, label: "WhatsApp" },
  ];

  const contactInfo = [
    { icon: Mail, text: CONTACT_EMAIL },
    { icon: Phone, text: CONTACT_PHONE },
    { icon: MapPin, text: "Accra, Ghana" },
  ];

  const handleLinkClick = (e, href) => {
    if (href === "coming-soon") {
      e.preventDefault();
      onComingSoon?.();
    }
  };

  return (
    <footer className="bg-olive-900 text-white">
      <div className="container-custom">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="md:py-16 py-8 px-4"
        >
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-8 mb-12">
            <motion.div variants={itemVariants} className="lg:col-span-2">
              <div className="flex items-center space-x-2 mb-6">
                <div className="relative">
                  <Heart className="h-8 w-8 text-sage-400 fill-current" />
                  <motion.div
                    animate={{ rotate: [0, 10, -10, 0] }}
                    transition={{
                      duration: 2,
                      repeat: Infinity,
                      repeatDelay: 3,
                    }}
                    className="absolute -top-1 -right-1 h-3 w-3 bg-warm-500 rounded-full"
                  />
                </div>
                <span className="text-2xl font-serif font-bold">Hitched</span>
              </div>

              <p className="text-gray-300 mb-6 leading-relaxed">
                Building a community where people find love, friendship, and
                themselves. We're just getting started — come build with us.
              </p>

              <div className="space-y-3">
                {contactInfo.map((contact) => (
                  <motion.div
                    key={contact.text}
                    whileHover={{ x: 5 }}
                    className="flex items-center space-x-3 text-gray-300"
                  >
                    <contact.icon className="h-4 w-4 text-sage-400" />
                    <span>{contact.text}</span>
                  </motion.div>
                ))}
              </div>
            </motion.div>

            {Object.entries(footerLinks).map(([category, links]) => (
              <motion.div key={category} variants={itemVariants}>
                <h3 className="text-lg font-semibold mb-4">{category}</h3>
                <ul className="space-y-3">
                  {links.map((link) => (
                    <li key={link.name}>
                      <motion.a
                        href={link.href === "coming-soon" ? "#" : link.href}
                        onClick={(e) => handleLinkClick(e, link.href)}
                        whileHover={{ x: 5 }}
                        className="text-gray-400 hover:text-sage-300 transition-colors duration-300 inline-flex items-center gap-1.5"
                      >
                        {link.name}
                        {link.href === "coming-soon" && (
                          <span className="text-[10px] bg-white/10 px-1.5 py-0.5 rounded text-gray-400">
                            soon
                          </span>
                        )}
                      </motion.a>
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>

          <motion.div
            variants={itemVariants}
            className="border-t border-white/10 pt-8"
          >
            <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
              <div className="text-gray-400 text-sm">
                &copy; {new Date().getFullYear()} Hitched. All rights reserved.
                Made with{" "}
                <motion.span
                  animate={{ scale: [1, 1.2, 1] }}
                  transition={{ duration: 1, repeat: Infinity }}
                  className="inline-block text-red-400"
                >
                  ♥
                </motion.span>{" "}
                for meaningful connections.
              </div>

              <div className="flex items-center space-x-4">
                {socialLinks.map((social) => (
                  <motion.a
                    key={social.label}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    whileHover={{ scale: 1.2, y: -2 }}
                    whileTap={{ scale: 0.9 }}
                    className="w-10 h-10 text-white bg-white/10 rounded-full flex items-center justify-center hover:bg-sage-600 transition-colors duration-300"
                    aria-label={social.label}
                  >
                    <social.icon className="h-5 w-5" />
                  </motion.a>
                ))}
              </div>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </footer>
  );
};

export default Footer;
