import React from "react";
import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { Brain, Target, Sparkles, TrendingUp } from "lucide-react";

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
        "Our advanced algorithm analyzes compatibility across 32 dimensions, from personality traits to life goals, ensuring meaningful connections.",
      color: "from-blue-500 to-indigo-600",
    },
    {
      icon: Target,
      title: "Serious Relationships Only",
      description:
        "We attract people who are ready for commitment. No casual dating, no time wasters – just genuine connections that lead to lasting love.",
      color: "from-primary-500 to-pink-600",
    },
    {
      icon: Sparkles,
      title: "Quality Over Quantity",
      description:
        "Unlike other platforms, we limit daily matches to ensure you focus on quality conversations and meaningful connections.",
      color: "from-purple-500 to-secondary-600",
    },
    {
      icon: TrendingUp,
      title: "Proven Success Rate",
      description:
        "95% of our members report finding compatible matches within 3 months, with relationships lasting 3x longer than traditional dating apps.",
      color: "from-green-500 to-emerald-600",
    },
  ];

  return (
    <section id="why-hitched" ref={ref} className="section-padding bg-white">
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
              Beyond Traditional Dating
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
              We believe in the power of compatibility science to create deeper,
              more meaningful relationships that stand the test of time.
            </p>
          </motion.div>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8"
        >
          {features.map((feature, index) => (
            <motion.div
              key={index}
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
                className={`inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-gradient-to-r ${feature.color} mb-6 mx-auto`}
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
                className={`h-1 bg-gradient-to-r ${feature.color} rounded-full mt-6`}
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
              Ready to Find Your Perfect Match?
            </h3>
            <p className="text-gray-600 mb-6 max-w-2xl">
              Join thousands of singles who have found lasting love through our
              scientifically-proven compatibility matching system.
            </p>
            <motion.button
              whileHover={{ scale: 1.05, y: -2 }}
              whileTap={{ scale: 0.95 }}
              className="btn-primary text-lg px-8 py-4"
            >
              Start Your Compatibility Assessment
            </motion.button>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default WhyHitched;
