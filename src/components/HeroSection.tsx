import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import Container from './layout/Container';
import GradientButton from './ui/GradientButton';
import FadeIn from './animations/FadeIn';
import { images } from '../config/images';
import HeaderText from './layout/HeaderText';

export default function HeroSection() {
  return (
    <section className="relative min-h-screen">
      {/* Background Image with optimized loading */}
      <div className="absolute inset-0">
        <motion.img
          src={images.hero}
          alt="Construction Equipment"
          className="w-full h-full object-cover"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1 }}
          loading="eager"
        />
        {/* Gradient overlays for better text visibility */}
        <div className="absolute inset-0 bg-gradient-to-r from-dark-950/90 via-dark-950/70 to-dark-950/50" />
        <div className="absolute inset-0 bg-gradient-to-t from-dark-950 via-transparent to-transparent opacity-70" />
      </div>

      {/* Content */}
      <Container className="relative z-10 h-screen flex items-center">
        <div className="max-w-3xl">
          <FadeIn direction="left">
            <HeaderText className="text-6xl lg:text-8xl mb-6" />
            <p className="text-xl text-gray-300 mb-8 max-w-2xl">
              Leading the way in pipeline infrastructure with cutting-edge technology and unmatched expertise in construction solutions.
            </p>
            <div className="flex flex-wrap gap-4">
              <GradientButton to="/services" size="lg">
                Our Services
                <ArrowRight className="ml-2" size={20} />
              </GradientButton>
              <GradientButton to="/contact" variant="dark" size="lg">
                Contact Us
                <ArrowRight className="ml-2" size={20} />
              </GradientButton>
            </div>
          </FadeIn>
        </div>
      </Container>
    </section>
  );
}