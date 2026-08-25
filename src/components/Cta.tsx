import { useState, useEffect, useRef } from 'react';
import { ArrowRight, Sparkles, Mail, Building2, MessageSquare, ArrowRight as Arrow } from 'lucide-react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { contact, blog } from '../data/content';
import { images } from '../data/images';
import SectionHeader from './SectionHeader';

gsap.registerPlugin(ScrollTrigger);

export default function Cta() {
  const [formState, setFormState] = useState({ name: '', email: '', company: '', message: '', service: '' });
  const [submitted, setSubmitted] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);
  const formRef = useRef<HTMLFormElement>(null);
  const infoRefs = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    const ctx = gsap.context(() => {
      if (formRef.current) gsap.fromTo(formRef.current, { y: 60, opacity: 0, scale: 0.95 }, { y: 0, opacity: 1, scale: 1, duration: 1, ease: 'power3.out', scrollTrigger: { trigger: sectionRef.current, start: 'top 65%', toggleActions: 'play none none none' } });
      infoRefs.current.forEach((card, i) => { if (!card) return; gsap.fromTo(card, { x: 60, opacity: 0 }, { x: 0, opacity: 1, duration: 0.7, delay: 0.3 + i * 0.15, ease: 'back.out(1.4)', scrollTrigger: { trigger: sectionRef.current, start: 'top 65%', toggleActions: 'play none none none' } }); });
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  const handleSubmit = (e: React.FormEvent) => { e.preventDefault(); setSubmitted(true); };
  const inputClass = "w-full px-4 py-3 rounded-xl border transition-colors";
  const inputStyle = { background: 'var(--input-bg)', borderColor: 'var(--input-border)', color: 'var(--text-primary)' };

  return (
    <section ref={sectionRef} id="contact" className="relative py-24 px-4 sm:px-6 lg:px-8 overflow-hidden">
      <div className="absolute inset-0">
        <div className="absolute top-0 left-1/4 w-[600px] h-[600px] bg-teal-500/6 rounded-full blur-[150px]" />
        <div className="absolute bottom-0 right-1/4 w-[500px] h-[500px] bg-sky-500/5 rounded-full blur-[120px]" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto">
        {/* Blog — Story Flow Diagram */}
        <SectionHeader
          eyebrow="Insights"
          accent="emerald"
          title={
            <>
              <span style={{ color: 'var(--text-primary)' }}>Thought </span>
              <span className="text-gradient">Leadership</span>
            </>
          }
          className="mb-12"
        />

        <div className="mb-20">
          {/* ── Step connector bar (desktop) ── */}
          <div className="hidden md:flex items-center mb-10 px-2">
            {blog.posts.map((post, i) => (
              <div key={post.category} className="flex items-center flex-1 last:flex-none">
                {/* Node */}
                <div className="flex flex-col items-center gap-2 flex-shrink-0">
                  <div
                    className="w-11 h-11 rounded-full flex items-center justify-center font-black font-mono text-sm z-10 relative"
                    style={{
                      background: 'linear-gradient(135deg,#22c55e,#4ade80)',
                      color: '#000',
                      boxShadow: '0 0 24px rgba(74,222,128,0.45)',
                    }}
                  >
                    {String(i + 1).padStart(2, '0')}
                  </div>
                  <span
                    className="text-[0.6rem] font-bold uppercase tracking-[0.2em] whitespace-nowrap"
                    style={{ color: 'var(--accent-primary)' }}
                  >
                    {post.category}
                  </span>
                </div>
                {/* Connector line */}
                {i < blog.posts.length - 1 && (
                  <div className="flex-1 flex items-center mx-3 mt-[-18px]">
                    <div
                      className="flex-1 h-[2px] rounded-full"
                      style={{ background: 'linear-gradient(90deg, #4ade80, rgba(74,222,128,0.2))' }}
                    />
                    <Arrow className="w-3.5 h-3.5 flex-shrink-0 -ml-1" style={{ color: 'rgba(74,222,128,0.4)' }} />
                  </div>
                )}
              </div>
            ))}
          </div>

          {/* ── Magazine editorial cards ── */}
          <div className="grid md:grid-cols-[1.6fr_1fr] gap-4 items-stretch">

            {/* Featured card — large left */}
            {(() => {
              const post = blog.posts[0];
              return (
                <div
                  className="relative group cursor-pointer rounded-3xl overflow-hidden"
                  style={{ minHeight: '460px' }}
                >
                  <img
                    src={images.robotHand}
                    alt={post.title}
                    className="absolute inset-0 w-full h-full object-cover object-center transition-transform duration-700 group-hover:scale-105"
                  />
                  {/* Dark gradient overlay */}
                  <div className="absolute inset-0" style={{ background: 'linear-gradient(160deg, rgba(0,0,0,0.08) 0%, rgba(0,0,0,0.72) 60%, rgba(0,0,0,0.92) 100%)' }} />
                  {/* Green corner glow */}
                  <div className="absolute top-0 right-0 w-40 h-40 rounded-full blur-[80px]" style={{ background: 'rgba(74,222,128,0.18)' }} />

                  {/* Content */}
                  <div className="absolute inset-0 flex flex-col justify-between p-7 md:p-9">
                    {/* Top row */}
                    <div className="flex items-start justify-between">
                      <span
                        className="text-[0.6rem] font-bold uppercase tracking-[0.22em] px-3 py-1.5 rounded-full backdrop-blur-sm"
                        style={{ background: 'rgba(74,222,128,0.18)', border: '1px solid rgba(74,222,128,0.35)', color: '#4ade80' }}
                      >
                        {post.category}
                      </span>
                      <span
                        className="font-black font-mono text-5xl md:text-6xl leading-none select-none"
                        style={{ color: 'rgba(74,222,128,0.12)' }}
                      >
                        01
                      </span>
                    </div>

                    {/* Bottom content */}
                    <div>
                      <h4
                        className="font-extrabold font-display text-2xl md:text-3xl leading-tight mb-4 text-white"
                      >
                        {post.title}
                      </h4>
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2 text-xs" style={{ color: 'rgba(255,255,255,0.45)' }}>
                          <span>{post.date}</span><span>·</span><span>5 min read</span>
                        </div>
                        <span
                          className="flex items-center gap-2 text-sm font-bold px-4 py-2 rounded-full transition-all duration-300 group-hover:gap-3"
                          style={{ background: 'rgba(74,222,128,0.15)', border: '1px solid rgba(74,222,128,0.4)', color: '#4ade80' }}
                        >
                          Read <ArrowRight className="w-3.5 h-3.5" />
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Hover border glow */}
                  <div className="absolute inset-0 rounded-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-400 pointer-events-none"
                    style={{ boxShadow: 'inset 0 0 0 1.5px rgba(74,222,128,0.4)' }} />
                </div>
              );
            })()}

            {/* Right column — two portrait cards */}
            <div className="flex flex-col gap-4">
              {blog.posts.slice(1).map((post, i) => {
                const imgs = [images.labWhiteboard, images.onlineShopping];
                const nums = ['02', '03'];
                return (
                  <div
                    key={post.title}
                    className="relative group cursor-pointer rounded-3xl overflow-hidden flex-1"
                    style={{ minHeight: '218px' }}
                  >
                    <img
                      src={imgs[i]}
                      alt={post.title}
                      className="absolute inset-0 w-full h-full object-cover object-top transition-transform duration-700 group-hover:scale-105"
                    />
                    <div className="absolute inset-0" style={{ background: 'linear-gradient(140deg, rgba(0,0,0,0.05) 0%, rgba(0,0,0,0.65) 55%, rgba(0,0,0,0.9) 100%)' }} />

                    <div className="absolute inset-0 flex flex-col justify-between p-5 md:p-6">
                      {/* Top */}
                      <div className="flex items-start justify-between">
                        <span
                          className="text-[0.55rem] font-bold uppercase tracking-[0.22em] px-2.5 py-1 rounded-full backdrop-blur-sm"
                          style={{ background: 'rgba(74,222,128,0.18)', border: '1px solid rgba(74,222,128,0.3)', color: '#4ade80' }}
                        >
                          {post.category}
                        </span>
                        <span
                          className="font-black font-mono text-3xl leading-none select-none"
                          style={{ color: 'rgba(74,222,128,0.12)' }}
                        >
                          {nums[i]}
                        </span>
                      </div>

                      {/* Bottom */}
                      <div>
                        <h4 className="font-bold text-base md:text-lg leading-snug mb-3 text-white">
                          {post.title}
                        </h4>
                        <div className="flex items-center justify-between">
                          <span className="text-[0.62rem]" style={{ color: 'rgba(255,255,255,0.4)' }}>
                            {post.date} · 5 min read
                          </span>
                          <span
                            className="flex items-center gap-1.5 text-xs font-bold transition-all duration-300 group-hover:gap-2.5"
                            style={{ color: '#4ade80' }}
                          >
                            Read <ArrowRight className="w-3 h-3" />
                          </span>
                        </div>
                      </div>
                    </div>

                    <div className="absolute inset-0 rounded-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-400 pointer-events-none"
                      style={{ boxShadow: 'inset 0 0 0 1.5px rgba(74,222,128,0.4)' }} />
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Contact heading */}
        <SectionHeader
          eyebrow="Get In Touch"
          accent="amber"
          title={
            <>
              <span style={{ color: 'var(--text-primary)' }}>Let's Build </span>
              <span className="text-gradient glow-text">Something Amazing</span>
            </>
          }
          subtitle="Ready to transform your business? Tell us about your project and we'll get back to you within 24 hours."
          className="mb-10"
        />

        <div className="grid lg:grid-cols-5 gap-10">
          <div className="lg:col-span-3">
            {submitted ? (
              <div className="glass rounded-3xl p-12 text-center">
                <div className="w-20 h-20 rounded-full bg-teal-500 flex items-center justify-center mx-auto mb-6"><Sparkles className="w-10 h-10 text-black" /></div>
                <h3 className="text-2xl font-bold font-display mb-3" style={{ color: 'var(--text-primary)' }}>Thank You!</h3>
                <p style={{ color: 'var(--text-muted)' }}>We've received your message and will get back to you within 24 hours.</p>
              </div>
            ) : (
              <form ref={formRef} onSubmit={handleSubmit} className="glass rounded-3xl p-8 md:p-12 space-y-6">
                <div className="grid md:grid-cols-2 gap-6">
                  <div><label className="block text-sm font-medium mb-2" style={{ color: 'var(--text-secondary)' }}>Your Name</label><input type="text" required value={formState.name} onChange={e => setFormState({ ...formState, name: e.target.value })} className={inputClass} style={inputStyle} placeholder="John Doe" /></div>
                  <div><label className="block text-sm font-medium mb-2" style={{ color: 'var(--text-secondary)' }}>Email Address</label><input type="email" required value={formState.email} onChange={e => setFormState({ ...formState, email: e.target.value })} className={inputClass} style={inputStyle} placeholder="john@company.com" /></div>
                </div>
                <div><label className="block text-sm font-medium mb-2" style={{ color: 'var(--text-secondary)' }}>Company</label><input type="text" value={formState.company} onChange={e => setFormState({ ...formState, company: e.target.value })} className={inputClass} style={inputStyle} placeholder="Your Company" /></div>
                <div><label className="block text-sm font-medium mb-2" style={{ color: 'var(--text-secondary)' }}>Service Interested In</label>
                  <select value={formState.service} onChange={e => setFormState({ ...formState, service: e.target.value })} className={inputClass + " appearance-none"} style={inputStyle}>
                    <option value="">Select a service...</option>
                    <option value="business">Business Consulting</option><option value="ai">AI Automation (AIBots)</option><option value="it">IT & Digital Services</option><option value="healthcare">Healthcare & Compliance</option><option value="startup">Startup Launch</option><option value="ecommerce">eCommerce & Marketplace</option><option value="branding">Branding & Marketing</option>
                  </select>
                </div>
                <div><label className="block text-sm font-medium mb-2" style={{ color: 'var(--text-secondary)' }}>Tell Us About Your Project</label><textarea rows={4} required value={formState.message} onChange={e => setFormState({ ...formState, message: e.target.value })} className={inputClass + " resize-none"} style={inputStyle} placeholder="Describe your project, goals, and timeline..." /></div>
                <button type="submit" className="w-full py-4 rounded-xl bg-teal-500 text-black font-bold text-lg hover:bg-teal-400 transition-all duration-200 flex items-center justify-center gap-2 hover:scale-[1.02] active:scale-[0.98]">Send Message <ArrowRight className="w-5 h-5" /></button>
              </form>
            )}
          </div>
          <div className="lg:col-span-2 space-y-6">
            {[{ icon: Mail, title: 'Email Us', details: [contact.email, contact.support] }, { icon: Building2, title: 'Our Locations', details: contact.locations }, { icon: MessageSquare, title: 'Quick Chat', details: ['Schedule a 15-min call', 'Available across time zones'] }].map((info, i) => (
              <div key={info.title} ref={(el) => { infoRefs.current[i] = el; }} className="glass-card rounded-2xl p-6 hover:-translate-y-1 transition-transform duration-300">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-10 h-10 rounded-lg flex items-center justify-center" style={{ background: 'var(--icon-bg)' }}><info.icon className="w-5 h-5 text-teal-400" /></div>
                  <h3 className="font-semibold" style={{ color: 'var(--text-primary)' }}>{info.title}</h3>
                </div>
                <div className="space-y-1">{info.details.map(d => (<p key={d} className="text-sm" style={{ color: 'var(--text-muted)' }}>{d}</p>))}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
