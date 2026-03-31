import { motion, AnimatePresence } from "framer-motion";
import { Clock } from "lucide-react";

const ComingSoon = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 bg-black/40 backdrop-blur-sm z-50 flex items-center justify-center p-4"
        onClick={onClose}
      >
        <motion.div
          initial={{ opacity: 0, scale: 0.85, y: 30 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.85, y: 30 }}
          transition={{ type: "spring", damping: 25, stiffness: 300 }}
          onClick={(e) => e.stopPropagation()}
          className="bg-white rounded-3xl shadow-2xl w-full max-w-sm p-8 text-center"
        >
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: 0.15, type: "spring", damping: 12 }}
            className="w-16 h-16 bg-warm-100 rounded-full flex items-center justify-center mx-auto mb-5"
          >
            <Clock className="h-8 w-8 text-warm-600" />
          </motion.div>
          <h3 className="text-2xl font-serif font-bold text-gray-900 mb-2">
            Coming Soon
          </h3>
          <p className="text-gray-600 mb-6 leading-relaxed">
            We're still building this page. Join the waitlist and we'll
            let you know when it's ready.
          </p>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={onClose}
            className="btn-primary rounded-md px-6 py-3"
          >
            Got It
          </motion.button>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
};

export default ComingSoon;
