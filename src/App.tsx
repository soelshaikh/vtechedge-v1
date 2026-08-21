import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Marquee from './components/Marquee';
import HeroSlider from './components/HeroSlider';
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
import ScrollBg from './components/ScrollBg';
import BackToTop from './components/BackToTop';

export default function App() {
  return (
    <div className="relative min-h-screen overflow-x-hidden">
      {/* z-index: -1 — colour canvas behind everything */}
      <ScrollBg />
      {/* z-index: 0  — floating orbs above canvas */}
      <ParticleBackground />
      <ScrollProgress />
      <Navbar />

      <main className="relative z-10">

        <div data-bg-key="hero">
          <Hero />
          <HeroSlider />
          <Marquee />
        </div>

        <div data-bg-key="whoWeAre">
          <WhoWeAre />
        </div>

        <div data-bg-key="biz">
          <BusinessSolutions />
        </div>

        <div data-bg-key="ai">
          <AiAutomation />
          <CodeShowcase />
        </div>

        <div data-bg-key="products">
          <Products />
        </div>

        <div data-bg-key="itDigital">
          <ItDigital />
        </div>

        <div data-bg-key="healthcare">
          <Healthcare />
        </div>

        <div data-bg-key="startups">
          <StartupsEcom />
        </div>

        <div data-bg-key="timeline">
          <Timeline />
        </div>

        <div data-bg-key="testimonials">
          <Testimonials />
        </div>

        <div data-bg-key="cta">
          <Faq />
          <Cta />
        </div>

      </main>

      <Footer />
      <BackToTop />
    </div>
  );
}
