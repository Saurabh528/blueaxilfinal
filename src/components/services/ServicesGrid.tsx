import { services } from '../../data/services';
import ServiceCard from './ServiceCard';
import Container from '../layout/Container';
import FadeIn from '../animations/FadeIn';

export default function ServicesGrid() {
  return (
    <section className="py-20 relative overflow-hidden">
      <Container>
        <FadeIn className="text-center mb-12">
          <h2 className="text-3xl font-bold mb-4">
            <span className="gradient-text">Our Services</span>
          </h2>
          <p className="text-gray-300 max-w-2xl mx-auto">
            Comprehensive pipeline and infrastructure solutions tailored to your needs
          </p>
        </FadeIn>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {services.map((service, index) => (
            <ServiceCard
              key={service.id}
              title={service.title}
              description={service.description}
              image={service.image}
              index={index}
            />
          ))}
        </div>
      </Container>

      {/* Decorative Elements */}
      <div className="absolute -bottom-10 left-1/2 -translate-x-1/2 w-96 h-96 bg-primary-500/10 rounded-full blur-3xl" />
    </section>
  );
}