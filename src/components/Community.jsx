import React from "react";
import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import {
  Timer,
  Utensils,
  Mountain,
  Palette,
  BookOpen,
  Users,
  Music,
  HeartHandshake,
  MapPin,
  ArrowRight,
} from "lucide-react";

const Community = ({ onSignupClick }) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  const fade = {
    hidden: { opacity: 0, y: 40 },
    visible: (i = 0) => ({
      opacity: 1,
      y: 0,
      transition: { duration: 0.6, ease: "easeOut", delay: i * 0.08 },
    }),
  };

  const events = [
    {
      icon: Timer,
      title: "Speed Dating Nights",
      description: "Timed rotations, guided questions, zero awkwardness. Meet 8-12 people in one evening. Our hosts keep it fun, structured, and full of good energy.",
      tag: "Most Popular",
      tagColor: "bg-warm-100 text-warm-700",
    },
    {
      icon: Utensils,
      title: "Foodie Mixers",
      description: "Themed dinner parties at partner restaurants. Come for the food, stay for the company. Cooking classes where you prep a meal together and eat what you make.",
      tag: "New",
      tagColor: "bg-sage-100 text-sage-700",
    },
    {
      icon: Mountain,
      title: "Adventure Groups",
      description: "Hiking, beach days, weekend trips. Get out of the DMs and into the real world. Bond over shared experiences, not just shared screens.",
      tag: null,
    },
    {
      icon: Music,
      title: "Creative & Culture Nights",
      description: "Open mics, art walks, vinyl listening sessions, poetry slams. Spaces where self-expression is the vibe and connection is the bonus.",
      tag: null,
    },
    {
      icon: HeartHandshake,
      title: "Volunteer Together",
      description: "Meet people while making a difference. Community clean-ups, charity cook-offs, mentoring programs. Connection through shared purpose.",
      tag: "Impact",
      tagColor: "bg-olive-100 text-olive-700",
    },
    {
      icon: BookOpen,
      title: "Book Club & Learning",
      description: "Monthly reads, skill-sharing workshops, language exchanges. Grow your mind and your circle at the same time.",
      tag: null,
    },
    {
      icon: MapPin,
      title: "Neighborhood Socials",
      description: "Rooftop sunsets, brunch crawls, game nights at local spots. Make your city feel smaller and your social life feel bigger.",
      tag: null,
    },
    {
      icon: Users,
      title: "Friendship Matching",
      description: "Not everyone's here for romance — and that's welcome. We match people who need a good friend just as much as a partner.",
      tag: null,
    },
    {
      icon: Palette,
      title: "Themed Mixers",
      description: "90s night, karaoke battles, trivia showdowns, costume socials. A different vibe every time so there's always a reason to come back.",
      tag: "Fun",
      tagColor: "bg-warm-100 text-warm-700",
    },
  ];

  return (
    <section id="community" ref={ref} className="bg-sand-100">
      <div className="section-padding">
        <div className="container-custom">
          <motion.div
            variants={fade}
            initial="hidden"
            animate={isInView ? "visible" : "hidden"}
            className="text-center mb-16"
          >
            <span className="inline-block px-4 py-2 bg-sage-100 text-sage-700 rounded-full text-sm font-medium mb-6">
              Events & Community
            </span>
            <h2 className="text-4xl md:text-5xl font-serif font-bold text-gray-900 mb-6">
              You Don't Have to Do{" "}
              <span className="text-gradient">Life Alone</span>
            </h2>
            <p className="text-lg md:text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
              From speed dating nights to volunteer mornings, Hitched is
              building a calendar full of reasons to show up, meet people, and
              feel like you belong somewhere.
            </p>
          </motion.div>

          {/* Speed Dating Feature Highlight */}
          <motion.div
            variants={fade}
            initial="hidden"
            animate={isInView ? "visible" : "hidden"}
            className="bg-olive-900 rounded-3xl p-8 md:p-12 text-white mb-16"
          >
            <div className="flex flex-col lg:flex-row items-center gap-8">
              <div className="flex-1">
                <div className="inline-flex items-center gap-2 bg-white/10 rounded-full px-4 py-1.5 mb-5">
                  <Timer className="h-4 w-4" />
                  <span className="text-sm font-medium">Flagship Event</span>
                </div>
                <h3 className="text-3xl md:text-4xl font-serif font-bold mb-4">
                  Speed Dating, Reimagined
                </h3>
                <p className="text-white/85 text-lg leading-relaxed mb-6">
                  Forget everything you think you know about speed dating.
                  Ours are curated, hosted by real people, and designed to spark
                  genuine conversation — not rehearsed elevator pitches.
                </p>
                <div className="grid grid-cols-2 gap-4 mb-8">
                  {[
                    { stat: "8-12", label: "People per event" },
                    { stat: "5 min", label: "Per rotation" },
                    { stat: "Hosted", label: "By real humans" },
                    { stat: "Monthly", label: "In your city" },
                  ].map((s) => (
                    <div key={s.label} className="bg-white/10 rounded-xl p-4">
                      <div className="text-2xl font-bold">{s.stat}</div>
                      <div className="text-sm text-white/70">{s.label}</div>
                    </div>
                  ))}
                </div>
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={onSignupClick}
                  className="bg-white text-olive-900 font-semibold px-7 py-3.5 rounded-lg hover:bg-gray-100 transition-colors duration-300 inline-flex items-center gap-2 group"
                >
                  Get Early Access to Events
                  <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform duration-300" />
                </motion.button>
              </div>
              <div className="flex-1 flex justify-center">
                <div className="relative w-72 h-72 md:w-80 md:h-80">
                  <motion.div
                    animate={{ rotate: 360 }}
                    transition={{ duration: 40, repeat: Infinity, ease: "linear" }}
                    className="absolute inset-0 rounded-full border-2 border-dashed border-white/20"
                  />
                  <motion.div
                    animate={{ rotate: -360 }}
                    transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
                    className="absolute inset-4 rounded-full border border-dashed border-white/15"
                  />
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="text-center">
                      <Timer className="h-16 w-16 mx-auto mb-3 text-sage-300" />
                      <p className="text-xl font-serif font-bold">Speed Dating</p>
                      <p className="text-sm text-white/60">Reimagined</p>
                    </div>
                  </div>
                  {[0, 1, 2, 3, 4, 5].map((i) => (
                    <motion.div
                      key={i}
                      animate={{
                        scale: [1, 1.2, 1],
                        opacity: [0.5, 1, 0.5],
                      }}
                      transition={{
                        duration: 2,
                        repeat: Infinity,
                        delay: i * 0.4,
                      }}
                      className="absolute w-3 h-3 bg-sage-400 rounded-full"
                      style={{
                        top: `${50 + 42 * Math.sin((i * Math.PI * 2) / 6)}%`,
                        left: `${50 + 42 * Math.cos((i * Math.PI * 2) / 6)}%`,
                        transform: "translate(-50%, -50%)",
                      }}
                    />
                  ))}
                </div>
              </div>
            </div>
          </motion.div>

          {/* Events Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {events.map((event, i) => (
              <motion.div
                key={event.title}
                variants={fade}
                custom={i}
                initial="hidden"
                animate={isInView ? "visible" : "hidden"}
                whileHover={{ y: -4 }}
                className="bg-white/70 backdrop-blur-sm rounded-2xl p-6 border border-gray-100 hover:shadow-lg transition-all duration-300 group"
              >
                <div className="flex items-start justify-between mb-4">
                  <div className="w-11 h-11 bg-sage-100 rounded-xl flex items-center justify-center group-hover:bg-sage-200 transition-colors duration-300">
                    <event.icon className="h-5 w-5 text-sage-700" />
                  </div>
                  {event.tag && (
                    <span className={`text-[11px] font-semibold px-2.5 py-1 rounded-full ${event.tagColor}`}>
                      {event.tag}
                    </span>
                  )}
                </div>
                <h3 className="text-lg font-semibold text-gray-900 mb-2">
                  {event.title}
                </h3>
                <p className="text-gray-600 leading-relaxed text-sm">
                  {event.description}
                </p>
              </motion.div>
            ))}
          </div>

          {/* Bottom CTA */}
          <motion.div
            variants={fade}
            initial="hidden"
            animate={isInView ? "visible" : "hidden"}
            className="text-center mt-16 hidden"
          >
            <div className="inline-block p-8 md:p-10 bg-sage-700 rounded-3xl text-white max-w-2xl">
              <h3 className="text-2xl md:text-3xl font-serif font-bold mb-3">
                A Place Where You're Seen
              </h3>
              <p className="text-white/80 mb-6 leading-relaxed">
                The more people who join early, the richer these events become.
                Your interests, your city, your people, all in one place.
              </p>
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={onSignupClick}
                className="bg-white text-sage-800 font-semibold px-7 py-3.5 rounded-lg hover:bg-gray-100 transition-colors duration-300 inline-flex items-center gap-2 group"
              >
                Be Part of the Community
                <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform duration-300" />
              </motion.button>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Community;
