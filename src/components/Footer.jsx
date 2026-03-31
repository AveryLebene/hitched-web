import React from "react";
import { motion } from "framer-motion";
import {
  Heart,
  Mail,
  Phone,
  MapPin,
  Facebook,
  Twitter,
  Instagram,
  Linkedin,
} from "lucide-react";

const Footer = () => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { y: 30, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        duration: 0.6,
        ease: "easeOut",
      },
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
      { name: "Community Guidelines", href: "#" },
      { name: "Report a Problem", href: "#" },
    ],
    Legal: [
      { name: "Privacy Policy", href: "#" },
      { name: "Terms of Service", href: "#" },
      { name: "Cookie Policy", href: "#" },
    ],
  };

  const socialLinks = [
    { icon: Facebook, href: "#", label: "Facebook" },
    { icon: Twitter, href: "#", label: "Twitter" },
    { icon: Instagram, href: "#", label: "Instagram" },
    { icon: Linkedin, href: "#", label: "LinkedIn" },
  ];

  const contactInfo = [
    { icon: Mail, text: "hitched.upp@gmail.com" },
    { icon: Phone, text: "+233 24 421 2121" },
    { icon: MapPin, text: "Accra, Ghana" },
  ];

  return (
    <footer className="bg-gray-50">
      <div className="container-custom">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="md:py-16 py-6 px-4"
        >
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-8 mb-12">
            <motion.div variants={itemVariants} className="lg:col-span-2">
              <div className="flex items-center space-x-2 mb-6">
                <div className="relative">
                  <Heart className="h-8 w-8 text-sage-500 fill-current" />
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
                <span className="text-2xl font-serif font-bold text-gray-900">
                  Hitched
                </span>
              </div>

              <p className="text-gray-600 mb-6 leading-relaxed">
                Building a community where people find love, friendship, and
                themselves. We're just getting started — come build with us.
              </p>

              <div className="space-y-3">
                {contactInfo.map((contact, index) => (
                  <motion.div
                    key={index}
                    whileHover={{ x: 5 }}
                    className="flex items-center space-x-3 text-gray-600"
                  >
                    <contact.icon className="h-4 w-4 text-sage-500" />
                    <span>{contact.text}</span>
                  </motion.div>
                ))}
              </div>
            </motion.div>

            {Object.entries(footerLinks).map(([category, links]) => (
              <motion.div key={category} variants={itemVariants}>
                <h3 className="text-lg font-semibold mb-4 text-gray-900">
                  {category}
                </h3>
                <ul className="space-y-3">
                  {links.map((link, index) => (
                    <li key={index}>
                      <motion.a
                        href={link.href}
                        whileHover={{ x: 5 }}
                        className="text-gray-600 hover:text-sage-700 transition-colors duration-300"
                      >
                        {link.name}
                      </motion.a>
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>

          <motion.div
            variants={itemVariants}
            className="border-t border-gray-200 pt-8"
          >
            <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
              <div className="text-gray-400 text-sm">
                &copy; {new Date().getFullYear()} Hitched. All rights reserved.
                Made with{" "}
                <motion.span
                  animate={{ scale: [1, 1.2, 1] }}
                  transition={{ duration: 1, repeat: Infinity }}
                  className="inline-block text-red-500"
                >
                  ♥
                </motion.span>{" "}
                for meaningful connections.
              </div>

              <div className="flex items-center space-x-4">
                {socialLinks.map((social, index) => (
                  <motion.a
                    key={index}
                    href={social.href}
                    whileHover={{ scale: 1.2, y: -2 }}
                    whileTap={{ scale: 0.9 }}
                    className="w-10 h-10 text-white bg-olive-700 rounded-full flex items-center justify-center hover:bg-sage-600 transition-colors duration-300"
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
