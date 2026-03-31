import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { ChevronDown, ChevronUp } from "lucide-react";

const FAQs = ({ onSignupClick }) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const [openIndex, setOpenIndex] = useState(null);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.1,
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

  const faqs = [
    {
      question: "What exactly is Hitched?",
      answer:
        "Hitched is a community-first connection platform we're currently building. It goes beyond traditional dating — we're creating a space where people find romantic partners, friendships, and personal growth through restaurant partnerships, community activities, and therapist-supported wellness programs.",
    },
    {
      question: "When does Hitched launch?",
      answer:
        "We're in the early building phase right now, gathering our founding community. By joining the waitlist, you'll be among the first to access Hitched when we launch — and your feedback will directly shape what we build.",
    },
    {
      question: "How do restaurant partnerships work?",
      answer:
        "We partner with restaurants that have diverse menus (3+ items). When regulars who consistently order the same dishes opt in, we connect them with each other. It's the most organic way to meet someone — over food you already love. Participation is always optional and respectful.",
    },
    {
      question: "Is Hitched only for dating?",
      answer:
        "Not at all. While romantic connections are a core part of Hitched, we're equally focused on friendships and community. Our interest-based circles, group events, and community activities are designed for anyone who wants to feel less alone — whether you're looking for a partner or a friend.",
    },
    {
      question: "Tell me more about the therapist involvement.",
      answer:
        "We're bringing licensed therapists into the Hitched experience through moderated chat rooms and optional weekly group sessions. The goal isn't to fix you — it's to help you understand yourself better, break unhealthy patterns, and show up as your authentic self. All therapy spaces are confidential.",
    },
    {
      question: "How much will Hitched cost?",
      answer:
        "We'll have tiered memberships — Gold, Silver, and Platinum — each with increasing levels of access to matching, community features, and wellness resources. Pricing will be announced closer to launch. Founding community members may receive special perks.",
    },
    {
      question: "Is my data safe?",
      answer:
        "Absolutely. Privacy is foundational to everything we're building. We use strong encryption, we'll require profile verification, and therapy spaces are fully confidential. We'll share our full privacy policy before launch.",
    },
    {
      question: "I own a restaurant. How do I partner with Hitched?",
      answer:
        "We'd love to hear from you! Reach out through our contact form or email us at hitched.upp@gmail.com. We're looking for restaurants with at least 3 menu items who are excited about helping their regulars make real connections.",
    },
    {
      question: "I'm a therapist. Can I get involved?",
      answer:
        "Yes — we're building a network of licensed therapists who share our vision of accessible, community-integrated mental wellness. Reach out to us and let's talk about how you can be part of Hitched.",
    },
    {
      question: "What if I just want to join the community, not date?",
      answer:
        "You're welcome here. Hitched is being built for anyone who wants meaningful connection — romantic or otherwise. Our community circles, events, and wellness resources are available to all members regardless of whether they're actively looking for a partner.",
    },
  ];

  const toggleFAQ = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section id="faqs" ref={ref} className="section-padding bg-sage-50">
      <div className="container-custom">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          className="text-center mb-16"
        >
          <motion.div variants={itemVariants} className="mb-6">
            <span className="inline-block px-4 py-2 bg-olive-100 text-olive-700 rounded-full text-sm font-medium mb-4">
              FAQ
            </span>
            <h2 className="text-4xl md:text-5xl font-serif font-bold text-gray-900 mb-6">
              Questions We Get Asked
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
              Everything you need to know about what we're building, how to
              get involved, and what makes Hitched different.
            </p>
          </motion.div>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          className="max-w-4xl mx-auto"
        >
          <div className="space-y-4">
            {faqs.map((faq, index) => (
              <motion.div
                key={index}
                variants={itemVariants}
                className="bg-white rounded-2xl shadow-lg overflow-hidden"
              >
                <motion.button
                  whileHover={{ backgroundColor: "#f8fafc" }}
                  onClick={() => toggleFAQ(index)}
                  className="w-full px-8 py-6 text-left flex items-center justify-between transition-colors duration-300"
                >
                  <h3 className="text-lg font-semibold text-gray-900 pr-4">
                    {faq.question}
                  </h3>
                  <motion.div
                    animate={{ rotate: openIndex === index ? 180 : 0 }}
                    transition={{ duration: 0.3 }}
                    className="flex-shrink-0"
                  >
                    {openIndex === index ? (
                      <ChevronUp className="h-6 w-6 text-sage-500" />
                    ) : (
                      <ChevronDown className="h-6 w-6 text-gray-400" />
                    )}
                  </motion.div>
                </motion.button>

                <AnimatePresence>
                  {openIndex === index && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3, ease: "easeInOut" }}
                      className="overflow-hidden"
                    >
                      <div className="px-8 pb-6">
                        <p className="text-gray-600 leading-relaxed">
                          {faq.answer}
                        </p>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            ))}
          </div>

          <motion.div variants={itemVariants} className="text-center mt-16">
            <motion.div
              whileHover={{ scale: 1.02 }}
              className="bg-olive-800 rounded-3xl p-8 text-white"
            >
              <h3 className="text-2xl font-bold mb-4">Still Have Questions?</h3>
              <p className="text-lg mb-6 opacity-90">
                We're an open book. Reach out and let's talk — about Hitched,
                about partnerships, or about anything on your mind.
              </p>
              <motion.a
                href="#contact"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="inline-block bg-white text-olive-800 font-semibold px-8 py-3 rounded-md hover:bg-gray-100 transition-colors duration-300"
              >
                Get in Touch
              </motion.a>
            </motion.div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default FAQs;
