import { motion } from 'framer-motion';

interface HeaderTextProps {
  className?: string;
}

export default function HeaderText({ className = '' }: HeaderTextProps) {
  return (
    <motion.div 
      className={`font-bold tracking-wider ${className}`}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
    >
      <span className="text-primary-400">BLUE</span>
      <span className="text-white ml-2">AXIL</span>
    </motion.div>
  );
}