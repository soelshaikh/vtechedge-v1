import { useEffect, useRef } from 'react';
import { Sparkles, ArrowUpRight } from 'lucide-react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
gsap.registerPlugin(ScrollTrigger);

const footerLinks = {
  Services: ['ERP AI Prescription Agent', 'Kidomon Kids App', 'Castorika Wellness', 'Manufacturing ERP', 'VTechSecure', 'VTechCommerce', 'Pharmacy Management'],
  Industries: ['Pharmaceuticals', 'Healthcare', 'Cosmetics & Skincare', 'Supplements & Wellness', 'Medical Centers', 'Manufacturing'],
  Company: ['About Us', 'Who We Are', 'Client Stories', 'Blog', 'Contact'],
};

export default function Footer() {
  const footerRef = useRef<HTMLElement>(null);
  const brandRef = useRef<HTMLDivElement>(null);
  const linkColRefs = useRef<(HTMLDivElement | null)[]>([]);
  const scrollToTop = () => { window.scrollTo({ top: 0, behavior: 'smooth' }); };

  useEffect(() => {
    const ctx = gsap.context(() => {
      if (footerRef.current) {
        gsap.fromTo(brandRef.current, { x: -50, opacity: 0 }, { x: 0, opacity: 1, duration: 0.8, ease: 'power3.out', scrollTrigger: { trigger: footerRef.current, start: 'top 85%', toggleActions: 'play none none none' } });
        linkColRefs.current.forEach((col, i) => { if (!col) return; gsap.fromTo(col, { y: 40, opacity: 0 }, { y: 0, opacity: 1, duration: 0.7, delay: i * 0.15, ease: 'power3.out', scrollTrigger: { trigger: footerRef.current, start: 'top 85%', toggleActions: 'play none none none' } }); });
      }
    }, footerRef);
    return () => ctx.revert();
  }, []);

  return (
    <footer ref={footerRef} className="relative border-t" style={{ borderColor: 'var(--border-subtle)' }}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid md:grid-cols-2 lg:grid-cols-5 gap-10 mb-16">
          <div ref={brandRef} className="lg:col-span-2">
            <a href="#" className="flex items-center gap-2 mb-6 group">
              <div className="relative w-10 h-10">
                <div className="absolute inset-0 bg-gradient-to-br from-teal-500 to-sky-400 rounded-xl rotate-45 group-hover:rotate-[135deg] transition-transform duration-500" />
                <div className="absolute inset-0 flex items-center justify-center"><Sparkles className="w-5 h-5 text-white" /></div>
              </div>
              <span className="text-xl font-bold font-display"><span style={{ color: 'var(--text-primary)' }}>VTECH</span><span className="text-gradient">EDGE</span></span>
            </a>
            <p className="mb-5 leading-relaxed max-w-sm" style={{ color: 'var(--text-muted)' }}>Where Vision meets Intelligence. We empower pharma, healthcare, and startups with cutting-edge AI, branding, and eCommerce solutions. Headquartered in Canada.</p>

            {/* India → Canada connection */}
            <div className="flex items-center gap-3 mb-6 px-4 py-3 rounded-xl glass-card" style={{ maxWidth: '220px' }}>
              <svg viewBox="0 0 80 54" width="80" height="54" fill="none" aria-label="India to Canada global reach" role="img">
                {/* Arc connecting India to Canada */}
                <path d="M16 42 Q40 6 64 14" stroke="var(--accent-primary)" strokeWidth="1.2" strokeDasharray="3 2.5" fill="none" opacity="0.55" />
                {/* India dot */}
                <circle cx="16" cy="42" r="4" fill="var(--accent-primary)" opacity="0.85" />
                <circle cx="16" cy="42" r="7" fill="var(--accent-primary)" opacity="0.12" />
                {/* Canada dot */}
                <circle cx="64" cy="14" r="4" fill="var(--accent-secondary)" opacity="0.85" />
                <circle cx="64" cy="14" r="7" fill="var(--accent-secondary)" opacity="0.12" />
                {/* Labels */}
                <text x="16" y="52" textAnchor="middle" fontSize="6" fontWeight="600" fill="var(--text-muted)" style={{ fontFamily: 'var(--font-sans)' }}>India</text>
                <text x="64" y="8" textAnchor="middle" fontSize="6" fontWeight="600" fill="var(--text-muted)" style={{ fontFamily: 'var(--font-sans)' }}>Canada</text>
              </svg>
              <span className="text-[0.68rem] font-semibold leading-tight uppercase tracking-wide" style={{ color: 'var(--text-muted)' }}>
                India &amp; Canada<br />Global Reach
              </span>
            </div>

            <div className="flex gap-3">
              {['Twitter', 'LinkedIn', 'GitHub', 'Dribbble'].map(social => (
                <a key={social} href="#" className="w-10 h-10 rounded-lg glass flex items-center justify-center transition-all hover:-translate-y-1" style={{ color: 'var(--text-muted)', borderColor: 'var(--border-card)' }}><ArrowUpRight className="w-4 h-4" /></a>
              ))}
            </div>
          </div>
          {Object.entries(footerLinks).map(([heading, links], i) => (
            <div key={heading} ref={(el) => { linkColRefs.current[i] = el; }}>
              <h4 className="text-sm font-semibold mb-4 uppercase tracking-wider" style={{ color: 'var(--text-primary)' }}>{heading}</h4>
              <ul className="space-y-3">{links.map(link => (<li key={link}><a href="#" className="text-sm transition-colors" style={{ color: 'var(--text-muted)' }}>{link}</a></li>))}</ul>
            </div>
          ))}
        </div>
        <div className="pt-8 border-t flex flex-col sm:flex-row items-center justify-between gap-4" style={{ borderColor: 'var(--border-subtle)' }}>
          <p style={{ color: 'var(--text-muted-2)' }} className="text-sm">&copy; {new Date().getFullYear()} VTECHEDGE. All rights reserved.</p>
          <div className="flex items-center gap-6">
            <a href="#" className="text-sm transition-colors" style={{ color: 'var(--text-muted-2)' }}>Privacy Policy</a>
            <a href="#" className="text-sm transition-colors" style={{ color: 'var(--text-muted-2)' }}>Terms of Service</a>
            <button onClick={scrollToTop} className="w-10 h-10 rounded-lg glass flex items-center justify-center transition-all hover:-translate-y-1" style={{ color: 'var(--text-muted)', borderColor: 'var(--border-card)' }}>
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 15l7-7 7 7" /></svg>
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
