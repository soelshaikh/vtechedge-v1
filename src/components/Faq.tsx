import { useState } from 'react';
import { Plus, ShieldCheck, Bot, Rocket, ShoppingCart, Server, Lock } from 'lucide-react';
import SectionHeader from './SectionHeader';

const faqs = [
  {
    icon: ShieldCheck,
    q: 'How do you ensure Health Canada & FDA compliance?',
    a: 'Compliance is built into every engagement. We guide you through licensing, permits, product registrations, labeling, and GMP documentation — with validation checkpoints at every milestone. Our consultants have deep regulatory experience across pharmaceuticals, cosmetics, and supplements.',
  },
  {
    icon: Bot,
    q: 'What exactly are AIBots and where do they work best?',
    a: 'AIBots are our proprietary automation agents — RPA-style bots that handle repetitive workflows like inventory tracking, patient scheduling, claims processing, and production line reporting. They integrate with your existing EHR/ERP systems, run 24/7, and report in real time to a monitoring dashboard.',
  },
  {
    icon: Rocket,
    q: 'How fast can you launch my startup or eCommerce store?',
    a: 'A typical MVP launches in 4–6 weeks using our rapid development framework. Full eCommerce builds — including marketplace onboarding on Amazon and Walmart — usually take 8–12 weeks, including branding, cataloging, and fulfillment setup.',
  },
  {
    icon: ShoppingCart,
    q: 'Do you handle Amazon / Walmart marketplace management?',
    a: 'Yes — end to end. Platform setup, product listing & cataloging, digital shelf optimization, inventory sync, pricing strategy, sales analytics, and channel optimization. We also design your own D2C storefront and connect it to marketplaces.',
  },
  {
    icon: Server,
    q: 'What IT support do you provide for clinics & pharmacies?',
    a: 'Complete IT infrastructure — networks, hardware procurement, cloud workspaces, cybersecurity, backup & restore, and patient-management system integration. All designed with healthcare privacy standards in mind and monitored proactively.',
  },
  {
    icon: Lock,
    q: 'How do you handle data security & patient privacy?',
    a: 'We align with PIPEDA, HIPAA, and PHIPA frameworks. Encryption at rest and in transit, role-based access controls, audit trails, and secure cloud architecture are standard on every healthcare project we deliver.',
  },
];

export default function Faq() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section className="relative py-24 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto">
        <SectionHeader
          eyebrow="FAQ"
          accent="amber"
          title={
            <>
              <span style={{ color: 'var(--text-primary)' }}>Common </span>
              <span className="text-gradient">Questions</span>
            </>
          }
          subtitle="Everything you need to know before we start building together."
        />

        <div className="space-y-3">
          {faqs.map((f, i) => {
            const isOpen = open === i;
            return (
              <div
                key={f.q}
                className="glass-card rounded-2xl overflow-hidden"
                style={isOpen ? { borderColor: 'var(--border-card-hover)' } : undefined}
              >
                <button
                  onClick={() => setOpen(isOpen ? null : i)}
                  className="w-full flex items-center gap-4 p-5 md:p-6 text-left"
                  aria-expanded={isOpen}
                  aria-controls={`faq-body-${i}`}
                >
                  <span
                    className="w-10 h-10 rounded-xl flex items-center justify-center shrink-0"
                    style={{ background: 'var(--icon-bg)' }}
                  >
                    <f.icon className="w-5 h-5 accent-teal" />
                  </span>

                  <span
                    className="flex-1 font-semibold text-base md:text-lg tracking-tight text-left"
                    style={{ color: 'var(--text-primary)' }}
                  >
                    {f.q}
                  </span>

                  {/* CSS-only rotate — no Framer Motion */}
                  <span
                    className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 faq-icon ${isOpen ? 'faq-icon-open' : ''}`}
                    style={{ background: 'var(--icon-bg)' }}
                    aria-hidden="true"
                  >
                    <Plus className="w-4 h-4 accent-teal" />
                  </span>
                </button>

                {/* CSS max-height accordion — no Framer Motion */}
                <div
                  id={`faq-body-${i}`}
                  role="region"
                  className={`faq-answer ${isOpen ? 'open' : ''}`}
                >
                  <p
                    className="px-5 pb-6 md:px-6 md:pl-[4.5rem] text-sm md:text-base leading-relaxed"
                    style={{ color: 'var(--text-muted)' }}
                  >
                    {f.a}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
