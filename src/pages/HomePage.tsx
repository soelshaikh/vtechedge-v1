import Hero from '../components/Hero';
import TrustedBy from '../components/TrustedBy';
import ServicesPreview from '../components/ServicesPreview';
import Testimonials from '../components/Testimonials';
import Faq from '../components/Faq';
import Cta from '../components/Cta';

export default function HomePage() {
  return (
    <>
      <div data-bg-key="hero">
        <Hero />
        <TrustedBy />
      </div>

      <div data-bg-key="services">
        <ServicesPreview />
      </div>

      <div data-bg-key="testimonials" className="section-light">
        <Testimonials />
      </div>

      <div data-bg-key="cta">
        <Faq />
        <Cta />
      </div>
    </>
  );
}
