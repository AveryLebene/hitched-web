import React from "react";
import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import {
  UtensilsCrossed,
  ClipboardList,
  HeartHandshake,
  Sparkles,
  ArrowRight,
} from "lucide-react";

const RestaurantPartners = ({ onSignupClick }) => {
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

  const steps = [
    {
      icon: UtensilsCrossed,
      step: "01",
      title: "We Partner With Restaurants",
      description:
        "We work with restaurants that have diverse menus — at least 3 items — so there's enough variety for real taste patterns to emerge. Your local favorites become part of the Hitched network.",
    },
    {
      icon: ClipboardList,
      step: "02",
      title: "Regulars Opt In",
      description:
        "When a restaurant notices customers who keep ordering the same thing, they can ask: \"Would you like to leave your details to connect with someone who shares your taste?\" Completely optional, always respectful.",
    },
    {
      icon: HeartHandshake,
      step: "03",
      title: "Taste Becomes Connection",
      description:
        "We match people who share the same favorites at the same spot. It's a conversation starter that writes itself — \"So, you love the jollof too?\" Connections that feel natural, not forced.",
    },
    {
      icon: Sparkles,
      step: "04",
      title: "From Shared Plates to Shared Lives",
      description:
        "What starts as a mutual love for the same dish becomes something deeper. Hitched facilitates the introduction, and the rest is up to you — over your favorite meal, naturally.",
    },
  ];

  return (
    <section
      id="restaurants"
      ref={ref}
      className="section-padding bg-warm-50"
    >
      <div className="container-custom">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          className="text-center mb-16"
        >
          <motion.div variants={itemVariants} className="mb-6">
            <span className="inline-block px-4 py-2 bg-warm-100 text-warm-700 rounded-full text-sm font-medium mb-4">
              Restaurant Partnerships
            </span>
            <h2 className="text-4xl md:text-5xl font-serif font-bold text-gray-900 mb-6">
              Your Favorite Order Could
              <br />
              <span className="text-gradient">Introduce You to Someone Special</span>
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
              We're building partnerships with restaurants to create the most
              organic way to meet someone — through the food you already love.
              No profiles. No algorithms. Just shared taste.
            </p>
          </motion.div>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16"
        >
          {steps.map((step, index) => (
            <motion.div
              key={index}
              variants={itemVariants}
              whileHover={{ y: -4 }}
              className="bg-white/70 backdrop-blur-sm rounded-2xl p-8 shadow-md hover:shadow-lg transition-all duration-300 border border-white/50"
            >
              <div className="flex items-start gap-5">
                <div className="flex-shrink-0">
                  <div className="w-14 h-14 bg-warm-100 rounded-2xl flex items-center justify-center">
                    <step.icon className="h-7 w-7 text-warm-600" />
                  </div>
                </div>
                <div>
                  <span className="text-sm font-bold text-warm-400 tracking-widest">
                    STEP {step.step}
                  </span>
                  <h3 className="text-xl font-semibold text-gray-900 mt-1 mb-3">
                    {step.title}
                  </h3>
                  <p className="text-gray-600 leading-relaxed">
                    {step.description}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          className="bg-olive-800 rounded-3xl p-8 md:p-12 text-white"
        >
          <motion.div
            variants={itemVariants}
            className="flex flex-col md:flex-row items-center gap-8"
          >
            <div className="flex-1 text-center md:text-left">
              <h3 className="text-3xl font-serif font-bold mb-4">
                Own a Restaurant?
              </h3>
              <p className="text-lg opacity-90 mb-6 leading-relaxed">
                Join our growing network of restaurant partners. Help your
                regulars find more than a great meal — and bring them back for
                the best kind of repeat visit.
              </p>
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={onSignupClick}
                className="bg-white text-olive-800 font-semibold px-6 py-3 rounded-md hover:bg-gray-100 transition-colors duration-300 inline-flex items-center gap-2 group"
              >
                Partner With Us
                <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform duration-300" />
              </motion.button>
            </div>
            <div className="flex-1 flex justify-center">
              <div className="grid grid-cols-2 gap-4 text-center">
                <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-6">
                  <div className="text-3xl font-bold mb-1">3+</div>
                  <div className="text-sm opacity-80">Menu Items Minimum</div>
                </div>
                <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-6">
                  <div className="text-3xl font-bold mb-1">100%</div>
                  <div className="text-sm opacity-80">Opt-In Only</div>
                </div>
                <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-6">
                  <div className="text-3xl font-bold mb-1">Free</div>
                  <div className="text-sm opacity-80">For Restaurants</div>
                </div>
                <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-6">
                  <div className="text-3xl font-bold mb-1">Local</div>
                  <div className="text-sm opacity-80">Community Focused</div>
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default RestaurantPartners;
