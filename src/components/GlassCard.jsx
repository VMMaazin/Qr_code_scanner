import { motion } from "framer-motion";

const GlassCard = ({ children, className = "", delay = 0 }) => (
  <motion.section 
    initial={{ opacity: 0, y: 20 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.5, delay, type: "spring", stiffness: 100 }}
    className={`bg-card backdrop-blur-xl border border-line rounded-2xl p-6 shadow-2xl ${className}`}
  >
    {children}
  </motion.section>
);

export default GlassCard;
