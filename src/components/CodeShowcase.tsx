import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import LightningBolt from './LightningBolt';
import SectionHeader from './SectionHeader';

gsap.registerPlugin(ScrollTrigger);

interface CodeLine {
  text: string;
  color: string;
}

const codeLines: CodeLine[] = [
  { text: '# AIBots — Pharmacy Automation Suite', color: 'text-slate-500 italic' },
  { text: 'from vtechedge import AIBot, Pharma', color: 'text-emerald-400' },
  { text: '', color: '' },
  { text: 'bot = AIBot("Inventory-Master", tier="enterprise")', color: 'text-sky-300' },
  { text: 'bot.connect(Pharma.EHR, compliance="HealthCanada")', color: 'text-sky-300' },
  { text: '', color: '' },
  { text: 'bot.automate([', color: 'text-sky-300' },
  { text: '    "inventory_tracking",    # -40% workload', color: 'text-slate-300' },
  { text: '    "patient_scheduling",    # 24/7 uptime', color: 'text-slate-300' },
  { text: '    "regulatory_reporting", # 99.9% accuracy', color: 'text-slate-300' },
  { text: '])', color: 'text-sky-300' },
  { text: '', color: '' },
  { text: 'print(f"Efficiency gain: {bot.optimize()}%")', color: 'text-amber-300' },
];

const stats = [
  { value: '-40%', label: 'Workload Reduced' },
  { value: '24/7', label: 'Automated Uptime' },
  { value: '99.9%', label: 'Accuracy' },
  { value: '3×', label: 'Faster Processes' },
];

export default function CodeShowcase() {
  const sectionRef = useRef<HTMLElement>(null);
  const terminalRef = useRef<HTMLDivElement>(null);
  const [typedCount, setTypedCount] = useState(0);

  const totalChars = codeLines.reduce((sum, l) => sum + l.text.length + 1, 0);

  useEffect(() => {
    // Typewriter effect
    let interval: ReturnType<typeof setInterval>;
    let count = 0;
    const startTyping = () => {
      interval = setInterval(() => {
        count += 1;
        setTypedCount(count);
        if (count >= totalChars) clearInterval(interval);
      }, 16);
    };

    // Start when section is in view
    const observer = new IntersectionObserver(
      entries => {
        if (entries[0].isIntersecting) {
          startTyping();
          observer.disconnect();
        }
      },
      { threshold: 0.3 }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);

    return () => {
      clearInterval(interval);
      observer.disconnect();
    };
  }, [totalChars]);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        terminalRef.current,
        { y: 60, opacity: 0, rotateX: 10 },
        { y: 0, opacity: 1, rotateX: 0, duration: 1, ease: 'power3.out', scrollTrigger: { trigger: sectionRef.current, start: 'top 75%', toggleActions: 'play none none none' } }
      );
      // Floating stats
      gsap.utils.toArray<HTMLElement>('.code-stat').forEach((el, i) => {
        gsap.fromTo(el, { y: 40, opacity: 0, scale: 0.8 }, { y: 0, opacity: 1, scale: 1, duration: 0.7, delay: 0.5 + i * 0.12, ease: 'back.out(1.7)', scrollTrigger: { trigger: sectionRef.current, start: 'top 75%', toggleActions: 'play none none none' } });
      });
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  // Compute visible content per line
  let remaining = typedCount;
  const rendered = codeLines.map(line => {
    const len = line.text.length + 1;
    if (remaining <= 0) return { ...line, visible: '' as string, active: false };
    if (remaining >= len) { remaining -= len; return { ...line, visible: line.text, active: false }; }
    const visible = line.text.slice(0, remaining);
    remaining = 0;
    return { ...line, visible, active: true };
  });

  return (
    <section ref={sectionRef} className="relative py-24 px-4 sm:px-6 lg:px-8 overflow-hidden">
      <div className="absolute inset-0">
        <div className="absolute top-1/3 left-0 w-[500px] h-[500px] bg-amber-500/4 rounded-full blur-[140px]" />
        <div className="absolute bottom-0 right-0 w-[600px] h-[600px] bg-emerald-500/5 rounded-full blur-[150px]" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto">
        <SectionHeader
          eyebrow="AI at Work"
          accent="amber"
          title={
            <>
              <span style={{ color: 'var(--text-primary)' }}>AIBots in </span>
              <span className="text-gradient">Action</span>
            </>
          }
          subtitle="Our proprietary AIBots automate critical workflows — inventory, scheduling, production — with real-time analytics and intelligent decision-making."
        />

        <div className="grid lg:grid-cols-5 gap-10 items-center">
          {/* Terminal */}
          <div className="lg:col-span-3" style={{ perspective: '1200px' }}>
            <div ref={terminalRef} className="code-window" style={{ borderColor: 'rgba(74,222,128,0.28)' }}>
              {/* Title bar */}
              <div className="flex items-center gap-2 px-5 py-3.5 border-b border-white/5 bg-white/[0.02]">
                <span className="w-3 h-3 rounded-full bg-rose-500/80" />
                <span className="w-3 h-3 rounded-full bg-amber-400/80" />
                <span className="w-3 h-3 rounded-full bg-emerald-500/80" />
                <span className="ml-3 text-xs font-medium text-slate-400 font-mono tracking-wider">vtechedge — aibots_automation.py</span>
                <span className="ml-auto flex items-center gap-1.5 text-[10px] uppercase tracking-widest" style={{ color: 'var(--bolt-color)' }}>
                  <LightningBolt className="w-3 h-3" /> running
                </span>
              </div>

              {/* Code body */}
              <div className="p-6 md:p-8 font-mono text-[13px] md:text-sm leading-[1.9] overflow-x-auto">
                <div className="flex gap-4">
                  {/* Line numbers */}
                  <div className="select-none text-right text-slate-600">
                    {codeLines.map((_, i) => (
                      <div key={i}>{i + 1}</div>
                    ))}
                  </div>
                  {/* Code lines */}
                  <div className="flex-1">
                    {rendered.map((line, i) => (
                      <div key={i} className={`code-glow-line ${line.active ? 'active' : ''}`}>
                        <span className={line.color}>
                          {line.visible}
                          {line.active && <span className="code-cursor" />}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Bottom status bar */}
              <div className="flex items-center justify-between px-5 py-3 border-t border-white/5 bg-white/[0.02] text-[11px] font-mono text-slate-500">
                <span>python 3.12 • aibots-core v2.4</span>
                <span className="flex items-center gap-1.5">
                  <LightningBolt className="w-3 h-3" fast /> Health Canada compliant
                </span>
              </div>
            </div>
          </div>

          {/* Stats */}
          <div className="lg:col-span-2 grid grid-cols-2 gap-4">
            {stats.map(stat => (
              <div key={stat.label} className="code-stat glass-card rounded-2xl p-6 text-center electric-border">
                <div className="text-3xl md:text-4xl font-extrabold font-display text-gradient">{stat.value}</div>
                <div className="text-xs mt-2 uppercase tracking-widest" style={{ color: 'var(--text-muted-2)' }}>{stat.label}</div>
              </div>
            ))}
            <div className="col-span-2 glass-card rounded-2xl p-6 text-center">
              <p className="text-sm leading-relaxed" style={{ color: 'var(--text-muted)' }}>
                <span className="font-bold" style={{ color: 'var(--text-primary)' }}>Real-time analytics</span> for performance monitoring — every automation reports back, learns, and optimizes itself.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
