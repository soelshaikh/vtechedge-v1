import { useEffect, useRef, useState } from 'react';
import { ArrowRight, Play, Stethoscope, Pill, HeartPulse, Activity, Plus } from 'lucide-react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { heroStats } from '../data/content';
import EcgLine from './EcgLine';
import HealthTechNetwork from './HealthTechNetwork';
import StatCounter from './StatCounter';
import MagneticButton from './MagneticButton';
import TiltCard from './TiltCard';

gsap.registerPlugin(ScrollTrigger);

const statIcons = [Stethoscope, Pill, HeartPulse, Activity];

const CYCLE_WORDS = ['Clinics', 'Pharmacies', 'Pharma Labs', 'Health Startups'];

function TypewriterWord() {
  const [index, setIndex] = useState(0);
  const [displayed, setDisplayed] = useState('');
  const [deleting, setDeleting] = useState(false);
  const timeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    const word = CYCLE_WORDS[index];
    if (!deleting && displayed.length < word.length) {
      timeoutRef.current = setTimeout(() => setDisplayed(word.slice(0, displayed.length + 1)), 75);
    } else if (!deleting && displayed.length === word.length) {
      timeoutRef.current = setTimeout(() => setDeleting(true), 1800);
    } else if (deleting && displayed.length > 0) {
      timeoutRef.current = setTimeout(() => setDisplayed(displayed.slice(0, -1)), 40);
    } else if (deleting && displayed.length === 0) {
      setDeleting(false);
      setIndex(i => (i + 1) % CYCLE_WORDS.length);
    }
    return () => { if (timeoutRef.current) clearTimeout(timeoutRef.current); };
  }, [displayed, deleting, index]);

  return (
    <span className="text-gradient" style={{ whiteSpace: 'nowrap' }}>
      {displayed}
      <span
        className="inline-block w-[3px] h-[0.85em] ml-1 align-middle rounded-sm"
        style={{ background: 'var(--accent-primary)', animation: 'blink 1s step-end infinite' }}
      />
    </span>
  );
}

export default function Hero() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const headingRef = useRef<HTMLHeadingElement>(null);
  const subRef = useRef<HTMLParagraphElement>(null);
  const buttonsRef = useRef<HTMLDivElement>(null);
  const statsRef = useRef<HTMLDivElement>(null);
  const ecgRef = useRef<HTMLDivElement>(null);
  const badgeRef = useRef<HTMLDivElement>(null);
  const visualRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });

      tl.fromTo(badgeRef.current,  { y: 20, opacity: 0 }, { y: 0, opacity: 1, duration: 0.7 })
        .fromTo(headingRef.current, { y: 55, opacity: 0 }, { y: 0, opacity: 1, duration: 1.0 }, '-=0.4')
        .fromTo(ecgRef.current,     { opacity: 0, scaleX: 0.65 }, { opacity: 1, scaleX: 1, duration: 0.75, ease: 'power2.out' }, '-=0.5')
        .fromTo(subRef.current,     { y: 35, opacity: 0 }, { y: 0, opacity: 1, duration: 0.75 }, '-=0.4')
        .fromTo(buttonsRef.current, { y: 25, opacity: 0 }, { y: 0, opacity: 1, duration: 0.6 }, '-=0.4');

      if (visualRef.current) {
        tl.fromTo(visualRef.current, { opacity: 0, x: 28 }, { opacity: 1, x: 0, duration: 1.2, ease: 'power2.out' }, 0.15);
      }

      if (statsRef.current) {
        tl.fromTo(
          statsRef.current.children,
          { y: 50, opacity: 0, scale: 0.92 },
          { y: 0, opacity: 1, scale: 1, duration: 0.6, stagger: 0.1, ease: 'back.out(1.5)' },
          '-=0.2'
        );
      }

      /* Subtle parallax */
      gsap.to(sectionRef.current, {
        scrollTrigger: { trigger: sectionRef.current, start: 'top top', end: 'bottom top', scrub: 1 },
        y: 70,
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const veWatermark = `url("data:image/svg+xml,${encodeURIComponent(
    '<svg xmlns="http://www.w3.org/2000/svg" width="360" height="160">' +
    '<text x="180" y="118" font-family="Arial Black,Impact,sans-serif" font-weight="900" font-size="110" fill="rgba(74,222,128,0.038)" text-anchor="middle" letter-spacing="-4">VE</text>' +
    '</svg>'
  )}")`;

  return (
    <section ref={sectionRef} className="relative min-h-screen flex flex-col justify-center overflow-hidden">

      {/* Ambient background layers */}
      <div className="absolute inset-0 medical-grid" style={{ opacity: 0.45 }} />
      <div className="absolute inset-0 grid-pattern" />

      {/* VE brand watermark — repeating grid behind content */}
      <div
        className="absolute inset-0 pointer-events-none select-none"
        style={{
          zIndex: 1,
          backgroundImage: veWatermark,
          backgroundSize: '360px 160px',
          backgroundRepeat: 'repeat',
          maskImage: 'linear-gradient(to bottom, transparent 0%, rgba(0,0,0,0.8) 15%, rgba(0,0,0,0.8) 55%, transparent 80%)',
          WebkitMaskImage: 'linear-gradient(to bottom, transparent 0%, rgba(0,0,0,0.8) 15%, rgba(0,0,0,0.8) 55%, transparent 80%)',
        }}
      />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full py-28 lg:py-36">

        {/* Two-column: text (left) + network visual (right) */}
        <div className="grid lg:grid-cols-[1fr_auto] xl:grid-cols-[1fr_460px] gap-10 xl:gap-16 items-center">

          {/* ── Left: Content ── */}
          <div className="max-w-2xl">

            {/* Badge */}
            <div
              ref={badgeRef}
              className="inline-flex items-center gap-2.5 px-5 py-2.5 rounded-full glass mb-10"
              style={{ background: 'var(--glass-bg)' }}
            >
              <span className="relative flex w-6 h-6 items-center justify-center">
                <span className="absolute inset-0 rounded-full bg-teal-400 opacity-20 pulse-ring" />
                <Plus className="w-3.5 h-3.5 accent-teal" />
              </span>
              <span
                className="text-[0.7rem] md:text-xs font-semibold tracking-[0.22em] uppercase font-mono"
                style={{ color: 'var(--text-secondary)' }}
              >
                Healthcare • Pharma • Tech Support • Since 2015
              </span>
              <HeartPulse className="heartbeat w-4 h-4 accent-teal" />
            </div>

            {/* Headline */}
            <h1
              ref={headingRef}
              className="font-sans font-extrabold tracking-tight leading-[1.12] mb-5 text-[2.6rem] sm:text-[3.2rem] md:text-[3.8rem] lg:text-[4.2rem] xl:text-[4.8rem]"
            >
              <span style={{ color: '#ffffff' }}>AI-Powered Solutions</span>
              <br />
              <span style={{ whiteSpace: 'nowrap' }}>
                <span style={{ color: 'rgba(255,255,255,0.6)', fontSize: '0.6em', fontWeight: 600, letterSpacing: '0.02em' }}>
                  Built for{' '}
                </span>
                <TypewriterWord />
              </span>
            </h1>

            {/* ECG accent */}
            <div ref={ecgRef} className="mb-7 origin-left">
              <EcgLine className="w-52 md:w-[340px] h-11" />
            </div>

            {/* Description */}
            <p
              ref={subRef}
              className="text-base md:text-lg leading-relaxed mb-10 max-w-xl"
              style={{ color: 'var(--text-secondary)' }}
            >
              VTECHEDGE delivers healthcare &amp; pharmaceutical tech support — AIBots for clinics and pharmacies,
              compliance-ready IT, drug-to-market consulting, and digital health platforms that keep patients
              and operations in perfect rhythm.
            </p>

            {/* CTAs */}
            <div ref={buttonsRef} className="flex flex-col sm:flex-row items-start gap-4">
              <MagneticButton>
                <a
                  href="/healthcare"
                  className="group px-8 py-4 rounded-full font-bold text-base text-black bg-teal-500 hover:bg-teal-400 transition-all duration-200 flex items-center gap-2"
                >
                  Explore Health Tech
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </a>
              </MagneticButton>
              <MagneticButton>
                <a
                  href="/who-we-are"
                  className="group px-8 py-4 rounded-full font-bold text-base border transition-all duration-300 flex items-center gap-2"
                  style={{
                    color: 'var(--text-primary)',
                    borderColor: 'var(--border-card-hover)',
                    background: 'var(--hover-highlight)',
                  }}
                >
                  <Play className="w-4 h-4" />
                  Schedule a Consultation
                </a>
              </MagneticButton>
            </div>
          </div>

          {/* ── Right: abstract HealthTech network — desktop only ── */}
          <div ref={visualRef} className="hidden lg:flex items-center justify-center">
            <HealthTechNetwork className="w-[340px] xl:w-[420px]" />
          </div>
        </div>

        {/* Stats row — full width below the two columns */}
        <div ref={statsRef} className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-16 md:mt-20">
          {heroStats.map((stat, i) => {
            const Icon = statIcons[i];
            return (
              <TiltCard
                key={stat.label}
                className="glass-card rounded-2xl p-5 text-center group cursor-default"
                style={{ background: 'var(--glass-card-bg)' }}
                max={8}
              >
                <Icon
                  className={`w-5 h-5 mx-auto mb-2 accent-teal transition-transform duration-300 group-hover:scale-125 ${i === 2 ? 'heartbeat' : ''}`}
                />
                <div
                  className="text-2xl md:text-3xl font-extrabold font-display tabular-nums transition-colors duration-300 group-hover:text-teal-400"
                  style={{ color: 'var(--text-primary)' }}
                >
                  <StatCounter value={stat.value} />
                </div>
                <div className="text-xs mt-1 uppercase tracking-widest transition-colors duration-300 group-hover:text-teal-500" style={{ color: 'var(--text-muted-2)' }}>
                  {stat.label}
                </div>
              </TiltCard>
            );
          })}
        </div>
      </div>

      {/* Bottom fade */}
      <div
        className="absolute bottom-0 left-0 right-0 h-28 z-10 pointer-events-none"
        style={{ background: 'linear-gradient(to top, var(--bg-base), transparent)' }}
      />
    </section>
  );
}
