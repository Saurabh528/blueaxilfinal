import { motion } from 'framer-motion';
import NavLinks from './NavLinks';

interface MobileMenuProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function MobileMenu({ isOpen, onClose }: MobileMenuProps) {
  if (!isOpen) return null;

  return (
    <motion.div
      initial={{ opacity: 0, y: -10 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -10 }}
      className="md:hidden bg-dark-900/95 backdrop-blur-lg"
    >
      <div className="px-2 pt-2 pb-3">
        <NavLinks 
          className="flex flex-col space-x-0 space-y-2" 
          onClick={onClose}
        />
      </div>
    </motion.div>
  );
}