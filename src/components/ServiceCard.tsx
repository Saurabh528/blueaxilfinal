import { motion } from 'framer-motion';
import { LucideIcon } from 'lucide-react';
import ImageLoader from './ImageLoader';
import GlassCard from './ui/GlassCard';

interface ServiceCardProps {
  title: string;
  description: string;
  image: string;
  index: number;
}

export default function ServiceCard({ title, description, image, index }: ServiceCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      viewport={{ once: true }}
    >
      <GlassCard gradient className="h-full overflow-hidden">
        <div className="relative h-64">
          <ImageLoader
            src={image}
            alt={title}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-dark-950 via-dark-950/50 to-transparent" />
        </div>
        <div className="p-6">
          <h3 className="text-2xl font-bold mb-4 gradient-text">
            {title}
          </h3>
          <p className="text-gray-300">
            {description}
          </p>
        </div>
      </GlassCard>
    </motion.div>
  );
}