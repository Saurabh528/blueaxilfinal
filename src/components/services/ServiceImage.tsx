import { motion } from 'framer-motion';
import ImageLoader from '../ImageLoader';
import ServiceImageOverlay from './ServiceImageOverlay';

interface ServiceImageProps {
  src: string;
  alt: string;
}

export default function ServiceImage({ src, alt }: ServiceImageProps) {
  return (
    <div className="relative h-64 overflow-hidden">
      <motion.div
        initial={{ scale: 1.1 }}
        whileHover={{ scale: 1.05 }}
        transition={{ duration: 0.4 }}
      >
        <ImageLoader
          src={src}
          alt={alt}
          className="w-full h-full object-cover"
        />
      </motion.div>
      <ServiceImageOverlay />
    </div>
  );
}