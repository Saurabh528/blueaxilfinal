import { motion } from 'framer-motion';

export default function ServiceImageOverlay() {
  return (
    <motion.div
      className="absolute inset-0 bg-gradient-to-t from-dark-950 via-dark-950/50 to-transparent"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.3 }}
    />
  );
}