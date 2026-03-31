import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useForm } from "react-hook-form";
import { X, Mail, User, AlertCircle, Heart, Phone } from "lucide-react";
import { submitWaitlistSignup } from "../lib/submissions";

const SignupModal = ({ onClose, tier }) => {
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm();

  const interestLabels = {
    dating: "Finding a meaningful partner",
    community: "The community & friendships",
    wellness: "Therapy & personal growth",
    restaurants: "Restaurant partnerships",
    all: "All of it!",
  };

  const onSubmit = async (data) => {
    setIsLoading(true);
    setError("");

    try {
      await submitWaitlistSignup({
        fullName: data.fullName,
        email: data.email,
        phone: data.phone?.trim() || null,
        tier: tier || "General",
        interest: interestLabels[data.interest] || null,
      });
      setSuccess(true);
    } catch (err) {
      setError(
        err?.message ||
          "Something went wrong. Please try again."
      );
    } finally {
      setIsLoading(false);
    }
  };

  const backdropVariants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1 },
    exit: { opacity: 0 },
  };

  const modalVariants = {
    hidden: { opacity: 0, scale: 0.8, y: 50 },
    visible: {
      opacity: 1,
      scale: 1,
      y: 0,
      transition: { type: "spring", damping: 25, stiffness: 300 },
    },
    exit: { opacity: 0, scale: 0.8, y: 50, transition: { duration: 0.2 } },
  };

  if (success) {
    return (
      <AnimatePresence>
        <motion.div
          variants={backdropVariants}
          initial="hidden"
          animate="visible"
          exit="exit"
          className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4"
          onClick={onClose}
        >
          <motion.div
            variants={modalVariants}
            initial="hidden"
            animate="visible"
            exit="exit"
            onClick={(e) => e.stopPropagation()}
            className="bg-white rounded-3xl shadow-2xl w-full max-w-md p-8 text-center"
          >
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: 0.2, type: "spring", damping: 10 }}
              className="w-16 h-16 bg-sage-100 rounded-full flex items-center justify-center mx-auto mb-4"
            >
              <Heart className="h-8 w-8 text-sage-600" />
            </motion.div>
            <h2 className="text-2xl font-bold text-gray-900 mb-2">
              You're In!
            </h2>
            <p className="text-gray-600 mb-6">
              Welcome to the founding community of Hitched
              {tier ? ` (${tier} Tier)` : ""}. We'll keep you posted on our
              progress and let you know the moment we launch.
            </p>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={onClose}
              className="btn-primary rounded-md"
            >
              Can't Wait
            </motion.button>
          </motion.div>
        </motion.div>
      </AnimatePresence>
    );
  }

  return (
    <AnimatePresence>
      <motion.div
        variants={backdropVariants}
        initial="hidden"
        animate="visible"
        exit="exit"
        className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4"
        onClick={onClose}
      >
        <motion.div
          variants={modalVariants}
          initial="hidden"
          animate="visible"
          exit="exit"
          onClick={(e) => e.stopPropagation()}
          className="bg-white rounded-3xl shadow-2xl w-full max-w-md relative max-h-[90vh] overflow-y-auto"
        >
          <motion.button
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            onClick={onClose}
            className="absolute top-4 right-4 p-2 rounded-full hover:bg-gray-100 transition-colors duration-300 z-10"
          >
            <X className="h-5 w-5 text-gray-500" />
          </motion.button>

          <div className="px-8 pt-8 pb-8">
            <div className="text-center mb-6">
              <h2 className="text-3xl font-serif font-bold text-gray-900 mb-2">
                Join the Founding Community
              </h2>
              <p className="text-gray-600">
                {tier
                  ? `You're signing up for the ${tier} Tier waitlist. Leave your details and we'll reserve your spot.`
                  : "Be among the first to experience Hitched. Leave your details and help us build something real."}
              </p>
            </div>

            {tier && (
              <div className="mb-5 p-3 bg-sage-50 border border-sage-200 rounded-lg text-center">
                <span className="text-sm font-medium text-sage-800">
                  Selected Tier: {tier}
                </span>
              </div>
            )}

            {error && (
              <motion.div
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                className="mb-4 p-3 bg-red-100 border border-red-200 rounded-lg flex items-center space-x-2"
              >
                <AlertCircle className="h-4 w-4 text-red-600 flex-shrink-0" />
                <span className="text-red-800 text-sm">{error}</span>
              </motion.div>
            )}

            <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
              <div>
                <label
                  htmlFor="fullName"
                  className="block text-sm font-medium text-gray-700 mb-2"
                >
                  Full Name *
                </label>
                <div className="relative">
                  <User className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
                  <input
                    type="text"
                    id="fullName"
                    {...register("fullName", {
                      required: "Your name is required",
                      minLength: {
                        value: 2,
                        message: "Name must be at least 2 characters",
                      },
                    })}
                    className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-sage-500 focus:border-transparent transition-all duration-300"
                    placeholder="What should we call you?"
                  />
                </div>
                {errors.fullName && (
                  <p className="mt-1 text-sm text-red-600">
                    {errors.fullName.message}
                  </p>
                )}
              </div>

              <div>
                <label
                  htmlFor="signup-email"
                  className="block text-sm font-medium text-gray-700 mb-2"
                >
                  Email Address *
                </label>
                <div className="relative">
                  <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
                  <input
                    type="email"
                    id="signup-email"
                    {...register("email", {
                      required: "Email is required",
                      pattern: {
                        value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
                        message: "Please enter a valid email address",
                      },
                    })}
                    className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-sage-500 focus:border-transparent transition-all duration-300"
                    placeholder="Where can we reach you?"
                  />
                </div>
                {errors.email && (
                  <p className="mt-1 text-sm text-red-600">
                    {errors.email.message}
                  </p>
                )}
              </div>

              <div>
                <label
                  htmlFor="phone"
                  className="block text-sm font-medium text-gray-700 mb-2"
                >
                  Phone Number
                </label>
                <div className="relative">
                  <Phone className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
                  <input
                    type="tel"
                    id="phone"
                    {...register("phone", {
                      pattern: {
                        value: /^[\d\s+()-]{7,20}$/,
                        message: "Please enter a valid phone number",
                      },
                    })}
                    className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-sage-500 focus:border-transparent transition-all duration-300"
                    placeholder="Optional, but helpful"
                  />
                </div>
                {errors.phone && (
                  <p className="mt-1 text-sm text-red-600">
                    {errors.phone.message}
                  </p>
                )}
              </div>

              <div>
                <label
                  htmlFor="interest"
                  className="block text-sm font-medium text-gray-700 mb-2"
                >
                  What excites you most about Hitched?
                </label>
                <select
                  id="interest"
                  {...register("interest")}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-sage-500 focus:border-transparent transition-all duration-300 text-gray-700"
                >
                  <option value="">Select one (optional)</option>
                  <option value="dating">Finding a meaningful partner</option>
                  <option value="community">The community & friendships</option>
                  <option value="wellness">Therapy & personal growth</option>
                  <option value="restaurants">Restaurant partnerships</option>
                  <option value="all">All of it!</option>
                </select>
              </div>

              <div className="flex items-start pt-2">
                <input
                  type="checkbox"
                  id="terms"
                  {...register("terms", {
                    required: "Please accept to continue",
                  })}
                  className="h-4 w-4 text-sage-600 focus:ring-sage-500 border-gray-300 rounded mt-1"
                />
                <label htmlFor="terms" className="ml-2 text-sm text-gray-600">
                  I agree to receive updates about Hitched and accept the{" "}
                  <span className="text-sage-700 font-medium">
                    Privacy Policy
                  </span>
                </label>
              </div>
              {errors.terms && (
                <p className="text-sm text-red-600">{errors.terms.message}</p>
              )}

              <motion.button
                type="submit"
                disabled={isLoading}
                whileHover={{ scale: isLoading ? 1 : 1.02 }}
                whileTap={{ scale: isLoading ? 1 : 0.98 }}
                className={`w-full py-3.5 px-6 rounded-lg font-medium transition-all duration-300 ${
                  isLoading
                    ? "bg-gray-400 cursor-not-allowed"
                    : "btn-gradient"
                } text-white`}
              >
                {isLoading ? (
                  <div className="flex items-center justify-center space-x-2">
                    <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                    <span>Joining...</span>
                  </div>
                ) : (
                  `Join the Waitlist${tier ? ` — ${tier}` : ""}`
                )}
              </motion.button>
            </form>

            <p className="text-center text-xs text-gray-400 mt-4">
              No spam, ever. Just updates on when Hitched goes live.
            </p>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
};

export default SignupModal;
