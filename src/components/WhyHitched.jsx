import React from "react";
import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { UtensilsCrossed, Users, HeartHandshake } from "lucide-react";

const WhyHitched = ({ onSignupClick }) => {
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

  const pillars = [
    {
      icon: UtensilsCrossed,
      title: "Restaurant Partnerships",
      description:
        "Your favorite meal might be someone else's favorite too. We're partnering with restaurants to help people who share the same taste — literally — leave their details and get paired. Organic connections over shared plates.",
      color: "bg-warm-500",
      lightBg: "bg-warm-50",
      lightText: "text-warm-700",
    },
    {
      icon: Users,
      title: "A Real Community",
      description:
        "Loneliness doesn't end with a relationship. We're building spaces where people with shared interests find each other — as friends, as a support system, as a community. Because no one should have to do life alone.",
      color: "bg-sage-600",
      lightBg: "bg-sage-50",
      lightText: "text-sage-700",
    },
    {
      icon: HeartHandshake,
      title: "Grow Into Your Best Self",
      description:
        "Licensed therapists. Group sessions. Safe spaces to talk. We're investing in your growth — because the best relationships start when you're becoming who you're meant to be.",
      color: "bg-olive-600",
      lightBg: "bg-olive-50",
      lightText: "text-olive-700",
    },
  ];

  return (
    <section id="vision" ref={ref} className="section-padding bg-sand">
      <div className="container-custom">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          className="text-center mb-16"
        >
          <motion.div variants={itemVariants} className="mb-6">
            <span className="inline-block px-4 py-2 bg-sage-100 text-sage-700 rounded-full text-sm font-medium mb-4">
              The Vision
            </span>
            <h2 className="text-4xl md:text-5xl font-serif font-bold text-gray-900 mb-6">
              More Than a Dating Platform
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
              We believe connection happens in many forms. Hitched is being
              built on three pillars that go far beyond swiping — because
              you deserve a space that actually cares about who you are.
            </p>
          </motion.div>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {pillars.map((pillar, index) => (
            <motion.div
              key={index}
              variants={itemVariants}
              whileHover={{
                y: -8,
                transition: { duration: 0.3 },
              }}
              className="card p-8 text-center group cursor-pointer"
            >
              <div
                className={`inline-flex items-center justify-center w-16 h-16 rounded-2xl ${pillar.color} mb-6 mx-auto`}
              >
                <pillar.icon className="h-8 w-8 text-white" />
              </div>

              <h3 className="text-xl font-semibold text-gray-900 mb-4 group-hover:text-sage-700 transition-colors duration-300">
                {pillar.title}
              </h3>

              <p className="text-gray-600 leading-relaxed">
                {pillar.description}
              </p>

              <motion.div
                initial={{ width: 0 }}
                whileInView={{ width: "60%" }}
                transition={{ duration: 0.8, delay: 0.3 }}
                className={`h-1 ${pillar.color} rounded-full mx-auto mt-6`}
              />
            </motion.div>
          ))}
        </motion.div>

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
              This Is Just the Beginning
            </h3>
            <p className="text-gray-600 mb-6 max-w-2xl">
              We're gathering people who believe connection should be
              intentional, not transactional. Help us shape what Hitched
              becomes.
            </p>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={onSignupClick}
              className="btn-primary rounded-md px-6 py-3"
            >
              Join the Waitlist
            </motion.button>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default WhyHitched;
