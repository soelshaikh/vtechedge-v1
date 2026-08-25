import { Outlet } from 'react-router-dom';
import Navbar from './Navbar';
import Footer from './Footer';
import ParticleBackground from './ParticleBackground';
import ScrollProgress from './ScrollProgress';
import ScrollBg from './ScrollBg';
import BackToTop from './BackToTop';
import LetsTalkFloat from './LetsTalkFloat';
import ScrollToTop from './ScrollToTop';
import CursorSpotlight from './CursorSpotlight';

export default function Layout() {
  return (
    <div className="relative min-h-screen overflow-x-hidden">
      <ScrollBg />
      <CursorSpotlight />
      <ParticleBackground />
      <ScrollProgress />
      <ScrollToTop />
      <Navbar />
      <main className="relative z-10">
        <Outlet />
      </main>
      <Footer />
      <BackToTop />
      <LetsTalkFloat />
    </div>
  );
}
