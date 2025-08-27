import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { images } from '../../config/images';
import ImageLoader from '../ImageLoader';
import HeaderText from './HeaderText';

interface LogoProps {
  className?: string;
}

export default function Logo({ className = '' }: LogoProps) {
  return (
    <motion.div 
      className={`flex-shrink-0 flex items-center gap-4 ${className}`}
      whileHover={{ scale: 1.02 }}
      transition={{ duration: 0.2 }}
    >
      <Link to="/" className="flex items-center gap-4">
        <ImageLoader 
          src={images.logo}
          alt="Blue Axil Logo" 
          className="h-16 w-auto object-contain"
        />
        <HeaderText className="text-2xl hidden md:block" />
      </Link>
    </motion.div>
  );
}