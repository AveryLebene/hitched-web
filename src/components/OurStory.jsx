import React from "react";
import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import {
  Microscope,
  Users,
  Brain,
  Heart,
  TrendingUp,
  Award,
  Target,
  Zap,
} from "lucide-react";

const OurStory = () => {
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

  const storySteps = [
    {
      icon: Microscope,
      title: "The Science",
      description:
        "Our algorithm analyzes 32 compatibility dimensions based on decades of relationship research and psychological studies.",
      color: "from-blue-500 to-indigo-600",
    },
    {
      icon: Brain,
      title: "The Analysis",
      description:
        "Advanced machine learning processes personality traits, values, goals, and communication styles to find true compatibility.",
      color: "from-purple-500 to-pink-600",
    },
    {
      icon: Target,
      title: "The Matching",
      description:
        "We focus on long-term compatibility rather than superficial attraction, ensuring matches that last.",
      color: "from-green-500 to-emerald-600",
    },
    {
      icon: Heart,
      title: "The Connection",
      description:
        "Our curated introduction process helps couples build meaningful relationships from the very first conversation.",
      color: "from-red-500 to-rose-600",
    },
  ];

  const stats = [
    { icon: Users, value: "50K+", label: "Active Members" },
    { icon: TrendingUp, value: "95%", label: "Success Rate" },
    { icon: Award, value: "3.2 Years", label: "Avg. Relationship" },
    { icon: Zap, value: "72 Hours", label: "Avg. First Date" },
  ];

  return (
    <section id="our-story" ref={ref} className="section-padding bg-gray-50">
      <div className="container-custom">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          className="text-center mb-16"
        >
          <motion.div variants={itemVariants} className="mb-6">
            <span className="inline-block px-4 py-2 bg-accent-100 text-accent-600 rounded-full text-sm font-medium mb-4">
              Our Story
            </span>
            <h2 className="text-4xl md:text-5xl font-serif font-bold text-gray-900 mb-6">
              The Science Behind Perfect Matches
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
              Founded by relationship psychologists and data scientists, Hitched
              combines decades of research with cutting-edge technology to
              create meaningful connections.
            </p>
          </motion.div>
        </motion.div>

        {/* Story Steps */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-20"
        >
          {storySteps.map((step, index) => (
            <motion.div
              key={index}
              variants={itemVariants}
              className="text-center group"
            >
              <motion.div
                whileHover={{
                  scale: 1.1,
                  rotate: 360,
                  transition: { duration: 0.6 },
                }}
                className={`inline-flex items-center justify-center w-20 h-20 rounded-full bg-gradient-to-r ${step.color} mb-6 mx-auto shadow-lg`}
              >
                <step.icon className="h-10 w-10 text-white" />
              </motion.div>

              <h3 className="text-xl font-semibold text-gray-900 mb-4">
                {step.title}
              </h3>

              <p className="text-gray-600 leading-relaxed">
                {step.description}
              </p>

              <motion.div
                initial={{ width: 0 }}
                whileInView={{ width: "60%" }}
                transition={{ duration: 0.8, delay: 0.3 }}
                className={`h-1 bg-gradient-to-r ${step.color} rounded-full mx-auto mt-6`}
              />
            </motion.div>
          ))}
        </motion.div>

        {/* Stats Section */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          className="bg-white rounded-3xl p-8 md:p-12 shadow-xl mb-16"
        >
          <motion.div variants={itemVariants} className="text-center mb-12">
            <h3 className="text-3xl font-bold text-gray-900 mb-4">
              Proven Results
            </h3>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Our data-driven approach has helped thousands of couples find
              lasting love. Here's what makes us different.
            </p>
          </motion.div>

          <motion.div
            variants={containerVariants}
            className="grid grid-cols-2 lg:grid-cols-4 gap-8"
          >
            {stats.map((stat, index) => (
              <motion.div
                key={index}
                variants={itemVariants}
                whileHover={{ scale: 1.05 }}
                className="text-center p-6 rounded-2xl hover:bg-gray-50 transition-colors duration-300"
              >
                <div className="flex justify-center mb-4">
                  <stat.icon className="h-8 w-8 text-primary-500" />
                </div>
                <div className="text-3xl font-bold text-gray-900 mb-2">
                  {stat.value}
                </div>
                <div className="text-gray-600 font-medium">{stat.label}</div>
              </motion.div>
            ))}
          </motion.div>
        </motion.div>

        {/* Team Story */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          className="bg-gradient-to-r from-primary-500 to-secondary-500 rounded-3xl p-8 md:p-12 text-white text-center"
        >
          <motion.div variants={itemVariants} className="max-w-4xl mx-auto">
            <h3 className="text-3xl md:text-4xl font-serif font-bold mb-6">
              Meet the Team Behind Your Success
            </h3>
            <p className="text-xl mb-8 leading-relaxed opacity-90">
              Our team of relationship psychologists, data scientists, and
              engineers work tirelessly to improve our matching algorithm and
              create the best possible experience for finding meaningful
              connections.
            </p>
            <motion.div
              variants={itemVariants}
              className="grid grid-cols-1 md:grid-cols-3 gap-8"
            >
              <div className="text-center">
                <div className="text-4xl font-bold mb-2">15+</div>
                <div className="opacity-90">Relationship Experts</div>
              </div>
              <div className="text-center">
                <div className="text-4xl font-bold mb-2">8</div>
                <div className="opacity-90">Years of Research</div>
              </div>
              <div className="text-center">
                <div className="text-4xl font-bold mb-2">2M+</div>
                <div className="opacity-90">Data Points Analyzed</div>
              </div>
            </motion.div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default OurStory;
