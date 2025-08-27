import { motion } from 'framer-motion';

interface ServiceTitleProps {
  title: string;
}

export default function ServiceTitle({ title }: ServiceTitleProps) {
  return (
    <motion.h3 
      className="text-2xl font-bold mb-4 gradient-text"
      initial={{ opacity: 0, y: 10 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
    >
      {title}
    </motion.h3>
  );
}