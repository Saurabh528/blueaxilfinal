import { Link, useLocation } from 'react-router-dom';
import { motion } from 'framer-motion';

interface NavLinksProps {
  className?: string;
  onClick?: () => void;
}

export default function NavLinks({ className = '', onClick }: NavLinksProps) {
  const location = useLocation();
  
  const links = [
    { path: '/', label: 'Home' },
    { path: '/about', label: 'About' },
    { path: '/services', label: 'Services' },
    { path: '/projects', label: 'Projects' },
    { path: '/gallery', label: 'Gallery' },
    { path: '/careers', label: 'Careers' },
    { path: '/contact', label: 'Contact' }
  ];

  const isActive = (path: string) => location.pathname === path;

  return (
    <div className={`${className} space-x-8`}>
      {links.map((link) => (
        <Link
          key={link.path}
          to={link.path}
          onClick={onClick}
          className={`relative text-lg font-medium transition-colors duration-200 px-3 py-2 ${
            isActive(link.path)
              ? 'text-primary-400'
              : 'text-gray-300 hover:text-primary-400'
          }`}
        >
          {link.label}
          {isActive(link.path) && (
            <motion.div
              layoutId="navbar-underline"
              className="absolute bottom-0 left-0 right-0 h-0.5 bg-gradient-to-r from-primary-400 to-accent-400"
              initial={false}
              transition={{ type: "spring", bounce: 0.2, duration: 0.6 }}
            />
          )}
        </Link>
      ))}
    </div>
  );
}