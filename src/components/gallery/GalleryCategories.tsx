import { motion } from 'framer-motion';
import FadeIn from '../animations/FadeIn';

interface GalleryCategoriesProps {
  categories: string[];
  selectedCategory: string;
  onSelectCategory: (category: string) => void;
}

export default function GalleryCategories({ 
  categories, 
  selectedCategory, 
  onSelectCategory 
}: GalleryCategoriesProps) {
  return (
    <div className="flex flex-wrap justify-center gap-4 mb-12">
      {categories.map((category, index) => (
        <FadeIn key={category} delay={index * 0.1}>
          <button
            onClick={() => onSelectCategory(category)}
            className={`px-6 py-2 rounded-full transition-all duration-300 ${
              selectedCategory === category
                ? 'bg-primary-500 text-white'
                : 'bg-dark-800 text-gray-300 hover:bg-primary-500/20'
            }`}
          >
            {category}
          </button>
        </FadeIn>
      ))}
    </div>
  );
}