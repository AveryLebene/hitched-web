import React from "react";
import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import {
  Crown,
  Calendar,
  Gift,
  Smartphone,
  Sparkles,
  ArrowRight,
  CheckCircle,
} from "lucide-react";

const Features = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { y: 50, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        duration: 0.6,
        ease: "easeOut",
      },
    },
  };

  const premiumFeatures = [
    {
      icon: Crown,
      title: "Gold Tier Matching",
      description:
        [
          "Unlimited daily matches with advanced compatibility insights and detailed personality analysis.",
          "Access to exclusive dating advice and tips.",
        ],
      price: "Available soon",
      popular: false,
    },
    {
      icon: Calendar,
      title: "Silver Tier Matching",
      description: [
        "Access to everything in the gold tier.",
        "Access to curated dating events, workshops, and mixers in your area.",
        "Access to exclusive dating advice and tips.",
      ],
      price: "Available soon",
      popular: false,
    },
    {
      icon: Gift,
      title: "Platinum Tier Matching",
      description:
        [
          "Access to everything in the gold tier.",
          "Access to curated dating events, workshops, and mixers in your area.",
          "Access to exclusive dating advice and tips.",
        ],
      price: "Available soon",
      popular: false,
    },
  ];

  const comingSoonFeatures = [
    "Advanced AI Conversation Starters",
    "Video Dating Integration",
    "Couples Therapy Resources",
    "Relationship Milestone Tracking",
    "Social Media Integration",
  ];

  return (
    <section id="features" ref={ref} className="section-padding bg-white">
      <div className="container-custom">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          className="text-center mb-16"
        >
          <motion.div variants={itemVariants} className="mb-6">
            <span className="inline-block px-4 py-2 bg-secondary-100 text-secondary-600 rounded-full text-sm font-medium mb-4">
              Premium Features
            </span>
            <h2 className="text-4xl md:text-5xl font-serif font-bold text-gray-900 mb-6">
              Elevate Your Dating Experience
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
              Unlock exclusive features designed to help you find deeper
              connections and build lasting relationships.
            </p>
          </motion.div>
        </motion.div>

        {/* Premium Features Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-20"
        >
          {premiumFeatures.map((feature, index) => (
            <motion.div
              key={index}
              variants={itemVariants}
              whileHover={{
                scale: 1.05,
                y: -10,
                transition: { duration: 0.3 },
              }}
              className={`card p-8 relative group cursor-pointer ${
                feature.popular ? "ring-2 ring-primary-500" : ""
              }`}
            >
              {feature.popular && (
                <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                  <span className="bg-gradient-to-r from-primary-500 to-secondary-500 text-white px-4 py-2 rounded-full text-sm font-medium">
                    Most Popular
                  </span>
                </div>
              )}

              <div className="text-center mb-6">
                <motion.div
                  whileHover={{ rotate: 360, scale: 1.1 }}
                  transition={{ duration: 0.6 }}
                  className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-gradient-to-r from-primary-500 to-secondary-500 mb-4 mx-auto"
                >
                  <feature.icon className="h-8 w-8 text-white" />
                </motion.div>

                <h3 className="text-xl font-semibold text-gray-900 mb-2 group-hover:text-primary-600 transition-colors duration-300">
                  {feature.title}
                </h3>
              </div>

      
              <ul className="text-gray-600 leading-relaxed  mb-6">
                {feature.description.map((item, index) => (
                  <li key={index} className="list-disc list-outside">
                    {item}
                  </li>
                ))}
              </ul>

              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className={`w-full py-3 px-6 rounded-full font-medium transition-all duration-300 ${
                  feature.popular
                    ? "bg-gradient-to-r from-primary-500 to-secondary-500 text-white hover:shadow-lg"
                    : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                }`}
              >
                Coming Soon
              </motion.button>
            </motion.div>
          ))}
        </motion.div>

        {/* Coming Soon Section */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          className="bg-gradient-to-r from-primary-50 to-secondary-50 rounded-3xl p-8 md:p-12"
        >
          <motion.div
            variants={itemVariants}
            className="flex flex-col lg:flex-row items-center gap-8"
          >
            <div className="flex-1 text-center lg:text-left">
              <div className="flex items-center justify-center lg:justify-start mb-4">
                <Smartphone className="h-8 w-8 text-primary-500 mr-3" />
                <h3 className="text-2xl font-bold text-gray-900">
                  Hitched Mobile App
                </h3>
                <motion.div
                  animate={{ scale: [1, 1.2, 1] }}
                  transition={{ duration: 2, repeat: Infinity }}
                  className="ml-3"
                >
                  <Sparkles className="h-6 w-6 text-accent-500" />
                </motion.div>
              </div>

              <p className="text-gray-600 mb-6 text-lg">
                The future of dating is coming to your pocket. Our mobile app
                will bring all premium features to your fingertips with enhanced
                user experience.
              </p>

              <div className="space-y-3 mb-6">
                {comingSoonFeatures.map((feature, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, x: -20 }}
                    animate={isInView ? { opacity: 1, x: 0 } : {}}
                    transition={{ delay: index * 0.1 }}
                    className="flex items-center"
                  >
                    <CheckCircle className="h-5 w-5 text-green-500 mr-3 flex-shrink-0" />
                    <span className="text-gray-700">{feature}</span>
                  </motion.div>
                ))}
              </div>

              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="btn-secondary flex items-center space-x-2 group"
              >
                <span>Get Early Access</span>
                <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform duration-300" />
              </motion.button>
            </div>

            <div className="flex-1 flex justify-center">
              <motion.div
                whileHover={{ scale: 1.05, rotate: 5 }}
                className="relative"
              >
                <div className="w-64 h-96 bg-gradient-to-b from-gray-900 to-gray-800 rounded-3xl shadow-2xl flex items-center justify-center">
                  <div className="text-center text-white">
                    <Smartphone className="h-16 w-16 mx-auto mb-4 opacity-50" />
                    <p className="text-sm opacity-75">Coming Soon</p>
                  </div>
                </div>
                <motion.div
                  animate={{
                    scale: [1, 1.1, 1],
                    opacity: [0.5, 1, 0.5],
                  }}
                  transition={{ duration: 2, repeat: Infinity }}
                  className="absolute -top-4 -right-4 w-8 h-8 bg-accent-500 rounded-full flex items-center justify-center"
                >
                  <Sparkles className="h-4 w-4 text-white" />
                </motion.div>
              </motion.div>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default Features;
