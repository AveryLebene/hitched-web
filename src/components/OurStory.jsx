import React, { useRef } from "react";
import { motion, useInView } from "framer-motion";
import {
  Microscope,
  Brain,
  Heart,
  Target,
  Users,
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
      title: "The Research",
      description:
        "We’re grounding Hitched in relationship science, real community needs, and the day-to-day realities of modern dating.",
      color: "bg-primary-800",
    },
    {
      icon: Brain,
      title: "The Product",
      description:
        "A compatibility-first experience designed to feel calm, intentional, and human—built to support love and friendship.",
      color: "bg-primary-700",
    },
    {
      icon: Target,
      title: "The Partnerships",
      description:
        "Real-world touchpoints like restaurant partnerships and community activities—places where connection can happen naturally.",
      color: "bg-primary-900",
    },
    {
      icon: Heart,
      title: "The Support",
      description:
        "Optional therapist-led spaces and group sessions—help you become your best self and build healthier connections.",
      color: "bg-secondary-500",
    },
  ];

  return (
    <section id="our-story" ref={ref} className="section-padding bg-sand-100">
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
              What we’re building (and why)
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
              Hitched is being built as a community for connection: dating,
              friendship, and shared experiences that make people feel seen—not
              just “matched.”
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
          {storySteps.map((step) => (
            <motion.div
              key={step.title}
              variants={itemVariants}
              className="text-center group"
            >
              <motion.div
                whileHover={{
                  scale: 1.1,
                  rotate: 360,
                  transition: { duration: 0.6 },
                }}
                className={`inline-flex items-center justify-center w-20 h-20 rounded-full ${step.color} mb-6 mx-auto shadow-lg`}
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
                className={`h-1 ${step.color} rounded-full mx-auto mt-6`}
              />
            </motion.div>
          ))}
        </motion.div>

        {/* Building Section */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          className="bg-white rounded-3xl p-8 md:p-12 shadow-xl mb-16"
        >
          <motion.div variants={itemVariants} className="text-center mb-12">
            <h3 className="text-3xl font-bold text-gray-900 mb-4">
              We’re collecting signal—before we scale
            </h3>
            <p className="text-gray-600 max-w-3xl mx-auto">
              We’re building the dating pool and community carefully: learning
              what people want, partnering in the right places, and designing
              features that encourage healthy connection.
            </p>
          </motion.div>

          <motion.div
            variants={containerVariants}
            className="grid grid-cols-1 md:grid-cols-3 gap-8"
          >
            <motion.div
              variants={itemVariants}
              whileHover={{ scale: 1.03 }}
              className="p-8 rounded-2xl bg-gray-50"
            >
              <div className="flex items-center justify-center mb-4">
                <Users className="h-8 w-8 text-primary-500" />
              </div>
              <h4 className="text-xl font-semibold text-gray-900 mb-2 text-center">
                Community circles
              </h4>
              <p className="text-gray-600 leading-relaxed text-center">
                Interest-based group chats and activities—so you can find friends
                and feel connected while dating.
              </p>
            </motion.div>

            <motion.div
              variants={itemVariants}
              whileHover={{ scale: 1.03 }}
              className="p-8 rounded-2xl bg-gray-50"
            >
              <div className="flex items-center justify-center mb-4">
                <Target className="h-8 w-8 text-primary-500" />
              </div>
              <h4 className="text-xl font-semibold text-gray-900 mb-2 text-center">
                Partner moments
              </h4>
              <p className="text-gray-600 leading-relaxed text-center">
                Restaurant partnerships and real-life touchpoints designed to
                create “natural” introductions—not forced swipes.
              </p>
            </motion.div>

            <motion.div
              variants={itemVariants}
              whileHover={{ scale: 1.03 }}
              className="p-8 rounded-2xl bg-gray-50"
            >
              <div className="flex items-center justify-center mb-4">
                <Heart className="h-8 w-8 text-primary-500" />
              </div>
              <h4 className="text-xl font-semibold text-gray-900 mb-2 text-center">
                Optional support
              </h4>
              <p className="text-gray-600 leading-relaxed text-center">
                Therapist-led rooms and optional weekly group sessions to help
                people grow, heal, and build healthier relationships.
              </p>
            </motion.div>
          </motion.div>
        </motion.div>

        {/* Team Story */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          className="bg-primary-900 rounded-3xl p-8 md:p-12 text-white text-center"
        >
          <motion.div variants={itemVariants} className="max-w-4xl mx-auto">
            <h3 className="text-3xl md:text-4xl font-serif font-bold mb-6">
              Build with us
            </h3>
            <p className="text-xl mb-8 leading-relaxed opacity-90">
              We’re bringing together relationship professionals, community
              builders, and engineers to create something that feels safer,
              warmer, and more real than traditional dating platforms.
            </p>
            <motion.div
              variants={itemVariants}
              className="grid grid-cols-1 md:grid-cols-3 gap-8"
            >
              <div className="text-center">
                <div className="text-4xl font-bold mb-2">Partners</div>
                <div className="opacity-90">Restaurants & community spaces</div>
              </div>
              <div className="text-center">
                <div className="text-4xl font-bold mb-2">Therapists</div>
                <div className="opacity-90">Optional group support</div>
              </div>
              <div className="text-center">
                <div className="text-4xl font-bold mb-2">Community</div>
                <div className="opacity-90">Friends, dates, and belonging</div>
              </div>
            </motion.div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default OurStory;
