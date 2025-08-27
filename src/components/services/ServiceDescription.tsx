import { motion } from 'framer-motion';

interface ServiceDescriptionProps {
  description: string;
}

export default function ServiceDescription({ description }: ServiceDescriptionProps) {
  return (
    <motion.p 
      className="text-gray-300"
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      transition={{ duration: 0.3, delay: 0.1 }}
    >
      {description}
    </motion.p>
  );
}