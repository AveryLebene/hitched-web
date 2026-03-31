import React, { useRef } from "react";
import { motion, useInView } from "framer-motion";
import {
  Crown,
  Calendar,
  Gift,
  Smartphone,
  Sparkles,
  ArrowRight,
  CheckCircle,
  UtensilsCrossed,
  Users,
  Stethoscope,
  Handshake,
} from "lucide-react";

const Features = () => {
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

  const premiumFeatures = [
    {
      icon: Crown,
      title: "Gold Tier Matching",
      description:
        [
          "Thoughtful daily introductions (not endless swiping).",
          "Access to dating guidance and conversation support.",
          "Restaurant order pool access (partner drops include 4+ menu items).",
        ],
      price: "Available soon",
      popular: false,
    },
    {
      icon: Calendar,
      title: "Silver Tier Matching",
      description: [
        "Thoughtful daily introductions (not endless swiping).",
        "Access to curated community activities and mixers in your area.",
        "Access to dating guidance and conversation support.",
        "Restaurant order pool access (partner drops include 4+ menu items).",
      ],
      price: "Available soon",
      popular: false,
    },
    {
      icon: Gift,
      title: "Platinum Tier Matching",
      description:
        [
          "Thoughtful daily introductions (not endless swiping).",
          "Access to curated community activities and mixers in your area.",
          "Access to dating guidance and conversation support.",
          "Restaurant order pool access (partner drops include 4+ menu items).",
        ],
      price: "Available soon",
      popular: false,
    },
  ];

  const communityFeatures = [
    {
      icon: UtensilsCrossed,
      title: "Restaurant order pool",
      description:
        "Partner restaurants can invite repeat orders into an opt-in pool—leave your details and get paired with someone who ordered the same thing. Each pool features 4+ menu items, so it stays varied and fun.",
    },
    {
      icon: Handshake,
      title: "Restaurant partnerships",
      description:
        "We’re building partnerships that respect privacy, consent, and vibe—creating gentle opportunities to meet without pressure.",
    },
    {
      icon: Users,
      title: "Friends + community circles",
      description:
        "Not everyone is looking for romance right away. Join interest-based circles, group chats, and activities to find friends and community.",
    },
    {
      icon: Stethoscope,
      title: "Therapist-led rooms (optional)",
      description:
        "Planned therapist chat rooms and optional weekly group sessions to help you grow—so you can attract and sustain healthier relationships.",
    },
  ];

  const comingSoonFeatures = [
    "Advanced AI Conversation Starters",
    "Video Dating Integration",
    "Therapist-led group sessions (optional)",
    "Relationship Milestone Tracking",
    "Social Media Integration",
  ];

  return (
    <section id="features" ref={ref} className="section-padding bg-sand">
      <div className="container-custom">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          className="text-center mb-16"
        >
          <motion.div variants={itemVariants} className="mb-6">
            <span className="inline-block px-4 py-2 bg-secondary-100 text-secondary-600 rounded-full text-sm font-medium mb-4">
              Premium Features
            </span>
            <h2 className="text-4xl md:text-5xl font-serif font-bold text-gray-900 mb-6">
              Features we’re building (with you)
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
              Hitched is in active build—these are the core pieces we’re
              designing to create a stronger dating pool and a real community.
            </p>
          </motion.div>
        </motion.div>

        {/* Premium Features Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-20"
        >
          {premiumFeatures.map((feature) => (
            <motion.div
              key={feature.title}
              variants={itemVariants}
              whileHover={{
                scale: 1.05,
                y: -10,
                transition: { duration: 0.3 },
              }}
              className={`card p-8 relative group cursor-pointer ${
                feature.popular ? "ring-2 ring-primary-500" : ""
              }`}
            >
              {feature.popular && (
                <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                  <span className="bg-primary-900 text-white px-4 py-2 rounded-full text-sm font-medium">
                    Most Popular
                  </span>
                </div>
              )}

              <div className="text-center mb-6">
                <motion.div
                  whileHover={{ rotate: 360, scale: 1.1 }}
                  transition={{ duration: 0.6 }}
                  className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-primary-900 mb-4 mx-auto"
                >
                  <feature.icon className="h-8 w-8 text-white" />
                </motion.div>

                <h3 className="text-xl font-semibold text-gray-900 mb-2 group-hover:text-primary-600 transition-colors duration-300">
                  {feature.title}
                </h3>
              </div>

      
              <ul className="text-gray-600 leading-relaxed  mb-6">
                {feature.description.map((item) => (
                  <li key={item} className="list-disc list-outside">
                    {item}
                  </li>
                ))}
              </ul>

              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className={`w-full py-3 px-6 rounded-full font-medium transition-all duration-300 ${
                  feature.popular
                    ? "bg-primary-900 text-white hover:shadow-lg"
                    : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                }`}
              >
                Coming Soon
              </motion.button>
            </motion.div>
          ))}
        </motion.div>

        {/* Community + Partnerships */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          className="mb-20"
        >
          <motion.div variants={itemVariants} className="text-center mb-12">
            <span className="inline-block px-4 py-2 bg-accent-100 text-accent-600 rounded-full text-sm font-medium mb-4">
              Community & Partnerships
            </span>
            <h3 className="text-3xl md:text-4xl font-serif font-bold text-gray-900 mb-4">
              More than dating
            </h3>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto leading-relaxed">
              We’re building spaces to meet in real life, find friends, and get
              support—so connection isn’t left to chance or algorithms alone.
            </p>
          </motion.div>

          <motion.div
            variants={containerVariants}
            className="grid grid-cols-1 md:grid-cols-2 gap-8"
          >
            {communityFeatures.map((feature) => (
              <motion.div
                key={feature.title}
                variants={itemVariants}
                whileHover={{ scale: 1.03, y: -6, transition: { duration: 0.3 } }}
                className="card p-8"
              >
                <div className="flex items-start gap-4">
                  <div className="inline-flex items-center justify-center w-14 h-14 rounded-2xl bg-primary-900 flex-shrink-0">
                    <feature.icon className="h-7 w-7 text-white" />
                  </div>
                  <div>
                    <h4 className="text-xl font-semibold text-gray-900 mb-2">
                      {feature.title}
                    </h4>
                    <p className="text-gray-600 leading-relaxed">
                      {feature.description}
                    </p>
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </motion.div>

        {/* Coming Soon Section */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          className="bg-primary-50 rounded-3xl p-8 md:p-12"
        >
          <motion.div
            variants={itemVariants}
            className="flex flex-col lg:flex-row items-center gap-8"
          >
            <div className="flex-1 text-center lg:text-left">
              <div className="flex items-center justify-center lg:justify-start mb-4">
                <Smartphone className="h-8 w-8 text-primary-500 mr-3" />
                <h3 className="text-2xl font-bold text-gray-900">
                  Hitched Mobile App
                </h3>
                <motion.div
                  animate={{ scale: [1, 1.2, 1] }}
                  transition={{ duration: 2, repeat: Infinity }}
                  className="ml-3"
                >
                  <Sparkles className="h-6 w-6 text-accent-500" />
                </motion.div>
              </div>

              <p className="text-gray-600 mb-6 text-lg">
                The future of dating is coming to your pocket. Our mobile app
                will bring all premium features to your fingertips with enhanced
                user experience.
              </p>

              <div className="space-y-3 mb-6">
                {comingSoonFeatures.map((feature, index) => (
                  <motion.div
                    key={feature}
                    initial={{ opacity: 0, x: -20 }}
                    animate={isInView ? { opacity: 1, x: 0 } : {}}
                    transition={{ delay: index * 0.1 }}
                    className="flex items-center"
                  >
                    <CheckCircle className="h-5 w-5 text-green-500 mr-3 flex-shrink-0" />
                    <span className="text-gray-700">{feature}</span>
                  </motion.div>
                ))}
              </div>

              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="btn-secondary flex items-center space-x-2 group"
              >
                <span>Get early access</span>
                <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform duration-300" />
              </motion.button>
            </div>

            <div className="flex-1 flex justify-center">
              <motion.div
                whileHover={{ scale: 1.05, rotate: 5 }}
                className="relative"
              >
                <div className="w-64 h-96 bg-gray-900 rounded-3xl shadow-2xl flex items-center justify-center">
                  <div className="text-center text-white">
                    <Smartphone className="h-16 w-16 mx-auto mb-4 opacity-50" />
                    <p className="text-sm opacity-75">Coming Soon</p>
                  </div>
                </div>
                <motion.div
                  animate={{
                    scale: [1, 1.1, 1],
                    opacity: [0.5, 1, 0.5],
                  }}
                  transition={{ duration: 2, repeat: Infinity }}
                  className="absolute -top-4 -right-4 w-8 h-8 bg-accent-500 rounded-full flex items-center justify-center"
                >
                  <Sparkles className="h-4 w-4 text-white" />
                </motion.div>
              </motion.div>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default Features;
