import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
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
        "Hitched is open to everyone who is looking for a serious and long-term relationship/partnership. We are not a dating app for casual dating or hookups.",
    },
    {
      question: "How does Hitched's compatibility algorithm work?",
      answer:
        "Our algorithm analyzes 32 different compatibility dimensions based on decades of relationship research. We consider personality traits, values, communication styles, life goals, and relationship preferences to create scientifically-backed matches that have a higher chance of long-term success.",
    },
    {
      question: "What makes Hitched different from other dating apps?",
      answer:
        "Unlike other dating platforms that focus on quick swipes and superficial connections, Hitched prioritizes quality over quantity. We limit daily matches, require detailed profiles, and use advanced compatibility science to connect people who are genuinely compatible for serious relationships.",
    },
    {
      question: "Does Hitched offer free membership?",
      answer:
        "No, Hitched doesnt offer free membership. This is to ensure that the platform is used by serious people who are looking for long-term relationships.",
    },
    {
      question: "How much does Hitched cost?",
      answer:
        "Hitched offer levels of premium memberships. Free members can create profiles and receive limited daily matches. The cost of the various tiers will be made available soon.",
    },
    {
      question: "Is Hitched safe and secure?",
      answer:
        "Absolutely. We use bank-level encryption to protect your data, require identity verification for all profiles, and have a dedicated safety team monitoring the platform 24/7. We also provide safety tips and resources to help you date safely.",
    },
    {
      question: "What if I don't find matches in my area?",
      answer:
        "Our algorithm considers compatibility over proximity. While we prioritize local matches, we also connect you with compatible people in nearby cities. Plus, our premium members get access to virtual dating events and can expand their search radius.",
    },
    {
      question: "Can I delete my account anytime?",
      answer:
        "Yes, you can delete your account at any time through your profile settings. We'll permanently remove your data within 30 days, though some information may be retained for legal or safety purposes as outlined in our privacy policy.",
    },
    {
      question: "Do you offer dating coaching services?",
      answer:
        "Yes! Our premium members have access to certified dating coaches who can help with profile optimization, conversation starters, date planning, and relationship advice. We also offer group workshops and exclusive events.",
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
              className="bg-secondary-900 from-primary-500 to-secondary-500 rounded-3xl p-8 text-white"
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
