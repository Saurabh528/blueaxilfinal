import { motion } from 'framer-motion';
import GalleryItem from './GalleryItem';
import FadeIn from '../animations/FadeIn';
import { GalleryImage } from '../../types';

interface GalleryGridProps {
  images: GalleryImage[];
  onImageClick: (image: GalleryImage) => void;
}

export default function GalleryGrid({ images, onImageClick }: GalleryGridProps) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
      {images.map((image, index) => (
        <FadeIn key={image.id} delay={index * 0.1}>
          <GalleryItem image={image} onClick={() => onImageClick(image)} />
        </FadeIn>
      ))}
    </div>
  );
}