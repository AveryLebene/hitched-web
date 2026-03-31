import React from "react";
import { motion } from "framer-motion";
import { ArrowRight, Heart, Users, Leaf } from "lucide-react";

const HERO_BG =
  "https://images.unsplash.com/photo-1529156069898-49953e39b3ac?auto=format&fit=crop&w=1920&q=80";

const Hero = ({ onSignupClick }) => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.25, delayChildren: 0.3 },
    },
  };

  const itemVariants = {
    hidden: { y: 30, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: { duration: 0.7, ease: "easeOut" },
    },
  };

  return (
    <section className="relative min-h-screen flex items-center overflow-hidden">
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: `url(${HERO_BG})` }}
      />
      <div className="absolute inset-0 bg-gradient-to-b from-sand/90 via-sand/80 to-sand" />

      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <motion.div
          animate={{ y: [-12, 12, -12], x: [-5, 5, -5] }}
          transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
          className="absolute top-24 left-[8%] w-28 h-28 bg-sage-300/30 rounded-full blur-2xl"
        />
        <motion.div
          animate={{ y: [10, -10, 10] }}
          transition={{ duration: 6, repeat: Infinity, ease: "easeInOut", delay: 1 }}
          className="absolute top-36 right-[12%] w-40 h-40 bg-warm-200/25 rounded-full blur-3xl"
        />
        <motion.div
          animate={{ y: [-8, 8, -8], x: [3, -3, 3] }}
          transition={{ duration: 8, repeat: Infinity, ease: "easeInOut", delay: 2 }}
          className="absolute bottom-28 left-1/3 w-32 h-32 bg-olive-200/25 rounded-full blur-2xl"
        />
        <motion.div
          animate={{ scale: [1, 1.15, 1], opacity: [0.15, 0.3, 0.15] }}
          transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
          className="absolute top-1/3 right-[25%] w-20 h-20 bg-warm-300/20 rounded-full blur-xl"
        />
      </div>

      <div className="container-custom relative z-10 pt-28 md:pt-0 px-2">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="text-center max-w-4xl mx-auto"
        >
          <motion.div variants={itemVariants} className="mb-6">
            <span className="inline-block px-5 py-2 bg-white/70 backdrop-blur-sm text-sage-800 rounded-full text-sm font-semibold tracking-wide shadow-sm border border-sage-200/50">
              Now Building Our Founding Community
            </span>
          </motion.div>

          <motion.div variants={itemVariants} className="mb-16 md:mb-20">
            <h1 className="text-5xl md:text-6xl lg:text-7xl font-serif font-bold leading-tight">
              Real Connections
              <br />
              <span className="text-gradient">Start Here</span>
            </h1>
            <p className="text-lg md:text-xl px-2 text-gray-600 leading-relaxed mt-8 max-w-3xl mx-auto">
              We're building more than a dating platform. We're creating a
              community where you find love, friendship, and yourself.
              Hitched is coming... be part of it from day one.
            </p>
          </motion.div>

          <motion.div
            variants={itemVariants}
            className="flex flex-wrap md:gap-4 gap-3 justify-center items-center mb-16 md:mb-20"
          >
            <motion.button
              whileHover={{ scale: 1.05, y: -3 }}
              whileTap={{ scale: 0.95 }}
              onClick={onSignupClick}
              className="btn-gradient rounded-lg text-lg px-7 py-4 flex items-center space-x-2 group shadow-xl"
            >
              <span className="text-nowrap">Join the Founding Community</span>
              <ArrowRight className="h-5 w-5 group-hover:translate-x-1 transition-transform duration-300" />
            </motion.button>
            <motion.a
              href="#vision"
              whileHover={{ scale: 1.05, y: -3 }}
              whileTap={{ scale: 0.95 }}
              className="btn-secondary text-lg px-7 py-4 rounded-lg backdrop-blur-sm"
            >
              See What We're Building
            </motion.a>
          </motion.div>

          <motion.div
            variants={itemVariants}
            className="md:grid md:grid-cols-3 gap-6 max-w-2xl mx-auto px-4 pb-10 flex flex-wrap justify-center"
          >
            {[
              { icon: Heart, label: "Meaningful Matches", color: "text-warm-500" },
              { icon: Users, label: "Community First", color: "text-sage-600" },
              { icon: Leaf, label: "Personal Growth", color: "text-olive-600" },
            ].map((item) => (
              <motion.div
                key={item.label}
                whileHover={{ y: -4, scale: 1.03 }}
                className="glass-card text-center flex flex-col p-5 rounded-2xl"
              >
                <div className="flex justify-center mb-3 flex-1 items-center">
                  <item.icon className={`h-9 w-9 ${item.color}`} />
                </div>
                <div className="text-gray-700 font-medium text-sm">{item.label}</div>
              </motion.div>
            ))}
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
