import React from "react";
import { motion } from "framer-motion";
import { ArrowRight, Heart, Users, Leaf } from "lucide-react";

const Hero = ({ onSignupClick }) => {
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

  const floatingVariants = {
    animate: {
      y: [-10, 10, -10],
      transition: {
        duration: 5,
        repeat: Infinity,
        ease: "easeInOut",
      },
    },
  };

  return (
    <section className="bg-sand pt-28 md:pt-0 min-h-screen px-2 flex items-center relative overflow-hidden">
      <div className="absolute inset-0 overflow-hidden">
        <motion.div
          variants={floatingVariants}
          animate="animate"
          className="absolute top-20 left-10 w-24 h-24 bg-sage-200/40 rounded-full blur-2xl"
        />
        <motion.div
          variants={floatingVariants}
          animate="animate"
          style={{ animationDelay: "1.5s" }}
          className="absolute top-40 right-20 w-36 h-36 bg-olive-200/30 rounded-full blur-2xl"
        />
        <motion.div
          variants={floatingVariants}
          animate="animate"
          style={{ animationDelay: "3s" }}
          className="absolute bottom-32 left-1/4 w-28 h-28 bg-warm-200/30 rounded-full blur-2xl"
        />
      </div>

      <div className="container-custom relative z-10">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="text-center max-w-4xl mx-auto"
        >
          

          <motion.div variants={itemVariants} className="mb-20">
            <motion.h1
              className="text-5xl md:text-6xl lg:text-7xl font-serif font-bold leading-tight"
              initial={{ scale: 0.95 }}
              animate={{ scale: 1 }}
              transition={{ duration: 0.8, ease: "easeOut" }}
            >
              Real Connections
              <br />
              <span className="text-sage-600">Start Here</span>
            </motion.h1>
            <motion.p
              variants={itemVariants}
              className="text-xl md:text-2xl px-2 text-gray-600 font-light leading-relaxed mt-8 max-w-3xl mx-auto"
            >
              We're building more than a dating platform. We're creating a
              community where you find love, friendship, and yourself. Hitched
              is coming — be part of it from day one.
            </motion.p>
          </motion.div>

          <motion.div
            variants={itemVariants}
            className="flex flex-wrap md:gap-4 gap-3 justify-center items-center mb-20"
          >
            <motion.button
              whileHover={{ scale: 1.05, y: -2 }}
              whileTap={{ scale: 0.95 }}
              onClick={onSignupClick}
              className="btn-primary rounded-md text-lg px-6 py-4 flex items-center space-x-2 group"
            >
              <span className="text-nowrap">Join the Founding Community</span>
              <ArrowRight className="h-5 w-5 group-hover:translate-x-1 transition-transform duration-300" />
            </motion.button>
            <motion.a
              href="#vision"
              whileHover={{ scale: 1.05, y: -2 }}
              whileTap={{ scale: 0.95 }}
              className="btn-secondary text-lg px-6 py-4 rounded-md"
            >
              See What We're Building
            </motion.a>
          </motion.div>

          <motion.div
            variants={itemVariants}
            className="md:grid md:grid-cols-3 gap-8 max-w-2xl mx-auto px-4 pb-10 flex flex-wrap justify-center"
          >
            <div className="text-center flex flex-col backdrop-blur-sm rounded-2xl border border-white/20 p-4">
              <div className="flex justify-center mb-3 flex-1 items-center">
                <Heart className="h-9 w-9 text-warm-500" />
              </div>
              <div className="text-gray-700 font-medium">Meaningful Matches</div>
            </div>
            <div className="text-center flex flex-col items-center justify-between backdrop-blur-sm rounded-2xl border border-white/20 p-4">
              <div className="flex justify-center mb-3 flex-1 items-center">
                <Users className="h-9 w-9 text-sage-600" />
              </div>
              <div className="text-gray-700 font-medium">Community First</div>
            </div>
            <div className="text-center flex flex-col backdrop-blur-sm rounded-2xl border border-white/20 p-4">
              <div className="flex justify-center mb-3 flex-1 items-center">
                <Leaf className="h-9 w-9 text-olive-500" />
              </div>
              <div className="text-gray-700 font-medium">Personal Growth</div>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
