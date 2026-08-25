import { useEffect, useRef, useState } from 'react';
import { Rocket, Palette, Zap, ShoppingBag, Globe, Package, TrendingUp, ArrowRight } from 'lucide-react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { startupsEcom } from '../data/content';
import SectionHeader from './SectionHeader';

gsap.registerPlugin(ScrollTrigger);

const startupNums = ['01', '02', '03'];
const startupLabels = ['IDEA', 'BRAND', 'LAUNCH'];
const ecomNums = ['01', '02', '03', '04'];
const ecomLabels = ['Sell on Marketplaces', 'Build Your Storefront', 'Fulfill & Distribute', 'Scale Your Channels'];
const stepIcons = [Rocket, Palette, Zap];
const ecomIcons = [ShoppingBag, Globe, Package, TrendingUp];

export default function StartupsEcom() {
  const sectionRef        = useRef<HTMLElement>(null);
  const [activeStep, setActiveStep]   = useState(0);
  const [openEcom, setOpenEcom]       = useState<number | null>(null);
  const prevOpenEcomRef               = useRef<number | null>(null);

  const tabRefs           = useRef<(HTMLButtonElement | null)[]>([]);
  const panelRef          = useRef<HTMLDivElement>(null);
  const panelInnerRef     = useRef<HTMLDivElement>(null);
  const progressRef       = useRef<HTMLDivElement>(null);
  const dotRefs           = useRef<(HTMLDivElement | null)[]>([]);
  const trackRef          = useRef<HTMLDivElement>(null);
  const ecomRowRefs       = useRef<(HTMLDivElement | null)[]>([]);
  const ecomContentRefs   = useRef<(HTMLDivElement | null)[]>([]);
  const orb1Ref           = useRef<HTMLDivElement>(null);
  const orb2Ref           = useRef<HTMLDivElement>(null);
  const orb3Ref           = useRef<HTMLDivElement>(null);

  /* ── Tab switch: fade old → update state → fade in new ── */
  const switchStep = (idx: number) => {
    if (idx === activeStep) return;
    if (!panelInnerRef.current) { setActiveStep(idx); return; }
    gsap.to(panelInnerRef.current, {
      opacity: 0, y: 14, duration: 0.18, ease: 'power2.in',
      onComplete: () => setActiveStep(idx),
    });
  };

  /* ── Panel fade-in after activeStep changes ── */
  useEffect(() => {
    if (!panelInnerRef.current) return;
    gsap.fromTo(panelInnerRef.current,
      { opacity: 0, y: -10 },
      { opacity: 1, y: 0, duration: 0.38, ease: 'power2.out' }
    );
    const items = panelInnerRef.current.querySelectorAll('li');
    gsap.fromTo(items,
      { x: -20, opacity: 0 },
      { x: 0, opacity: 1, duration: 0.38, stagger: 0.07, ease: 'power2.out', delay: 0.12 }
    );
  }, [activeStep]);

  /* ── Accordion toggle ── */
  const handleEcomToggle = (idx: number) => {
    setOpenEcom(prev => (prev === idx ? null : idx));
  };

  useEffect(() => {
    const prev = prevOpenEcomRef.current;

    if (prev !== null && prev !== openEcom) {
      const el = ecomContentRefs.current[prev];
      if (el) {
        el.style.height = el.scrollHeight + 'px';
        gsap.to(el, { height: 0, opacity: 0, duration: 0.35, ease: 'power2.inOut' });
      }
    }

    if (openEcom !== null) {
      const el = ecomContentRefs.current[openEcom];
      if (el) {
        const targetH = el.scrollHeight;
        gsap.fromTo(el,
          { height: 0, opacity: 0 },
          {
            height: targetH, opacity: 1, duration: 0.45, ease: 'power2.out',
            onComplete: () => { if (el) el.style.height = 'auto'; },
          }
        );
        const items = el.querySelectorAll('li');
        gsap.fromTo(items,
          { x: -18, opacity: 0 },
          { x: 0, opacity: 1, duration: 0.35, stagger: 0.06, ease: 'power2.out', delay: 0.2 }
        );
      }
    }

    prevOpenEcomRef.current = openEcom;
  }, [openEcom]);

  /* ── Scroll-triggered entrance animations ── */
  useEffect(() => {
    const ctx = gsap.context(() => {
      /* Floating orbs */
      gsap.to(orb1Ref.current, { y: -45, x: 30,  duration: 7, ease: 'sine.inOut', repeat: -1, yoyo: true });
      gsap.to(orb2Ref.current, { y:  50, x: -25, duration: 9, ease: 'sine.inOut', repeat: -1, yoyo: true, delay: 1.8 });
      gsap.to(orb3Ref.current, { y: -30, x: -35, duration: 6, ease: 'sine.inOut', repeat: -1, yoyo: true, delay: 3.2 });

      /* Progress bar draw */
      gsap.fromTo(progressRef.current,
        { scaleX: 0, transformOrigin: 'left center' },
        { scaleX: 1, duration: 1.4, ease: 'power2.inOut',
          scrollTrigger: { trigger: trackRef.current, start: 'top 74%', toggleActions: 'play none none none' } }
      );

      /* Dots pop */
      dotRefs.current.forEach((el, i) => {
        if (!el) return;
        gsap.fromTo(el, { scale: 0, opacity: 0 },
          { scale: 1, opacity: 1, duration: 0.5, ease: 'back.out(2.5)',
            delay: 0.3 + i * 0.35,
            scrollTrigger: { trigger: trackRef.current, start: 'top 74%', toggleActions: 'play none none none' } }
        );
      });

      /* Tabs stagger slide down */
      gsap.fromTo(tabRefs.current.filter(Boolean),
        { y: -24, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.55, stagger: 0.1, ease: 'power2.out',
          scrollTrigger: { trigger: trackRef.current, start: 'top 74%', toggleActions: 'play none none none' },
          delay: 0.55 }
      );

      /* Content panel entrance */
      gsap.fromTo(panelRef.current,
        { y: 32, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.7, ease: 'power2.out',
          scrollTrigger: { trigger: panelRef.current, start: 'top 78%', toggleActions: 'play none none none' },
          delay: 0.2 }
      );

      /* Ecom rows stagger up */
      ecomRowRefs.current.forEach((el, i) => {
        if (!el) return;
        gsap.fromTo(el, { y: 30, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.55, ease: 'power2.out',
            delay: i * 0.09,
            scrollTrigger: { trigger: el, start: 'top 86%', toggleActions: 'play none none none' } }
        );
      });

      /* Initialize accordion content height to 0 */
      ecomContentRefs.current.forEach(el => {
        if (el) gsap.set(el, { height: 0, opacity: 0 });
      });
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  const currentService  = startupsEcom.startupServices[activeStep];
  const CurrentStepIcon = stepIcons[activeStep];

  return (
    <section ref={sectionRef} id="startups-ecom" className="relative py-24 px-4 sm:px-6 lg:px-8 overflow-hidden">

      {/* Ambient orbs */}
      <div ref={orb1Ref} className="absolute top-16 left-8 w-96 h-96 rounded-full pointer-events-none select-none"
        style={{ background: 'radial-gradient(circle, rgba(74,222,128,0.09) 0%, transparent 72%)', filter: 'blur(48px)' }} />
      <div ref={orb2Ref} className="absolute top-1/2 -right-16 w-[480px] h-[480px] rounded-full pointer-events-none select-none"
        style={{ background: 'radial-gradient(circle, rgba(34,197,94,0.07) 0%, transparent 70%)', filter: 'blur(64px)' }} />
      <div ref={orb3Ref} className="absolute bottom-24 left-1/3 w-72 h-72 rounded-full pointer-events-none select-none"
        style={{ background: 'radial-gradient(circle, rgba(74,222,128,0.06) 0%, transparent 70%)', filter: 'blur(52px)' }} />

      <div className="relative z-10 max-w-7xl mx-auto">
        <SectionHeader
          eyebrow="Startups & eCommerce"
          accent="rose"
          title={
            <>
              <span style={{ color: 'var(--text-primary)' }}>Launch, Scale &amp; </span>
              <span className="text-gradient">Dominate</span>
            </>
          }
          subtitle={startupsEcom.subtitle}
        />

        {/* ══════════════════════════════════════════
            STARTUP SECTION — Tab Switcher + Panel
            ══════════════════════════════════════════ */}
        <div className="mb-28">
          <p className="text-xs font-bold uppercase tracking-[0.3em] mb-8" style={{ color: 'var(--accent-primary)' }}>
            For Entrepreneurs &amp; Startups
          </p>

          {/* Animated progress timeline */}
          <div ref={trackRef} className="hidden lg:block mb-8">
            <div className="relative flex justify-between items-center mb-2">
              <div className="absolute left-0 right-0 top-1/2 -translate-y-1/2 h-[2px] rounded-full"
                style={{ background: 'rgba(255,255,255,0.07)' }}>
                <div ref={progressRef} className="absolute inset-0 rounded-full"
                  style={{
                    background: 'linear-gradient(90deg, #22c55e 0%, #4ade80 60%, rgba(74,222,128,0.35) 100%)',
                    boxShadow: '0 0 14px rgba(74,222,128,0.55)',
                  }}
                />
              </div>
              {[0, 1, 2].map(i => (
                <div key={i} ref={el => { dotRefs.current[i] = el; }}
                  className="relative z-10 w-6 h-6 rounded-full flex items-center justify-center"
                  style={{ background: 'rgba(74,222,128,0.2)', border: '2px solid #4ade80', boxShadow: '0 0 18px rgba(74,222,128,0.6)' }}>
                  <div className="w-2.5 h-2.5 rounded-full" style={{ background: '#4ade80' }} />
                </div>
              ))}
            </div>
            <div className="flex justify-between">
              {startupLabels.map((label, i) => (
                <span key={label} className="text-[0.55rem] font-bold uppercase tracking-[0.28em]"
                  style={{ color: 'rgba(74,222,128,0.65)', flex: 1, textAlign: i === 1 ? 'center' : i === 2 ? 'right' : 'left' }}>
                  {label}
                </span>
              ))}
            </div>
          </div>

          {/* ── Tab strip ── */}
          <div className="flex flex-col sm:flex-row gap-3 mb-5">
            {startupNums.map((num, i) => {
              const TabIcon = stepIcons[i];
              const isActive = activeStep === i;
              return (
                <button
                  key={i}
                  ref={el => { tabRefs.current[i] = el; }}
                  onClick={() => switchStep(i)}
                  className="flex-1 relative py-5 px-6 rounded-xl text-left overflow-hidden transition-all duration-300 group"
                  style={{
                    background: isActive ? 'rgba(74,222,128,0.09)' : 'rgba(255,255,255,0.03)',
                    border: `1.5px solid ${isActive ? 'rgba(74,222,128,0.45)' : 'rgba(255,255,255,0.08)'}`,
                  }}
                >
                  {/* Active top accent line */}
                  <div className="absolute top-0 left-4 right-4 h-[2px] rounded-b-full transition-all duration-300"
                    style={{
                      background: isActive ? 'linear-gradient(90deg, #22c55e, #4ade80)' : 'transparent',
                      boxShadow: isActive ? '0 0 12px rgba(74,222,128,0.55)' : 'none',
                    }} />

                  <div className="flex items-center gap-3 mb-2">
                    <span className="text-2xl font-black font-display tabular-nums"
                      style={{ color: '#4ade80', opacity: isActive ? 0.85 : 0.25, transition: 'opacity 0.3s' }}>
                      {num}
                    </span>
                    <div className="w-7 h-7 rounded-lg flex items-center justify-center transition-all duration-300"
                      style={{
                        background: isActive ? 'rgba(74,222,128,0.18)' : 'rgba(255,255,255,0.05)',
                        border: `1px solid ${isActive ? 'rgba(74,222,128,0.4)' : 'rgba(255,255,255,0.1)'}`,
                      }}>
                      <TabIcon className="w-3.5 h-3.5 transition-colors duration-300"
                        style={{ color: isActive ? '#4ade80' : 'rgba(255,255,255,0.28)' }} />
                    </div>
                  </div>
                  <div className="text-[0.6rem] font-bold uppercase tracking-[0.28em] transition-colors duration-300"
                    style={{ color: isActive ? '#4ade80' : 'rgba(255,255,255,0.28)' }}>
                    {startupLabels[i]}
                  </div>
                </button>
              );
            })}
          </div>

          {/* ── Content panel ── */}
          <div
            ref={panelRef}
            className="relative overflow-hidden rounded-2xl"
            style={{
              background: 'rgba(255,255,255,0.03)',
              border: '1px solid rgba(255,255,255,0.08)',
              minHeight: '220px',
            }}
          >
            {/* Left accent bar */}
            <div className="absolute left-0 top-0 bottom-0 w-1 rounded-l-2xl"
              style={{ background: 'linear-gradient(180deg, #22c55e 0%, rgba(74,222,128,0.15) 100%)' }} />

            {/* Watermark number */}
            <div className="absolute right-6 top-0 font-black font-display leading-none select-none pointer-events-none"
              style={{ color: 'rgba(74,222,128,0.055)', fontSize: 'clamp(8rem,14vw,13rem)', lineHeight: 0.9 }}>
              {startupNums[activeStep]}
            </div>

            <div ref={panelInnerRef} className="relative z-10 p-8 md:p-12 grid md:grid-cols-[1fr_1.5fr] gap-10 items-center">
              {/* Left: step meta */}
              <div>
                <div className="flex items-center gap-3 mb-5">
                  <div className="w-12 h-12 rounded-xl flex items-center justify-center"
                    style={{
                      background: 'rgba(74,222,128,0.14)',
                      border: '1px solid rgba(74,222,128,0.38)',
                      boxShadow: '0 0 28px rgba(74,222,128,0.18)',
                    }}>
                    <CurrentStepIcon className="w-6 h-6" style={{ color: '#4ade80' }} />
                  </div>
                  <span className="text-[0.6rem] font-bold uppercase tracking-[0.28em] px-3 py-1.5 rounded-full"
                    style={{ background: 'rgba(74,222,128,0.12)', color: '#4ade80', border: '1px solid rgba(74,222,128,0.28)' }}>
                    {startupLabels[activeStep]}
                  </span>
                </div>
                <h4 className="text-2xl md:text-3xl font-extrabold font-display leading-tight mb-3" style={{ color: '#ffffff' }}>
                  {currentService.title}
                </h4>
                <p className="text-xs font-mono" style={{ color: 'rgba(74,222,128,0.45)' }}>
                  Step {startupNums[activeStep]} of 03
                </p>

                {/* Step nav arrows */}
                <div className="flex gap-2 mt-6">
                  <button
                    onClick={() => switchStep(Math.max(0, activeStep - 1))}
                    disabled={activeStep === 0}
                    className="w-9 h-9 rounded-lg flex items-center justify-center transition-all duration-200 disabled:opacity-20"
                    style={{ background: 'rgba(255,255,255,0.06)', border: '1px solid rgba(255,255,255,0.1)' }}
                  >
                    <ArrowRight className="w-4 h-4 rotate-180" style={{ color: '#4ade80' }} />
                  </button>
                  <button
                    onClick={() => switchStep(Math.min(2, activeStep + 1))}
                    disabled={activeStep === 2}
                    className="w-9 h-9 rounded-lg flex items-center justify-center transition-all duration-200 disabled:opacity-20"
                    style={{ background: 'rgba(74,222,128,0.12)', border: '1px solid rgba(74,222,128,0.3)' }}
                  >
                    <ArrowRight className="w-4 h-4" style={{ color: '#4ade80' }} />
                  </button>
                </div>
              </div>

              {/* Right: feature list */}
              <ul className="space-y-3.5">
                {currentService.items.map(item => (
                  <li key={item} className="flex items-center gap-3">
                    <span className="w-5 h-5 rounded-lg flex items-center justify-center shrink-0"
                      style={{ background: 'rgba(74,222,128,0.12)', border: '1px solid rgba(74,222,128,0.28)' }}>
                      <span className="w-1.5 h-1.5 rounded-full" style={{ background: '#4ade80' }} />
                    </span>
                    <span className="text-[0.95rem]" style={{ color: 'rgba(255,255,255,0.78)' }}>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        {/* ══════════════════════════════════════════
            ECOMMERCE SECTION — Vertical Accordion
            ══════════════════════════════════════════ */}
        <div>
          <p className="text-xs font-bold uppercase tracking-[0.3em] mb-8" style={{ color: 'var(--accent-primary)' }}>
            eCommerce &amp; Marketplace
          </p>

          <div style={{ borderTop: '1px solid rgba(255,255,255,0.08)' }}>
            {startupsEcom.ecommerceServices.map((service, i) => {
              const EcomIcon = ecomIcons[i];
              const isOpen = openEcom === i;
              return (
                <div
                  key={service.title}
                  ref={el => { ecomRowRefs.current[i] = el; }}
                  style={{ borderBottom: '1px solid rgba(255,255,255,0.08)' }}
                >
                  {/* ── Row header (clickable) ── */}
                  <button
                    onClick={() => handleEcomToggle(i)}
                    className="w-full flex items-center gap-4 md:gap-6 py-6 text-left group"
                  >
                    {/* Step number */}
                    <span
                      className="text-3xl font-black font-display tabular-nums w-14 shrink-0 transition-all duration-300"
                      style={{ color: '#4ade80', opacity: isOpen ? 0.8 : 0.28 }}
                    >
                      {ecomNums[i]}
                    </span>

                    {/* Icon */}
                    <div
                      className="w-10 h-10 rounded-xl flex items-center justify-center shrink-0 transition-all duration-300"
                      style={{
                        background: isOpen ? 'rgba(74,222,128,0.15)' : 'rgba(255,255,255,0.04)',
                        border: `1px solid ${isOpen ? 'rgba(74,222,128,0.42)' : 'rgba(255,255,255,0.1)'}`,
                        boxShadow: isOpen ? '0 0 20px rgba(74,222,128,0.18)' : 'none',
                      }}
                    >
                      <EcomIcon className="w-4.5 h-4.5 transition-colors duration-300"
                        style={{ color: isOpen ? '#4ade80' : 'rgba(255,255,255,0.38)' }} />
                    </div>

                    {/* Title + label */}
                    <div className="flex-1 min-w-0">
                      <div className="text-[0.58rem] font-bold uppercase tracking-widest mb-1 transition-colors duration-300"
                        style={{ color: isOpen ? 'rgba(74,222,128,0.82)' : 'rgba(255,255,255,0.28)' }}>
                        {ecomLabels[i]}
                      </div>
                      <h4 className="text-base md:text-lg font-bold font-display transition-colors duration-300"
                        style={{ color: isOpen ? '#ffffff' : 'rgba(255,255,255,0.65)' }}>
                        {service.title}
                      </h4>
                    </div>

                    {/* Expand / collapse pill */}
                    <div
                      className="flex items-center gap-2 px-3 py-1.5 rounded-full shrink-0 transition-all duration-300"
                      style={{
                        background: isOpen ? 'rgba(74,222,128,0.14)' : 'rgba(255,255,255,0.05)',
                        border: `1px solid ${isOpen ? 'rgba(74,222,128,0.38)' : 'rgba(255,255,255,0.1)'}`,
                      }}
                    >
                      <span className="text-[0.58rem] font-bold uppercase tracking-widest hidden sm:block transition-colors duration-300"
                        style={{ color: isOpen ? '#4ade80' : 'rgba(255,255,255,0.35)' }}>
                        {isOpen ? 'Close' : 'View'}
                      </span>
                      <span
                        className="text-base font-black leading-none transition-all duration-300"
                        style={{
                          color: isOpen ? '#4ade80' : 'rgba(255,255,255,0.4)',
                          display: 'inline-block',
                          transform: isOpen ? 'rotate(45deg)' : 'rotate(0deg)',
                        }}
                      >
                        +
                      </span>
                    </div>
                  </button>

                  {/* ── Expandable content ── */}
                  <div
                    ref={el => { ecomContentRefs.current[i] = el; }}
                    style={{ overflow: 'hidden' }}
                  >
                    <div className="pb-7 pl-[calc(3.5rem+2.5rem+1.5rem)] pr-2">
                      <ul className="grid sm:grid-cols-2 gap-x-8 gap-y-2.5">
                        {service.items.map(item => (
                          <li key={item} className="flex items-center gap-3 text-sm"
                            style={{ color: 'rgba(255,255,255,0.72)' }}>
                            <span className="w-1.5 h-1.5 rounded-full shrink-0"
                              style={{ background: '#4ade80', boxShadow: '0 0 5px rgba(74,222,128,0.5)' }} />
                            {item}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
