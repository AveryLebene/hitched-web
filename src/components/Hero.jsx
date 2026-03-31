import React from "react";
import { motion } from "framer-motion";
import {
  ArrowRight,
  Shield,
  Sparkles,
  Target,
} from "lucide-react";

const Hero = ({ onLoginClick, onSignupClick }) => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.3,
        delayChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { y: 30, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        duration: 0.6,
        ease: "easeOut",
      },
    },
  };

  const floatingAnimation = { y: [-10, 10, -10] };
  const floatingTransition = {
    duration: 4,
    repeat: Infinity,
    ease: "easeInOut",
  };

  return (
    <section className="bg-sand pt-28  md:pt-0 min-h-screen px-2 flex items-center relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0 overflow-hidden">
        <motion.div
          animate={floatingAnimation}
          transition={floatingTransition}
          className="absolute top-20 left-10 w-20 h-20 bg-primary-200/30 rounded-full blur-xl"
        />
        <motion.div
          animate={floatingAnimation}
          transition={{ ...floatingTransition, delay: 1 }}
          className="absolute top-40 right-20 w-32 h-32 bg-secondary-200/30 rounded-full blur-xl"
        />
        <motion.div
          animate={floatingAnimation}
          transition={{ ...floatingTransition, delay: 2 }}
          className="absolute bottom-40 left-1/4 w-24 h-24 bg-accent-200/30 rounded-full blur-xl"
        />
      </div>

      <div className="container-custom relative z-10">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="text-center max-w-4xl mx-auto"
        >
          {/* Main Heading */}
          <motion.div variants={itemVariants} className="mb-24">
            <motion.h1
              className="text-5xl md:text-6xl lg:text-7xl font-serif  font-bold"
              initial={{ scale: 0.9 }}
              animate={{ scale: 1 }}
              transition={{ duration: 0.8, ease: "easeOut" }}
            >
              Build real connection—together
            </motion.h1>
            <motion.p
              variants={itemVariants}
              className="text-xl md:text-2xl px-2 text-gray-600 font-light leading-relaxed mt-10"
            >
              Hitched is being built as more than a dating app: a community for
              love, friendship, and belonging—powered by compatibility, real-life
              moments, and intentional support.
            </motion.p>
          </motion.div>

          {/* CTA Buttons */}
          <motion.div
            variants={itemVariants}
            className="flex flex-wrap md:gap-4 gap-2 justify-center items-center mb-24"
          >
            <motion.button
              whileHover={{ scale: 1.05, y: -2 }}
              whileTap={{ scale: 0.95 }}
              onClick={onSignupClick}
              className="btn-primary rounded-md text-lg px-3 py-3 flex items-center space-x-2 group"
            >
              <span className="text-nowrap">Join the waitlist</span>
              <ArrowRight className="h-5 w-5 group-hover:translate-x-1 transition-transform duration-300" />
            </motion.button>
            {/* <motion.button
              whileHover={{ scale: 1.05, y: -2 }}
              whileTap={{ scale: 0.95 }}
              onClick={onLoginClick}
              className="btn-secondary text-lg px-8 py-4"
            >
              Already a Member?
            </motion.button> */}
            <button
              className="btn-secondary text-lg px-3 py-3 rounded-md relative opacity-50"
              disabled
            >
              <span>Take the compatibility check</span>
              <span className="text-sm absolute bottom-0 right-0 bg-primary-900 text-white rounded-sm px-2">
                Coming Soon
              </span>
            </button>
          </motion.div>

          {/* Stats */}
          <motion.div
            variants={itemVariants}
            className="md:grid md:grid-cols-3 gap-8 max-w-2xl mx-auto px-4 pb-10 flex flex-wrap justify-center"
          >
            {/* <motion.div
              whileHover={{ scale: 1.05 }}
              className="text-center p-6 bg-white/50 backdrop-blur-sm rounded-2xl border border-white/20"
            >
              <div className="flex justify-center mb-3">
                <Ban className="h-8 w-8 text-primary-500" />
              </div>
              <div className="text-3xl font-bold text-gray-900 mb-1">0%</div>
              <div className="text-gray-600">Swipe Culture</div>
            </motion.div> */}

            <motion.div
              // whileHover={{ scale: 1.05 }}
              className="text-center  flex flex-col  backdrop-blur-sm rounded-2xl border border-white/20"
            >
              <div className="flex justify-center mb-3 flex-1 items-center">
                <Sparkles className="h-9 w-9 text-primary-500" />
              </div>

              <div className="text-primary-500">Compatibility-first</div>
            </motion.div>
            <motion.div
              // whileHover={{ scale: 1.05 }}
              className="text-center flex flex-col items-center justify-between   backdrop-blur-sm rounded-2xl border border-white/20"
            >
              <div className="flex justify-center mb-3 flex-1 items-center">
                <Target className="h-9 w-9 text-primary-500" />
              </div>

              <div className="text-primary-500">Intentional matches</div>
            </motion.div>
            <motion.div
              // whileHover={{ scale: 1.05 }}
              className="text-center  flex  flex-col backdrop-blur-sm rounded-2xl border border-white/20"
            >
              <div className="flex justify-center mb-3 flex-1 items-center">
                <Shield className="h-9 w-9 text-primary-500" />
              </div>
              <div className="text-3xl font-bold text-gray-900 mb-1"></div>
              <div className="text-primary-500">Safety by design</div>
            </motion.div>
          </motion.div>
        </motion.div>
      </div>

      {/* Scroll Indicator */}
      {/* <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2, duration: 1 }}
        className="absolute bottom-8 left-1/2 transform -translate-x-1/2"
      >
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="w-6 h-10 border-2 border-gray-400 rounded-full flex justify-center"
        >
          <motion.div
            animate={{ y: [0, 12, 0] }}
            transition={{ duration: 2, repeat: Infinity }}
            className="w-1 h-3 bg-gray-400 rounded-full mt-2"
          />
        </motion.div>
      </motion.div> */}
    </section>
  );
};

export default Hero;
