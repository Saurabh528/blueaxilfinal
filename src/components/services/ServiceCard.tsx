import { motion } from 'framer-motion';
import GlassCard from '../ui/GlassCard';
import ServiceImage from './ServiceImage';
import ServiceContent from './ServiceContent';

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
        <ServiceImage src={image} alt={title} />
        <ServiceContent title={title} description={description} />
      </GlassCard>
    </motion.div>
  );
}