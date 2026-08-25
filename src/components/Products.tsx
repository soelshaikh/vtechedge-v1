import { useState, useEffect, useRef } from 'react';
import { Pill, Shield, ShoppingCart, Bot, Baby, HeartPulse, Factory, ArrowRight, Check, ChevronRight, ExternalLink } from 'lucide-react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import SectionHeader from './SectionHeader';
import { productImages } from '../data/images';

gsap.registerPlugin(ScrollTrigger);

const products = [
  {
    name: 'ERP AI Prescription Agent',
    shortName: 'Rx AI',
    tagline: 'AI-powered pharmacy workflow automation',
    description: 'Intelligent prescription management with drug interaction checking, automated refill reminders, inventory forecasting, and seamless EHR integration. Our AI agents handle 80% of routine pharmacy tasks — freeing your staff to focus on patient care.',
    icon: Pill,
    badge: 'SaaS + Custom',
    image: productImages.rxPrescription,
    image2: productImages.rxDashboard,
    features: ['AI Drug Interaction Checks', 'Auto-Refill Reminders', 'Inventory Forecasting', 'EHR/EMR Integration', 'Regulatory Compliance', 'Multi-Branch Support'],
    accent: 'rgba(74,222,128,0.15)',
    accentBorder: 'rgba(74,222,128,0.3)',
    accentColor: '#4ade80',
  },
  {
    name: 'Kidomon',
    shortName: 'Kidomon',
    tagline: 'Smart kids app — learn, play, grow',
    description: 'An engaging, safe digital ecosystem for children — educational games, parental controls, screen time management, and developmental tracking. Designed with child psychologists and educators for ages 3–12.',
    icon: Baby,
    badge: 'SaaS',
    image: productImages.kidomon,
    image2: productImages.kidomonTablet,
    features: ['Educational Games', 'Parental Controls', 'Screen Time Management', 'Developmental Tracking', 'Safe Content Curation', 'Multi-Child Profiles'],
    accent: 'rgba(251,191,36,0.15)',
    accentBorder: 'rgba(251,191,36,0.3)',
    accentColor: '#fbbf24',
  },
  {
    name: 'Castorika',
    shortName: 'Castorika',
    tagline: "Women's wellness & health tracker",
    description: "A comprehensive women's health companion — cycle tracking, fertility insights, mood logging, nutrition guidance, and telehealth consultations. Built by women, for women, with clinical accuracy at its core.",
    icon: HeartPulse,
    badge: 'SaaS',
    image: productImages.castorika,
    image2: productImages.castorikaPhone,
    features: ['Cycle & Fertility Tracking', 'Mood & Symptom Logging', 'Nutrition Guidance', 'Telehealth Integration', 'Health Insights & Reports', 'Community Support'],
    accent: 'rgba(251,113,133,0.15)',
    accentBorder: 'rgba(251,113,133,0.3)',
    accentColor: '#fb7185',
  },
  {
    name: 'Manufacturing ERP',
    shortName: 'Mfg ERP',
    tagline: 'End-to-end factory & production management',
    description: 'Complete manufacturing resource planning — production scheduling, inventory control, quality management, supply chain visibility, and real-time shop floor analytics. Built for regulated industries.',
    icon: Factory,
    badge: 'SaaS + Custom',
    image: productImages.mfgERP,
    image2: productImages.mfgDashboard,
    features: ['Production Scheduling', 'Inventory Control', 'Quality Management', 'Supply Chain Visibility', 'Shop Floor Analytics', 'Cost Optimization'],
    accent: 'rgba(56,189,248,0.15)',
    accentBorder: 'rgba(56,189,248,0.3)',
    accentColor: '#38bdf8',
  },
  {
    name: 'VTechSecure',
    shortName: 'VTechSecure',
    tagline: 'Enterprise cybersecurity platform',
    description: 'Healthcare-grade security suite — threat detection, compliance monitoring, data encryption, audit trails, and incident response. HIPAA, PIPEDA, and SOC2-ready out of the box with zero-trust architecture.',
    icon: Shield,
    badge: 'SaaS',
    image: productImages.vtechsecure,
    image2: productImages.vtechsecure2,
    features: ['Threat Detection & Response', 'Compliance Monitoring', 'Data Encryption', 'Audit Trail Logging', 'Incident Response', 'HIPAA/SOC2 Ready'],
    accent: 'rgba(74,222,128,0.15)',
    accentBorder: 'rgba(74,222,128,0.3)',
    accentColor: '#4ade80',
  },
  {
    name: 'VTechCommerce',
    shortName: 'VTechCommerce',
    tagline: 'Health-first eCommerce platform',
    description: 'Purpose-built eCommerce for pharma, wellness, and health brands — prescription verification, subscription orders, cold-chain fulfillment, and marketplace integrations with Amazon and Walmart.',
    icon: ShoppingCart,
    badge: 'SaaS + Custom',
    image: productImages.ecommerce,
    image2: productImages.ecommerce2,
    features: ['Rx Verification Flow', 'Subscription Orders', 'Cold-Chain Fulfillment', 'Marketplace Sync', 'Health Product Catalog', 'Patient Checkout'],
    accent: 'rgba(167,139,250,0.15)',
    accentBorder: 'rgba(167,139,250,0.3)',
    accentColor: '#a78bfa',
  },
  {
    name: 'Pharmacy Management',
    shortName: 'Pharma Mgr',
    tagline: 'Complete pharmacy operations suite',
    description: 'All-in-one pharmacy management — dispensing workflow, patient scheduling, prescription tracking, insurance claims, staff rostering, and multi-location coordination from a single dashboard.',
    icon: Bot,
    badge: 'SaaS + Custom',
    image: productImages.pharmaMgmt,
    image2: productImages.pharmaScheduling,
    features: ['Dispensing Workflow', 'Patient Scheduling', 'Rx Tracking', 'Insurance Claims', 'Staff Rostering', 'Multi-Location Sync'],
    accent: 'rgba(34,211,238,0.15)',
    accentBorder: 'rgba(34,211,238,0.3)',
    accentColor: '#22d3ee',
  },
];

export default function Products() {
  const [active, setActive] = useState(0);
  const sectionRef = useRef<HTMLElement>(null);
  const detailRef = useRef<HTMLDivElement>(null);
  const listRef = useRef<HTMLDivElement>(null);
  const imgRef = useRef<HTMLDivElement>(null);

  const current = products[active];
  const ActiveIcon = current.icon;

  // Scroll entrance
  useEffect(() => {
    const ctx = gsap.context(() => {
      if (listRef.current) {
        gsap.fromTo(listRef.current,
          { x: -40, opacity: 0 },
          { x: 0, opacity: 1, duration: 0.9, ease: 'power3.out',
            scrollTrigger: { trigger: sectionRef.current, start: 'top 70%', toggleActions: 'play none none none' } }
        );
      }
      if (detailRef.current) {
        gsap.fromTo(detailRef.current,
          { x: 40, opacity: 0 },
          { x: 0, opacity: 1, duration: 0.9, delay: 0.15, ease: 'power3.out',
            scrollTrigger: { trigger: sectionRef.current, start: 'top 70%', toggleActions: 'play none none none' } }
        );
      }
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  const handleSelect = (i: number) => {
    if (i === active) return;
    const el = detailRef.current;
    if (el) {
      gsap.to(el, {
        opacity: 0, y: 10, duration: 0.18,
        onComplete: () => {
          setActive(i);
          gsap.fromTo(el, { opacity: 0, y: 10 }, { opacity: 1, y: 0, duration: 0.32, ease: 'power2.out' });
        },
      });
    } else {
      setActive(i);
    }
  };

  return (
    <section ref={sectionRef} id="products" className="relative py-24 px-4 sm:px-6 lg:px-8 overflow-hidden">

      {/* Ambient glow */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 right-0 w-[600px] h-[600px] rounded-full blur-[160px]"
          style={{ background: `radial-gradient(circle, ${current.accent} 0%, transparent 70%)`, transition: 'background 0.6s ease' }} />
        <div className="absolute bottom-0 left-0 w-[400px] h-[400px] rounded-full blur-[120px]"
          style={{ background: 'rgba(74,222,128,0.04)' }} />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto">
        <SectionHeader
          eyebrow="Our Products"
          accent="emerald"
          title={
            <>
              <span style={{ color: 'var(--text-primary)' }}>In-House </span>
              <span className="text-gradient">SaaS Products</span>
            </>
          }
          subtitle="Built by VTechEdge — deployed worldwide. Each product ships as a ready-to-use SaaS platform with full customization for your unique needs."
        />

        <div className="flex flex-col lg:grid lg:grid-cols-[300px_1fr] xl:grid-cols-[340px_1fr] gap-6 lg:gap-10 items-start">

          {/* ── Left: Product selector ── */}
          <div ref={listRef}>

            {/* Mobile: horizontal scroll tabs */}
            <div className="lg:hidden flex gap-2 overflow-x-auto pb-3 scrollbar-hide snap-x">
              {products.map((p, i) => {
                const Icon = p.icon;
                const isActive = i === active;
                return (
                  <button
                    key={p.shortName}
                    onClick={() => handleSelect(i)}
                    className="flex-shrink-0 flex items-center gap-2 px-4 py-2.5 rounded-full text-sm font-bold transition-all duration-200 snap-start"
                    style={{
                      background: isActive ? p.accent : 'var(--glass-card-bg)',
                      border: `1px solid ${isActive ? p.accentBorder : 'var(--border-card)'}`,
                      color: isActive ? p.accentColor : 'var(--text-muted)',
                    }}
                  >
                    <Icon className="w-4 h-4 flex-shrink-0" />
                    <span className="whitespace-nowrap">{p.shortName}</span>
                  </button>
                );
              })}
            </div>

            {/* Desktop: vertical list */}
            <div className="hidden lg:flex flex-col gap-1">
              {/* Counter */}
              <div className="flex items-center justify-between px-1 mb-3">
                <span className="text-[0.62rem] font-mono font-semibold uppercase tracking-[0.25em]"
                  style={{ color: 'var(--text-muted-2)' }}>
                  {String(active + 1).padStart(2, '0')} / {String(products.length).padStart(2, '0')}
                </span>
                <span className="text-[0.62rem] font-mono uppercase tracking-widest"
                  style={{ color: 'var(--text-muted-2)' }}>
                  Products
                </span>
              </div>

              {products.map((p, i) => {
                const Icon = p.icon;
                const isActive = i === active;
                return (
                  <button
                    key={p.name}
                    onClick={() => handleSelect(i)}
                    className="w-full flex items-center gap-3.5 px-4 py-3.5 rounded-xl text-left transition-all duration-200 group cursor-pointer"
                    style={{
                      background: isActive ? p.accent : 'transparent',
                      border: `1px solid ${isActive ? p.accentBorder : 'transparent'}`,
                    }}
                  >
                    {/* Icon */}
                    <div
                      className="w-9 h-9 rounded-lg flex items-center justify-center flex-shrink-0 transition-all duration-200"
                      style={{
                        background: isActive ? p.accent : 'var(--icon-bg)',
                        border: `1px solid ${isActive ? p.accentBorder : 'transparent'}`,
                      }}
                    >
                      <Icon
                        className="w-4.5 h-4.5 transition-colors duration-200"
                        style={{ color: isActive ? p.accentColor : 'var(--text-muted)' }}
                      />
                    </div>

                    {/* Text */}
                    <div className="flex-1 min-w-0">
                      <div
                        className="font-semibold font-display text-sm leading-tight truncate transition-colors duration-200"
                        style={{ color: isActive ? 'var(--text-primary)' : 'var(--text-secondary)' }}
                      >
                        {p.shortName}
                      </div>
                      <div
                        className="text-[0.65rem] mt-0.5 truncate transition-colors duration-200"
                        style={{ color: isActive ? p.accentColor : 'var(--text-muted-2)', opacity: isActive ? 1 : 0.7 }}
                      >
                        {p.tagline}
                      </div>
                    </div>

                    <ChevronRight
                      className="w-3.5 h-3.5 flex-shrink-0 transition-all duration-200"
                      style={{
                        color: isActive ? p.accentColor : 'var(--text-muted-2)',
                        transform: isActive ? 'translateX(2px)' : 'translateX(0)',
                        opacity: isActive ? 1 : 0.4,
                      }}
                    />
                  </button>
                );
              })}

              {/* Bottom CTA */}
              <div
                className="mt-4 p-4 rounded-xl text-center"
                style={{ background: 'var(--glass-card-bg)', border: '1px solid var(--border-card)' }}
              >
                <p className="text-[0.65rem] mb-2" style={{ color: 'var(--text-muted)' }}>
                  Need a custom build?
                </p>
                <a
                  href="/contact"
                  className="inline-flex items-center gap-1.5 text-xs font-bold transition-opacity hover:opacity-70"
                  style={{ color: '#4ade80' }}
                >
                  Talk to us <ExternalLink className="w-3 h-3" />
                </a>
              </div>
            </div>
          </div>

          {/* ── Right: Detail panel ── */}
          <div ref={detailRef} className="lg:sticky lg:top-28">
            <div
              className="rounded-2xl overflow-hidden"
              style={{
                background: 'var(--glass-card-bg)',
                border: `1px solid ${current.accentBorder}`,
                boxShadow: `0 0 40px ${current.accent}, var(--glow-card)`,
                transition: 'border-color 0.4s ease, box-shadow 0.4s ease',
              }}
            >
              {/* Hero image */}
              <div ref={imgRef} className="relative overflow-hidden" style={{ height: '240px' }}>
                {current.image ? (
                  <img
                    src={current.image}
                    alt={current.name}
                    className="w-full h-full object-cover object-top transition-transform duration-700"
                  />
                ) : (
                  <div
                    className="w-full h-full flex items-center justify-center"
                    style={{ background: `linear-gradient(135deg, ${current.accent}, rgba(0,0,0,0.3))` }}
                  >
                    <ActiveIcon className="w-20 h-20 opacity-20" style={{ color: current.accentColor }} />
                  </div>
                )}

                {/* Gradient overlay */}
                <div className="absolute inset-0"
                  style={{ background: 'linear-gradient(to top, var(--glass-card-bg) 0%, rgba(0,0,0,0.15) 60%, transparent 100%)' }} />

                {/* Badge top-right */}
                <div className="absolute top-4 right-4">
                  <span
                    className="px-3 py-1 rounded-full text-[0.62rem] font-bold font-mono uppercase tracking-widest backdrop-blur-sm"
                    style={{
                      background: 'rgba(0,0,0,0.55)',
                      border: `1px solid ${current.accentBorder}`,
                      color: current.accentColor,
                    }}
                  >
                    {current.badge}
                  </span>
                </div>

                {/* Product number bottom-left */}
                <div className="absolute bottom-4 left-5">
                  <span
                    className="font-mono text-[0.62rem] font-bold tracking-widest"
                    style={{ color: 'rgba(255,255,255,0.3)' }}
                  >
                    {String(active + 1).padStart(2, '0')} / {String(products.length).padStart(2, '0')}
                  </span>
                </div>
              </div>

              {/* Content */}
              <div className="p-7 md:p-8">

                {/* Icon + Name row */}
                <div className="flex items-start gap-4 mb-4">
                  <div
                    className="w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0"
                    style={{ background: current.accent, border: `1px solid ${current.accentBorder}` }}
                  >
                    <ActiveIcon className="w-6 h-6" style={{ color: current.accentColor }} />
                  </div>
                  <div>
                    <h3
                      className="text-xl md:text-2xl font-bold font-display tracking-tight leading-tight"
                      style={{ color: 'var(--text-primary)' }}
                    >
                      {current.name}
                    </h3>
                    <p className="text-sm mt-0.5" style={{ color: current.accentColor }}>
                      {current.tagline}
                    </p>
                  </div>
                </div>

                {/* Divider */}
                <div className="mb-5" style={{ height: '1px', background: 'var(--border-subtle)' }} />

                {/* Description */}
                <p className="text-sm md:text-base leading-relaxed mb-6" style={{ color: 'var(--text-muted)' }}>
                  {current.description}
                </p>

                {/* Features */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 mb-7">
                  {current.features.map(f => (
                    <div key={f} className="flex items-center gap-2.5">
                      <div
                        className="w-5 h-5 rounded-md flex items-center justify-center flex-shrink-0"
                        style={{ background: current.accent }}
                      >
                        <Check className="w-3 h-3" style={{ color: current.accentColor }} />
                      </div>
                      <span className="text-sm" style={{ color: 'var(--text-secondary)' }}>{f}</span>
                    </div>
                  ))}
                </div>

                {/* CTA */}
                <div className="flex items-center gap-4 pt-5" style={{ borderTop: '1px solid var(--border-subtle)' }}>
                  <a
                    href="/contact"
                    className="inline-flex items-center gap-2 px-6 py-3 rounded-full font-bold text-sm transition-all duration-200 hover:opacity-90 hover:scale-[1.03]"
                    style={{
                      background: current.accentColor,
                      color: '#000',
                    }}
                  >
                    Request a Demo
                    <ArrowRight className="w-4 h-4" />
                  </a>
                  <a
                    href="/contact"
                    className="text-sm font-semibold transition-opacity hover:opacity-60"
                    style={{ color: 'var(--text-muted)' }}
                  >
                    Learn more →
                  </a>
                </div>
              </div>
            </div>

          </div>
        </div>
      </div>
    </section>
  );
}
