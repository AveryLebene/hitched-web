import React from "react";
import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import {
  HeartHandshake,
  MessageSquare,
  Users,
  Leaf,
  Shield,
  ArrowRight,
} from "lucide-react";

const Wellness = ({ onSignupClick }) => {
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
      icon: MessageSquare,
      title: "Chat Rooms with Licensed Therapists",
      description:
        "Access guided conversations in safe, moderated spaces. Talk through what's holding you back — whether it's past relationships, self-doubt, or just needing to be heard.",
    },
    {
      icon: Users,
      title: "Optional Weekly Group Sessions",
      description:
        "Every week, join a therapist-led group session with others on the same journey. It's not mandatory — but it might be the hour that changes your week.",
    },
    {
      icon: Leaf,
      title: "Personal Growth Resources",
      description:
        "Curated content, exercises, and reflections designed to help you understand yourself better — your attachment style, your love language, your patterns.",
    },
    {
      icon: Shield,
      title: "Confidential & Judgment-Free",
      description:
        "Everything shared in therapy spaces stays there. We're building an environment where vulnerability is strength, not weakness.",
    },
  ];

  return (
    <section id="wellness" ref={ref} className="section-padding bg-sand">
      <div className="container-custom">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          className="text-center mb-16"
        >
          <motion.div variants={itemVariants}>
            <span className="inline-block px-4 py-2 bg-olive-100 text-olive-700 rounded-full text-sm font-medium mb-4">
              Wellness & Growth
            </span>
            <h2 className="text-4xl md:text-5xl font-serif font-bold text-gray-900 mb-6">
              Become You, So the Right
              <br />
              <span className="text-gradient">Person Can Find You</span>
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
              The best love stories start with self-love. We're bringing
              licensed therapists into the Hitched experience, because finding
              a partner is easier when you've already found yourself.
            </p>
          </motion.div>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-16">
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate={isInView ? "visible" : "hidden"}
            className="space-y-6"
          >
            {features.map((feature, index) => (
              <motion.div
                key={index}
                variants={itemVariants}
                whileHover={{ x: 4 }}
                className="flex gap-5 bg-white/70 backdrop-blur-sm rounded-2xl p-6 shadow-sm hover:shadow-md transition-all duration-300 border border-white/50"
              >
                <div className="flex-shrink-0">
                  <div className="w-12 h-12 bg-olive-100 rounded-xl flex items-center justify-center">
                    <feature.icon className="h-6 w-6 text-olive-700" />
                  </div>
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-2">
                    {feature.title}
                  </h3>
                  <p className="text-gray-600 leading-relaxed text-sm">
                    {feature.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </motion.div>

          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate={isInView ? "visible" : "hidden"}
            className="lg:pl-8"
          >
            <motion.div
              variants={itemVariants}
              className="bg-olive-800 rounded-3xl p-8 md:p-10 text-white"
            >
              <HeartHandshake className="h-12 w-12 text-sage-300 mb-6" />
              <h3 className="text-2xl font-serif font-bold mb-4">
                Why Therapists?
              </h3>
              <p className="text-lg opacity-90 leading-relaxed mb-6">
                Most platforms want to match you as fast as possible. We want
                to help you become the kind of person who attracts — and
                sustains — the love you deserve. That takes honesty, tools,
                and sometimes a professional ear.
              </p>
              <div className="space-y-3 mb-8">
                <div className="flex items-center gap-3">
                  <div className="w-2 h-2 bg-sage-300 rounded-full" />
                  <span className="opacity-90">Understand your attachment style</span>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-2 h-2 bg-sage-300 rounded-full" />
                  <span className="opacity-90">Break unhealthy dating patterns</span>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-2 h-2 bg-sage-300 rounded-full" />
                  <span className="opacity-90">Build confidence from the inside out</span>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-2 h-2 bg-sage-300 rounded-full" />
                  <span className="opacity-90">Show up as your authentic self</span>
                </div>
              </div>
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={onSignupClick}
                className="bg-white text-olive-800 font-semibold px-6 py-3 rounded-md hover:bg-gray-100 transition-colors duration-300 inline-flex items-center gap-2 group"
              >
                Get Early Access
                <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform duration-300" />
              </motion.button>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Wellness;
