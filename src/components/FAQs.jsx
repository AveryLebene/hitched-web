import React, { useRef, useState } from "react";
import { motion, AnimatePresence, useInView } from "framer-motion";
import { ChevronDown, ChevronUp } from "lucide-react";

const FAQs = () => {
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
      question: "Who can use Hitched?",
      answer:
        "Hitched is being built for people who want intentional connection—whether that’s dating, friendship, or community. It’s not designed for swipe culture or hookups.",
    },
    {
      question: "How does Hitched's compatibility algorithm work?",
      answer:
        "We’re building a compatibility-first system that considers personality, values, communication style, life goals, and preferences. The goal is fewer, better introductions—not endless swiping.",
    },
    {
      question: "What makes Hitched different from other dating apps?",
      answer:
        "Hitched is being built as a community platform: compatibility-based introductions, interest circles for friends, real-life partner moments (like restaurants), and optional therapist-led spaces. The focus is belonging—then love.",
    },
    {
      question: "Is Hitched live yet?",
      answer:
        "Not yet. We’re actively building and shaping the experience. Join the waitlist to get early access and help us design a stronger dating pool and community.",
    },
    {
      question: "How much does Hitched cost?",
      answer:
        "We plan to offer membership tiers, and pricing will be shared closer to launch. The goal is to keep the pool intentional and the community high quality.",
    },
    {
      question: "Is Hitched safe and secure?",
      answer:
        "Safety is a core design requirement. We’re building with consent, privacy, and healthy community standards in mind—and we’ll share specifics (verification, reporting, moderation) as the product ships.",
    },
    {
      question: "What are restaurant partnerships and the order pool?",
      answer:
        "Partner restaurants can offer an opt-in “order pool”: if people come in and order the same thing, they can choose to leave their details to be paired. Each pool will feature 4+ menu items—not just one—so it stays varied and inclusive.",
    },
    {
      question: "Can I delete my account anytime?",
      answer:
        "Yes. When the app launches, you’ll be able to delete your account and request deletion of your data. We’ll publish clear retention rules as part of the privacy policy.",
    },
    {
      question: "How will therapist involvement work?",
      answer:
        "We’re planning optional therapist-led chat rooms and optional weekly group sessions. The intention is growth and support—helping you become your best self and build healthier relationships.",
    },

  ];

  const toggleFAQ = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section id="faqs" ref={ref} className="section-padding bg-primary-50">
      <div className="container-custom">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          className="text-center mb-16"
        >
          <motion.div variants={itemVariants} className="mb-6">
            <span className="inline-block px-4 py-2 bg-secondary-100 text-secondary-600 rounded-full text-sm font-medium mb-4">
              FAQ
            </span>
            <h2 className="text-4xl md:text-5xl font-serif font-bold text-gray-900 mb-6">
              Frequently Asked Questions
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
              Everything you need to know about Hitched, our matching algorithm,
              and how to find your perfect match.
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
                key={faq.question}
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
                      <ChevronUp className="h-6 w-6 text-primary-500" />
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

          {/* Bottom CTA */}
          <motion.div variants={itemVariants} className="text-center mt-16">
            <motion.div
              whileHover={{ scale: 1.02 }}
              className="bg-primary-900 rounded-3xl p-8 text-white"
            >
              <h3 className="text-2xl font-bold mb-4">Still Have Questions?</h3>
              <p className="text-lg mb-6 opacity-90">
                Our support team is here to help you find the answers you need.
              </p>
              <motion.a
                href="#contact"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="inline-block bg-white text-primary-600 font-semibold px-8 py-3 rounded-full hover:bg-gray-100 transition-colors duration-300"
              >
                Contact Support
              </motion.a>
            </motion.div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default FAQs;
