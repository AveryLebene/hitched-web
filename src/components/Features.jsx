import React from "react";
import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import {
  Crown,
  Gem,
  Sparkles,
  Smartphone,
  ArrowRight,
  CheckCircle,
} from "lucide-react";

const Features = ({ onTierSelect }) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.2, delayChildren: 0.1 },
    },
  };

  const itemVariants = {
    hidden: { y: 50, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: { duration: 0.6, ease: "easeOut" },
    },
  };

  const tiers = [
    {
      icon: Crown,
      title: "Gold",
      description: [
        "Daily curated matches",
        "Access to exclusive dating advice & tips",
        "Restaurant order pairing pool",
        "Community event invites",
      ],
      price: "Pricing announced at launch",
    },
    {
      icon: Gem,
      title: "Silver",
      description: [
        "Everything in Gold",
        "Curated dating events, workshops & mixers",
        "Interest-based community circles",
        "Priority matching in your area",
      ],
      price: "Pricing announced at launch",
    },
    {
      icon: Sparkles,
      title: "Platinum",
      description: [
        "Everything in Silver",
        "Therapist-led chat rooms & group sessions",
        "1-on-1 growth check-ins",
        "Personal growth toolkit",
        "Founding member perks",
      ],
      price: "Pricing announced at launch",
      featured: true,
    },
  ];

  const roadmap = [
    "AI-assisted conversation starters",
    "Video dating integration",
    "Therapist-matched growth plans",
    "Relationship milestone tracking",
    "Mobile app (iOS & Android)",
  ];

  return (
    <section id="features" ref={ref} className="section-padding bg-sand">
      <div className="container-custom">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          className="text-center mb-16"
        >
          <motion.div variants={itemVariants} className="mb-6">
            <span className="inline-block px-4 py-2 bg-olive-100 text-olive-700 rounded-full text-sm font-medium mb-4">
              Membership
            </span>
            <h2 className="text-4xl md:text-5xl font-serif font-bold text-gray-900 mb-6">
              Built for People Who
              <br />
              <span className="text-gradient">Take Connection Seriously</span>
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
              Every tier is designed to give you more than matches — community,
              growth, and the tools to build something real. Pricing will be
              announced when we launch.
            </p>
          </motion.div>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-20"
        >
          {tiers.map((tier) => (
            <motion.div
              key={tier.title}
              variants={itemVariants}
              whileHover={{ y: -8, transition: { duration: 0.3 } }}
              className={`card p-8 relative group cursor-pointer ${
                tier.featured
                  ? "ring-2 ring-olive-500 shadow-xl"
                  : ""
              }`}
            >
              {tier.featured && (
                <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                  <span className="bg-gradient-to-r from-olive-700 to-sage-600 text-white px-4 py-2 rounded-full text-sm font-medium shadow-md">
                    Most Complete
                  </span>
                </div>
              )}

              <div className="text-center mb-6">
                <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-olive-800 mb-4 mx-auto shadow-md">
                  <tier.icon className="h-8 w-8 text-white" />
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-1 group-hover:text-olive-700 transition-colors duration-300">
                  {tier.title}
                </h3>
                <p className="text-sm text-gray-500">{tier.price}</p>
              </div>

              <ul className="space-y-3 mb-6">
                {tier.description.map((item) => (
                  <li key={item} className="flex items-start gap-3">
                    <CheckCircle className="h-5 w-5 text-sage-500 flex-shrink-0 mt-0.5" />
                    <span className="text-gray-600 text-sm">{item}</span>
                  </li>
                ))}
              </ul>

              <motion.button
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                onClick={() => onTierSelect(tier.title)}
                className={`w-full py-3 px-6 rounded-lg font-medium transition-all duration-300 ${
                  tier.featured
                    ? "btn-gradient text-white shadow-lg"
                    : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                }`}
              >
                Join the Waitlist — {tier.title}
              </motion.button>
            </motion.div>
          ))}
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          className="bg-sage-50 rounded-3xl p-8 md:p-12 border border-sage-100"
        >
          <motion.div
            variants={itemVariants}
            className="flex flex-col lg:flex-row items-center gap-8"
          >
            <div className="flex-1 text-center lg:text-left">
              <div className="flex items-center justify-center lg:justify-start mb-4">
                <Smartphone className="h-8 w-8 text-sage-600 mr-3" />
                <h3 className="text-2xl font-bold text-gray-900">
                  What's on the Roadmap
                </h3>
              </div>

              <p className="text-gray-600 mb-6 text-lg">
                We're building in public and listening to our founding
                community. Here's what's coming next.
              </p>

              <div className="space-y-3 mb-6">
                {roadmap.map((feature) => (
                  <motion.div
                    key={feature}
                    initial={{ opacity: 0, x: -20 }}
                    animate={isInView ? { opacity: 1, x: 0 } : {}}
                    transition={{ delay: 0.1 }}
                    className="flex items-center"
                  >
                    <CheckCircle className="h-5 w-5 text-sage-500 mr-3 flex-shrink-0" />
                    <span className="text-gray-700">{feature}</span>
                  </motion.div>
                ))}
              </div>

              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => onTierSelect(null)}
                className="btn-gradient rounded-lg inline-flex items-center space-x-2 group px-6 py-3 text-white"
              >
                <span>Get Early Access</span>
                <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform duration-300" />
              </motion.button>
            </div>

            <div className="flex-1 flex justify-center">
              <motion.div
                whileHover={{ scale: 1.03, rotate: 2 }}
                className="relative"
              >
                <div className="w-64 h-96 bg-gradient-to-br from-gray-900 to-olive-950 rounded-3xl shadow-2xl flex items-center justify-center">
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
                  className="absolute -top-4 -right-4 w-8 h-8 bg-warm-500 rounded-full flex items-center justify-center shadow-lg"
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
