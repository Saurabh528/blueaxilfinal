import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import { motion } from 'framer-motion';
import Container from './layout/Container';
import HeaderText from './layout/HeaderText';
import NavLinks from './navigation/NavLinks';
import MobileMenu from './navigation/MobileMenu';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="fixed w-full z-50 bg-dark-950/95 backdrop-blur-lg border-b border-dark-800">
      <Container>
        <div className="flex justify-between h-28">
          {/* Header Text with Logo */}
          <Link to="/" className="flex items-center space-x-3">
            <motion.img
              src="/blueaxil_logo.png"
              alt="Blue Axil Logo"
              className="h-20 w-auto"
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5 }}
            />
            <HeaderText className="text-2xl" />
          </Link>

          {/* Desktop Navigation */}
          <NavLinks className="hidden md:flex items-center" />

          {/* Mobile Menu Button */}
          <div className="md:hidden flex items-center">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="text-gray-300 hover:text-primary-400 focus:outline-none"
            >
              {isOpen ? (
                <X className="h-6 w-6" />
              ) : (
                <Menu className="h-6 w-6" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile Navigation Menu */}
        <MobileMenu isOpen={isOpen} onClose={() => setIsOpen(false)} />
      </Container>
    </nav>
  );
}