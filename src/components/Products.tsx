import { useEffect, useRef } from 'react';
import { Pill, Shield, ShoppingCart, Bot, Baby, HeartPulse, Factory, ArrowRight, Check, Zap, Globe, Code, ExternalLink } from 'lucide-react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import SectionHeader from './SectionHeader';
import { productImages } from '../data/images';

gsap.registerPlugin(ScrollTrigger);

// ===== PRODUCT DATA =====
const products = [
  {
    name: 'ERP AI Prescription Agent',
    shortName: 'Prescription AI',
    tagline: 'AI-powered pharmacy workflow automation',
    description: 'Intelligent prescription management with drug interaction checking, automated refill reminders, inventory forecasting, and seamless EHR integration. Our AI agents handle 80% of routine pharmacy tasks.',
    icon: Pill,
    color: 'from-teal-500 to-emerald-500',
    accentText: 'accent-teal',
    badge: 'SaaS + Custom',
    image: productImages.rxPrescription,
    image2: productImages.rxDashboard,
    features: ['AI Drug Interaction Checks', 'Auto-Refill Reminders', 'Inventory Forecasting', 'EHR/EMR Integration', 'Regulatory Compliance', 'Multi-Branch Support'],
  },
  {
    name: 'Kidomon',
    shortName: 'Kidomon',
    tagline: 'Smart kids app — learn, play, grow',
    description: 'An engaging, safe digital ecosystem for children — educational games, parental controls, screen time management, and developmental tracking. Designed with child psychologists and educators.',
    icon: Baby,
    color: 'from-amber-500 to-orange-500',
    accentText: 'accent-amber',
    badge: 'SaaS',
    image: productImages.kidomon,
    image2: productImages.kidomonTablet,
    features: ['Educational Games', 'Parental Controls', 'Screen Time Management', 'Developmental Tracking', 'Safe Content Curation', 'Multi-Child Profiles'],
  },
  {
    name: 'Castorika',
    shortName: 'Castorika',
    tagline: 'Women wellness & health tracker',
    description: 'A comprehensive women\'s health companion — cycle tracking, fertility insights, mood logging, nutrition guidance, and telehealth consultations. Built by women, for women.',
    icon: HeartPulse,
    color: 'from-rose-500 to-pink-500',
    accentText: 'accent-rose',
    badge: 'SaaS',
    image: productImages.castorika,
    image2: productImages.castorikaPhone,
    features: ['Cycle & Fertility Tracking', 'Mood & Symptom Logging', 'Nutrition Guidance', 'Telehealth Integration', 'Health Insights & Reports', 'Community Support'],
  },
  {
    name: 'Manufacturing ERP',
    shortName: 'Manufacturing ERP',
    tagline: 'End-to-end factory & production management',
    description: 'Complete manufacturing resource planning — production scheduling, inventory control, quality management, supply chain visibility, and real-time shop floor analytics.',
    icon: Factory,
    color: 'from-sky-500 to-indigo-500',
    accentText: 'accent-amber',
    badge: 'SaaS + Custom',
    image: productImages.mfgERP,
    image2: productImages.mfgDashboard,
    features: ['Production Scheduling', 'Inventory Control', 'Quality Management', 'Supply Chain Visibility', 'Shop Floor Analytics', 'Cost Optimization'],
  },
  {
    name: 'VTechSecure',
    shortName: 'VTechSecure',
    tagline: 'Enterprise cybersecurity platform',
    description: 'Healthcare-grade security suite — threat detection, compliance monitoring, data encryption, audit trails, and incident response. HIPAA, PIPEDA, and SOC2-ready out of the box.',
    icon: Shield,
    color: 'from-emerald-500 to-teal-500',
    accentText: 'accent-teal',
    badge: 'SaaS',
    image: productImages.vtechsecure,
    image2: productImages.vtechsecure2,
    features: ['Threat Detection & Response', 'Compliance Monitoring', 'Data Encryption', 'Audit Trail Logging', 'Incident Response', 'HIPAA/SOC2 Ready'],
  },
  {
    name: 'VTechCommerce',
    shortName: 'VTechCommerce',
    tagline: 'Health-first eCommerce platform',
    description: 'Purpose-built eCommerce for pharma, wellness, and health brands — prescription verification, subscription orders, cold-chain fulfillment, and marketplace integrations.',
    icon: ShoppingCart,
    color: 'from-violet-500 to-purple-500',
    accentText: 'accent-rose',
    badge: 'SaaS + Custom',
    image: productImages.ecommerce,
    image2: productImages.ecommerce2,
    features: ['Rx Verification Flow', 'Subscription Orders', 'Cold-Chain Fulfillment', 'Marketplace Sync', 'Health Product Catalog', 'Patient Checkout'],
  },
  {
    name: 'Pharmacy Management + Scheduling',
    shortName: 'Pharma Manager',
    tagline: 'Complete pharmacy operations suite',
    description: 'All-in-one pharmacy management — dispensing workflow, patient scheduling, prescription tracking, insurance claims, staff rostering, and multi-location coordination.',
    icon: Bot,
    color: 'from-cyan-500 to-teal-500',
    accentText: 'accent-teal',
    badge: 'SaaS + Custom',
    image: productImages.pharmaMgmt,
    image2: productImages.pharmaScheduling,
    features: ['Dispensing Workflow', 'Patient Scheduling', 'Rx Tracking', 'Insurance Claims', 'Staff Rostering', 'Multi-Location Sync'],
  },
];

function ProductCard({ product, i }: { product: typeof products[0]; i: number }) {
  const cardRef = useRef<HTMLDivElement>(null);
  const imgRef = useRef<HTMLDivElement>(null);
  const isWide = i === 0; // Featured product — spans 2 cols

  useEffect(() => {
    const el = cardRef.current;
    if (!el) return;
    gsap.fromTo(
      el,
      { y: 70, opacity: 0, scale: 0.92 },
      { y: 0, opacity: 1, scale: 1, duration: 0.8, delay: i * 0.12, ease: 'power3.out', scrollTrigger: { trigger: el, start: 'top 80%', toggleActions: 'play none none none' } }
    );
    // Image parallax on hover
    el.addEventListener('mouseenter', () => {
      if (imgRef.current) gsap.to(imgRef.current.querySelector('img'), { scale: 1.08, duration: 0.6, ease: 'power2.out' });
    });
    el.addEventListener('mouseleave', () => {
      if (imgRef.current) gsap.to(imgRef.current.querySelector('img'), { scale: 1, duration: 0.6, ease: 'power2.out' });
    });
  }, [i]);

  return (
    <div
      ref={cardRef}
      className={`glass-card rounded-2xl overflow-hidden group hover:-translate-y-1 transition-transform duration-300 ${isWide ? 'md:col-span-2' : ''}`}
      style={{ perspective: '1200px' }}
    >
      {/* Image section */}
      <div ref={imgRef} className={`relative overflow-hidden ${isWide ? 'h-64 md:h-80' : 'h-52'}`}>
        <img src={product.image} alt={product.name} className="w-full h-full object-cover" />
        {/* Gradient overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-[var(--bg-base)] via-[var(--bg-base)]/30 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-r from-transparent to-[var(--bg-base)]/40" />

        {/* Floating icon + badge */}
        <div className="absolute top-4 left-4 flex items-center gap-3">
          <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${product.color} flex items-center justify-center shadow-lg backdrop-blur-sm`}>
            <product.icon className="w-6 h-6 text-white" />
          </div>
          <span className="px-3 py-1 rounded-full text-xs font-bold text-white backdrop-blur-sm" style={{ background: 'rgba(4,26,38,0.65)' }}>
            {product.badge}
          </span>
        </div>

        {/* Product name overlay */}
        <div className="absolute bottom-4 left-4 right-4">
          <h3 className={`font-extrabold font-display tracking-tight ${isWide ? 'text-2xl md:text-3xl' : 'text-xl'} leading-tight`} style={{ color: '#ecfeff' }}>
            {product.name}
          </h3>
          <p className="text-sm mt-1 font-medium" style={{ color: 'rgba(163,188,196,0.8)' }}>{product.tagline}</p>
        </div>
      </div>

      {/* Content */}
      <div className="p-6">
        <p className="text-sm md:text-base leading-relaxed mb-5" style={{ color: 'var(--text-muted)' }}>{product.description}</p>

        {/* Features grid */}
        <div className="grid grid-cols-2 gap-2 mb-5">
          {product.features.map(f => (
            <div key={f} className="flex items-center gap-1.5 text-xs md:text-sm" style={{ color: 'var(--text-secondary)' }}>
              <Check className={`w-3.5 h-3.5 flex-shrink-0 ${product.accentText}`} />
              <span className="truncate">{f}</span>
            </div>
          ))}
        </div>

        {/* CTA */}
        <a href="#contact" className="inline-flex items-center gap-2 text-sm font-bold group/link" style={{ color: 'var(--accent-primary)' }}>
          Request a Demo
          <ArrowRight className="w-4 h-4 transition-transform group-hover/link:translate-x-1" />
        </a>
      </div>
    </div>
  );
}

export default function Products() {
  const sectionRef = useRef<HTMLElement>(null);
  const badgeRefs = useRef<(HTMLDivElement | null)[]>([]);
  const ctaRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      badgeRefs.current.forEach((el, i) => {
        if (!el) return;
        gsap.fromTo(el, { y: 30, opacity: 0, scale: 0.82 }, { y: 0, opacity: 1, scale: 1, duration: 0.55, delay: i * 0.08, ease: 'back.out(1.8)', scrollTrigger: { trigger: sectionRef.current, start: 'top 80%', toggleActions: 'play none none none' } });
      });
      if (ctaRef.current) {
        gsap.fromTo(ctaRef.current, { y: 30, opacity: 0 }, { y: 0, opacity: 1, duration: 0.8, ease: 'power3.out', scrollTrigger: { trigger: ctaRef.current, start: 'top 85%', toggleActions: 'play none none none' } });
      }
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  const featured = products[0];
  const rest = products.slice(1);

  return (
    <section ref={sectionRef} id="products" className="relative py-24 px-4 sm:px-6 lg:px-8 overflow-hidden">
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-1/4 left-1/4 w-[600px] h-[600px] bg-teal-500 rounded-full blur-[150px]" />
        <div className="absolute bottom-1/4 right-1/4 w-[500px] h-[500px] bg-sky-500 rounded-full blur-[140px]" />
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
          subtitle="Built by VTechEdge — deployed worldwide. Each product is available as a ready-to-use SaaS platform with full customization for your unique needs."
        />

        {/* Featured Product — ERP AI Prescription Agent */}
        <div className="mb-10">
          <div className="flex items-center gap-3 mb-6">
            <Zap className="w-6 h-6 accent-teal" />
            <span className="text-sm font-semibold tracking-[0.3em] uppercase accent-teal">Featured Product</span>
          </div>
          <ProductCard product={featured} i={0} />
        </div>

        {/* Tech badges */}
        <div className="flex flex-wrap justify-center gap-3 mb-10">
          {['Cloud SaaS', 'Customizable', 'HIPAA Compliant', 'AI-Powered', 'Multi-Tenant', 'API-First', 'Healthcare-Grade'].map((b, i) => (
            <div ref={el => { badgeRefs.current[i] = el; }} key={b} className="capsule" style={{ padding: '0.5rem 1rem' }}>
              <Code className="w-3.5 h-3.5 mr-2 accent-teal" />
              {b}
            </div>
          ))}
        </div>

        {/* Product grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-16">
          {rest.map((product, i) => (
            <ProductCard key={product.name} product={product} i={i + 1} />
          ))}
        </div>

        {/* Bottom CTA */}
        <div
          ref={ctaRef}
          className="glass rounded-3xl p-10 md:p-14 text-center medical-grid"
          style={{ background: 'var(--glass-bg)', borderColor: 'var(--border-card-hover)' }}
        >
          <div className="flex justify-center mb-6">
            <Globe className="w-12 h-12 accent-teal heartbeat" />
          </div>
          <h3 className="text-2xl md:text-3xl font-extrabold font-display tracking-tight mb-3" style={{ color: 'var(--text-primary)' }}>
            All Products Are <span className="text-gradient">SaaS + Customizable</span>
          </h3>
          <p className="max-w-2xl mx-auto text-base md:text-lg mb-6" style={{ color: 'var(--text-muted)' }}>
            Every VTechEdge product ships as a fully functional SaaS platform with deep customization options —
            from white-label branding to bespoke integrations with your existing systems.
          </p>
          <a href="#contact" className="inline-flex items-center gap-2 px-8 py-4 rounded-full font-bold text-lg text-white bg-gradient-to-r from-teal-500 to-sky-500 hover:shadow-xl hover:shadow-sky-500/20 transition-all duration-300 hover:scale-105">
            Discuss Your Custom Build <ExternalLink className="w-5 h-5" />
          </a>
        </div>
      </div>
    </section>
  );
}
