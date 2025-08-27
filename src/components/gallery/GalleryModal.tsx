import { X } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import GlassCard from '../ui/GlassCard';
import ImageLoader from '../ImageLoader';
import { GalleryImage } from '../../types';

interface GalleryModalProps {
  image: GalleryImage | null;
  onClose: () => void;
}

export default function GalleryModal({ image, onClose }: GalleryModalProps) {
  if (!image) return null;

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-dark-950/90 backdrop-blur-lg"
        onClick={onClose}
      >
        <motion.div
          initial={{ scale: 0.9 }}
          animate={{ scale: 1 }}
          exit={{ scale: 0.9 }}
          className="relative max-w-4xl w-full"
          onClick={e => e.stopPropagation()}
        >
          <button
            onClick={onClose}
            className="absolute -top-12 right-0 text-white hover:text-primary-400 transition-colors"
          >
            <X className="w-8 h-8" />
          </button>
          <GlassCard gradient className="overflow-hidden">
            <ImageLoader
              src={image.image}
              alt={image.title}
              className="w-full h-auto"
            />
            <div className="p-6">
              <h3 className="text-2xl font-bold text-white mb-2">{image.title}</h3>
              <p className="text-gray-300">{image.description}</p>
            </div>
          </GlassCard>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}