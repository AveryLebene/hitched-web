import React from "react";
import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import {
  UtensilsCrossed,
  Users,
  HeartHandshake,
  Shield,
  Sparkles,
  Timer,
  Heart,
  ArrowRight,
  Zap,
} from "lucide-react";

const WhyHitched = ({ onSignupClick }) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  const fade = {
    hidden: { opacity: 0, y: 40 },
    visible: (i = 0) => ({
      opacity: 1,
      y: 0,
      transition: { duration: 0.6, ease: "easeOut", delay: i * 0.1 },
    }),
  };

  const values = [
    {
      icon: Heart,
      title: "Authenticity Over Algorithms",
      body: "We'd rather you meet someone over a shared love of jollof rice than a compatibility score. Real connections aren't engineered — they're felt.",
    },
    {
      icon: Users,
      title: "Community Over Competition",
      body: "Dating shouldn't feel like a contest. We're building a space where everyone lifts each other up — friends, partners, and everything in between.",
    },
    {
      icon: Sparkles,
      title: "Growth Over Perfection",
      body: "You don't need to be 'ready' to join. Hitched is where you grow into your best self — with support, honesty, and people who get it.",
    },
  ];

  const approach = [
    {
      icon: UtensilsCrossed,
      title: "Restaurant Pairings",
      description: "Matched through the food you already love. No profiles needed — just shared taste at your favorite spot.",
    },
    {
      icon: Timer,
      title: "Speed Dating Events",
      description: "Structured, fun, zero-pressure rotations. Meet 8-12 people in one evening with guided conversation starters.",
    },
    {
      icon: HeartHandshake,
      title: "Therapist-Led Wellness",
      description: "Chat rooms, group sessions, and personal growth tools — because the best relationships start from within.",
    },
    {
      icon: Users,
      title: "Community Circles",
      description: "Interest-based groups for cooking, fitness, books, art,true crime, travel... find friends and maybe something more.",
    },
    {
      icon: Shield,
      title: "Verified Profiles",
      description: "Every member is verified. We prioritize safety so you can focus on genuine connections.",
    },
    {
      icon: Zap,
      title: "Smart Matching",
      description: "Beyond swiping. We consider values, lifestyle, and what you're actually looking for in a partner.",
    },
  ];

  return (
    <section id="vision" ref={ref} className="bg-sand">
      {/* Mission Statement */}
      <div className="section-padding">
        <div className="container-custom">
          <motion.div
            variants={fade}
            initial="hidden"
            animate={isInView ? "visible" : "hidden"}
            className="max-w-4xl mx-auto text-center mb-8"
          >
            <span className="inline-block px-4 py-2 bg-sage-100 text-sage-700 rounded-full text-sm font-medium mb-6">
              Our Mission
            </span>
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-serif font-bold text-gray-900 leading-tight mb-8">
              We want to create a world where{" "}
              <span className="text-gradient">meaningful connection</span>{" "}
              is the norm, not the exception.
            </h2>
            <p className="text-lg md:text-xl text-gray-600 leading-relaxed max-w-3xl mx-auto">
             We're building a community-first platform
              where people find love, friendship, and personal growth — all in
              one place.
            </p>
          </motion.div>
        </div>
      </div>

      {/* Values */}
      <div className="section-padding bg-white/50">
        <div className="container-custom">
          <motion.div
            variants={fade}
            initial="hidden"
            animate={isInView ? "visible" : "hidden"}
            className="text-center mb-14"
          >
            <h3 className="text-3xl md:text-4xl font-serif font-bold text-gray-900 mb-4">
              What We Stand For
            </h3>
            <p className="text-gray-600 max-w-2xl mx-auto text-lg">
              Three beliefs that guide every decision we make.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            {values.map((v, i) => (
              <motion.div
                key={v.title}
                variants={fade}
                custom={i}
                initial="hidden"
                animate={isInView ? "visible" : "hidden"}
                whileHover={{ y: -6 }}
                className="text-center p-8"
              >
                <div className="w-14 h-14 bg-sage-100 rounded-2xl flex items-center justify-center mx-auto mb-5">
                  <v.icon className="h-7 w-7 text-sage-700" />
                </div>
                <h4 className="text-xl font-bold text-gray-900 mb-3">
                  {v.title}
                </h4>
                <p className="text-gray-600 leading-relaxed">{v.body}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>

      {/* The Hitched Difference — inspired by Hinge's approach grid */}
      <div className="section-padding">
        <div className="container-custom">
          <motion.div
            variants={fade}
            initial="hidden"
            animate={isInView ? "visible" : "hidden"}
            className="text-center mb-14"
          >
            <h3 className="text-3xl md:text-4xl font-serif font-bold text-gray-900 mb-4">
              The Hitched <span className="text-gradient">Difference</span>
            </h3>
            <p className="text-gray-600 max-w-2xl mx-auto text-lg">
              Not just another dating app. Here's how we're doing things differently.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 max-w-5xl mx-auto">
            {approach.map((item, i) => (
              <motion.div
                key={item.title}
                variants={fade}
                custom={i}
                initial="hidden"
                animate={isInView ? "visible" : "hidden"}
                whileHover={{ y: -4 }}
                className="bg-white/70 backdrop-blur-sm rounded-2xl p-6 border border-gray-100 hover:shadow-lg transition-all duration-300 group"
              >
                <div className="w-11 h-11 bg-olive-100 rounded-xl flex items-center justify-center mb-4 group-hover:bg-olive-200 transition-colors duration-300">
                  <item.icon className="h-5 w-5 text-olive-700" />
                </div>
                <h4 className="text-lg font-semibold text-gray-900 mb-2">
                  {item.title}
                </h4>
                <p className="text-gray-600 text-sm leading-relaxed">
                  {item.description}
                </p>
              </motion.div>
            ))}
          </div>

          {/* Bottom CTA */}
          <motion.div
            variants={fade}
            initial="hidden"
            animate={isInView ? "visible" : "hidden"}
            className="text-center mt-16"
          >
            <div className="inline-block p-8 md:p-10 bg-olive-900 rounded-3xl text-white max-w-2xl">
              <h3 className="text-2xl md:text-3xl font-serif font-bold mb-4">
                This Is Just the Beginning
              </h3>
              <p className="text-white/80 mb-6 leading-relaxed">
                We're gathering people who believe connection should be
                intentional, not transactional. Help us shape what Hitched
                becomes.
              </p>
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={onSignupClick}
                className="bg-white text-olive-900 font-semibold px-7 py-3.5 rounded-lg hover:bg-gray-100 transition-colors duration-300 inline-flex items-center gap-2 group"
              >
                Join the Waitlist
                <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform duration-300" />
              </motion.button>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default WhyHitched;
