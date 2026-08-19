import { useState, useEffect, useRef } from 'react';
import { ArrowRight, Sparkles, Mail, Building2, MessageSquare } from 'lucide-react';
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
        {/* Blog */}
        <SectionHeader
          eyebrow="Insights"
          accent="emerald"
          title={
            <>
              <span style={{ color: 'var(--text-primary)' }}>Thought </span>
              <span className="text-gradient">Leadership</span>
            </>
          }
          className="mb-10"
        />
        <div className="text-center mb-16">
          <div className="grid md:grid-cols-3 gap-6">
            {blog.posts.map((post, i) => (
              <div key={post.title} className="glass-card rounded-2xl overflow-hidden text-left hover:-translate-y-1 transition-transform duration-300 cursor-pointer group">
                <div className="relative h-40 overflow-hidden">
                  <img
                    src={[images.robotHand, images.labWhiteboard, images.onlineShopping][i]}
                    alt={post.title}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[var(--bg-base)]/85 to-transparent" />
                  <span className="absolute top-3 left-3 text-xs font-semibold px-2.5 py-1 rounded-full backdrop-blur-sm" style={{ color: 'var(--tag-text)', background: 'var(--glass-bg)' }}>{post.category}</span>
                </div>
                <div className="p-6">
                  <h4 className="font-bold text-lg mb-2 leading-snug" style={{ color: 'var(--text-primary)' }}>{post.title}</h4>
                  <div className="flex items-center gap-2 text-xs" style={{ color: 'var(--text-muted-2)' }}>
                    <span>{post.date}</span>
                    <span>•</span>
                    <span>5 min read</span>
                  </div>
                </div>
              </div>
            ))}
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
                <div className="w-20 h-20 rounded-full bg-gradient-to-br from-teal-500 to-sky-500 flex items-center justify-center mx-auto mb-6"><Sparkles className="w-10 h-10 text-white" /></div>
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
                <button type="submit" className="w-full py-4 rounded-xl bg-gradient-to-r from-teal-500 to-sky-500 text-white font-bold text-lg hover:shadow-xl hover:shadow-sky-500/20 transition-all duration-300 flex items-center justify-center gap-2 hover:scale-[1.02] active:scale-[0.98]">Send Message <ArrowRight className="w-5 h-5" /></button>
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
