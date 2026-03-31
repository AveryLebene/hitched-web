import React from "react";
import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import {
  Users,
  Calendar,
  MessageCircle,
  MapPin,
  Music,
  BookOpen,
  ArrowRight,
} from "lucide-react";

const Community = ({ onSignupClick }) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
        delayChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { y: 40, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        duration: 0.6,
        ease: "easeOut",
      },
    },
  };

  const activities = [
    {
      icon: Calendar,
      title: "Group Outings",
      description: "Curated events in your city — hikes, dinners, game nights — where showing up is the only requirement.",
    },
    {
      icon: MessageCircle,
      title: "Interest-Based Circles",
      description: "Join circles around what you love — cooking, fitness, books, music — and meet people who actually get you.",
    },
    {
      icon: MapPin,
      title: "Local Meetups",
      description: "Neighborhood-level gatherings that make your city feel smaller and your social circle feel bigger.",
    },
    {
      icon: Music,
      title: "Creative Nights",
      description: "Open mics, art walks, dance classes — spaces to express yourself and discover people who vibe with your energy.",
    },
    {
      icon: BookOpen,
      title: "Learning Together",
      description: "Workshops and skill-sharing sessions where growth is the goal and connection is the bonus.",
    },
    {
      icon: Users,
      title: "Friendship Matching",
      description: "Not looking for romance? That's welcome here too. We're matching people who need a friend just as much as a partner.",
    },
  ];

  return (
    <section id="community" ref={ref} className="section-padding bg-sand-100">
      <div className="container-custom">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          className="text-center mb-16"
        >
          <motion.div variants={itemVariants}>
            <span className="inline-block px-4 py-2 bg-sage-100 text-sage-700 rounded-full text-sm font-medium mb-4">
              Community & Belonging
            </span>
            <h2 className="text-4xl md:text-5xl font-serif font-bold text-gray-900 mb-6">
              You Don't Have to Do
              <br />
              Life Alone
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
              Hitched isn't just about finding "the one." It's about finding
              your people — a community that shows up for you, shares your
              passions, and reminds you that belonging is not optional, it's
              necessary.
            </p>
          </motion.div>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-16"
        >
          {activities.map((activity, index) => (
            <motion.div
              key={index}
              variants={itemVariants}
              whileHover={{ y: -4 }}
              className="bg-white rounded-2xl p-6 shadow-md hover:shadow-lg transition-all duration-300 group"
            >
              <div className="w-12 h-12 bg-sage-100 rounded-xl flex items-center justify-center mb-4 group-hover:bg-sage-200 transition-colors duration-300">
                <activity.icon className="h-6 w-6 text-sage-700" />
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">
                {activity.title}
              </h3>
              <p className="text-gray-600 leading-relaxed text-sm">
                {activity.description}
              </p>
            </motion.div>
          ))}
        </motion.div>

        <motion.div
          variants={itemVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          className="bg-sage-700 rounded-3xl p-8 md:p-12 text-white text-center"
        >
          <div className="max-w-3xl mx-auto">
            <h3 className="text-3xl md:text-4xl font-serif font-bold mb-4">
              A Place Where You're Seen
            </h3>
            <p className="text-lg opacity-90 mb-8 leading-relaxed">
              We're building community activities, local events, and friendship
              circles from the ground up. The more people who join early, the
              richer this community becomes. Your interests, your city, your
              people — all in one place.
            </p>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={onSignupClick}
              className="bg-white text-sage-800 font-semibold px-8 py-4 rounded-md hover:bg-gray-100 transition-colors duration-300 inline-flex items-center gap-2 group"
            >
              Be Part of the Community
              <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform duration-300" />
            </motion.button>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Community;
