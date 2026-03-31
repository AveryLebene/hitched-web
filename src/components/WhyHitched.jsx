import React, { useRef } from "react";
import { motion, useInView } from "framer-motion";
import {
  Brain,
  Target,
  Sparkles,
  Users,
  UtensilsCrossed,
  Stethoscope,
} from "lucide-react";

const WhyHitched = () => {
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

  const features = [
    {
      icon: Brain,
      title: "Science-Based Matching",
      description:
        "We’re building compatibility-first matching that looks beyond surface-level attraction—personality, values, life goals, and communication style.",
      color: "bg-primary-800",
    },
    {
      icon: Target,
      title: "Intentional Dating",
      description:
        "A calmer alternative to swipe culture—designed for people who want real connection and are ready to show up with purpose.",
      color: "bg-primary-900",
    },
    {
      icon: Sparkles,
      title: "Quality Over Quantity",
      description:
        "Fewer, better introductions—so you can focus on genuine conversations (and actually follow through).",
      color: "bg-secondary-500",
    },
    {
      icon: Users,
      title: "Community, Not Just Dating",
      description:
        "Find friends, group chats, and community activities with people who share your interests—so you feel less alone while you’re finding your person.",
      color: "bg-accent-500",
    },
    {
      icon: UtensilsCrossed,
      title: "Restaurant Partnerships",
      description:
        "We’re building an “order pool” with partner restaurants: if people come in and order the same thing, they can opt in to leave details and be paired. Each pool will feature 4+ menu items—not just one.",
      color: "bg-primary-700",
    },
    {
      icon: Stethoscope,
      title: "Therapist-Led Spaces (Optional)",
      description:
        "Planned chat rooms with therapists, plus optional weekly group sessions—support that helps you become your best self and show up well when the right match arrives.",
      color: "bg-secondary-600",
    },

  ];

  return (
    <section id="why-hitched" ref={ref} className="section-padding bg-sand">
      <div className="container-custom">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          className="text-center mb-16"
        >
          <motion.div variants={itemVariants} className="mb-6">
            <span className="inline-block px-4 py-2 bg-primary-100 text-primary-600 rounded-full text-sm font-medium mb-4">
              Why Choose Hitched?
            </span>
            <h2 className="text-4xl md:text-5xl font-serif font-bold text-gray-900 mb-6">
              A dating app that feels like community
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
              We’re building Hitched to help people connect in real life and
              online—through compatibility, shared interests, and supportive
              spaces that make dating feel less lonely.
            </p>
          </motion.div>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {features.map((feature) => (
            <motion.div
              key={feature.title}
              variants={itemVariants}
              whileHover={{
                scale: 1.05,
                y: -10,
                transition: { duration: 0.3 },
              }}
              className="card p-8 text-center group cursor-pointer"
            >
              <motion.div
                whileHover={{ rotate: 360 }}
                transition={{ duration: 0.6 }}
                className={`inline-flex items-center justify-center w-16 h-16 rounded-2xl ${feature.color} mb-6 mx-auto`}
              >
                <feature.icon className="h-8 w-8 text-white" />
              </motion.div>

              <h3 className="text-xl font-semibold text-gray-900 mb-4 group-hover:text-primary-600 transition-colors duration-300">
                {feature.title}
              </h3>

              <p className="text-gray-600 leading-relaxed">
                {feature.description}
              </p>

              <motion.div
                initial={{ width: 0 }}
                whileHover={{ width: "100%" }}
                transition={{ duration: 0.3 }}
                className={`h-1 ${feature.color} rounded-full mt-6`}
              />
            </motion.div>
          ))}
        </motion.div>

        {/* Bottom CTA */}
        <motion.div
          variants={itemVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          className="text-center mt-16"
        >
          <motion.div
            whileHover={{ scale: 1.02 }}
            className="inline-block p-8 bg-white rounded-3xl shadow-xl border border-gray-100"
          >
            <h3 className="text-2xl font-bold text-gray-900 mb-4">
              Want to help shape Hitched?
            </h3>
            <p className="text-gray-600 mb-6 max-w-2xl">
              Join the waitlist and tell us what you want in your dating pool,
              community spaces, and partner experiences.
            </p>

            <button
              className="btn-secondary text-lg px-3 py-3 rounded-md relative opacity-50"
              disabled
            >
              <span>Share your preferences</span>
              <span className="text-sm absolute bottom-0 right-0 bg-primary-900 text-white rounded-sm px-2">
                Coming Soon
              </span>
            </button>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default WhyHitched;
