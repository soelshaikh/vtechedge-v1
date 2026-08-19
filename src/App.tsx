import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Marquee from './components/Marquee';
import WhoWeAre from './components/WhoWeAre';
import BusinessSolutions from './components/BusinessSolutions';
import AiAutomation from './components/AiAutomation';
import CodeShowcase from './components/CodeShowcase';
import Products from './components/Products';
import ItDigital from './components/ItDigital';
import Healthcare from './components/Healthcare';
import StartupsEcom from './components/StartupsEcom';
import Timeline from './components/Timeline';
import Testimonials from './components/Testimonials';
import Faq from './components/Faq';
import Cta from './components/Cta';
import Footer from './components/Footer';
import ParticleBackground from './components/ParticleBackground';
import ScrollProgress from './components/ScrollProgress';
import BackToTop from './components/BackToTop';

export default function App() {
  return (
    <div className="relative min-h-screen overflow-x-hidden">
      <ParticleBackground />
      <ScrollProgress />
      <Navbar />
      <main className="relative z-10">
        <Hero />
        <Marquee />
        <WhoWeAre />
        <BusinessSolutions />
        <AiAutomation />
        <CodeShowcase />
        <Products />
        <ItDigital />
        <Healthcare />
        <StartupsEcom />
        <Timeline />
        <Testimonials />
        <Faq />
        <Cta />
      </main>
      <Footer />
      <BackToTop />
    </div>
  );
}
