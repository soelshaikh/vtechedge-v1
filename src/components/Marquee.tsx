import { HeartPulse, Pill, Stethoscope, Bot, Store, ShieldCheck, Cloud, Microscope, Rocket, FlaskConical, Globe, ShoppingCart } from 'lucide-react';
import { Plus } from 'lucide-react';

const items = [
  { icon: Microscope, label: 'AI Drug Discovery' },
  { icon: Stethoscope, label: 'Pharmacy Automation' },
  { icon: HeartPulse, label: 'Clinical Trial Analytics' },
  { icon: ShieldCheck, label: 'Health Canada Compliance' },
  { icon: ShoppingCart, label: 'Amazon & eCommerce' },
  { icon: Rocket, label: 'Startup Launchpad' },
  { icon: Cloud, label: 'Cloud & Cybersecurity' },
  { icon: FlaskConical, label: 'Cosmetics & Skincare' },
  { icon: Pill, label: 'Supplements & Wellness' },
  { icon: Bot, label: 'AIBots RPA' },
  { icon: Store, label: 'Medical Center IT' },
  { icon: Globe, label: 'Global Market Entry' },
];

function TickerRow() {
  return (
    <>
      {items.map(item => (
        <div key={item.label} className="flex items-center gap-3 shrink-0">
          <span className="capsule" style={{ padding: '0.6rem 1.2rem', fontSize: '0.95rem' }}>
            <item.icon className="w-4 h-4 mr-2 accent-teal" />
            {item.label}
          </span>
          <Plus className="w-3.5 h-3.5 accent-teal" style={{ opacity: 0.6 }} />
        </div>
      ))}
    </>
  );
}

export default function Marquee() {
  return (
    <div className="py-10 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <p className="text-center text-xs md:text-sm uppercase tracking-[0.35em] mb-6" style={{ color: 'var(--text-muted-2)' }}>
          Everything your health brand needs — in one place
        </p>
        <div className="marquee">
          <div className="marquee-track">
            <TickerRow />
            <TickerRow />
          </div>
        </div>
      </div>
    </div>
  );
}
