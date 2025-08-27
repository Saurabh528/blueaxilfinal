import { ZoomIn } from 'lucide-react';
import GlassCard from '../ui/GlassCard';
import ImageLoader from '../ImageLoader';
import { GalleryImage } from '../../types';

interface GalleryItemProps {
  image: GalleryImage;
  onClick: () => void;
}

export default function GalleryItem({ image, onClick }: GalleryItemProps) {
  return (
    <GlassCard
      className="cursor-pointer overflow-hidden group"
      onClick={onClick}
    >
      <div className="relative h-64">
        <ImageLoader
          src={image.image}
          alt={image.title}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-dark-950 via-dark-950/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
          <div className="absolute bottom-0 left-0 p-6">
            <h3 className="text-xl font-bold text-white mb-2">{image.title}</h3>
            <p className="text-gray-300">{image.description}</p>
          </div>
          <div className="absolute top-4 right-4">
            <ZoomIn className="w-6 h-6 text-white" />
          </div>
        </div>
      </div>
    </GlassCard>
  );
}