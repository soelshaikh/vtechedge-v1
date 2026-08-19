import { Heart, Droplets, Activity, Thermometer } from 'lucide-react';
import EcgLine from './EcgLine';

const vitals = [
  { icon: Heart, label: 'Heart Rate', value: '72', unit: 'bpm', heartbeat: true },
  { icon: Droplets, label: 'SpO₂', value: '98', unit: '%' },
  { icon: Activity, label: 'Blood Pressure', value: '120/80', unit: 'mmHg' },
  { icon: Thermometer, label: 'Temperature', value: '36.8', unit: '°C' },
];

export default function VitalsMonitor({ className = '' }: { className?: string }) {
  return (
    <div className={`code-window ${className}`} style={{ borderColor: 'rgba(45,212,191,0.28)' }}>
      {/* Header */}
      <div className="flex items-center gap-2 px-5 py-3.5 border-b border-white/5 bg-white/[0.02]">
        <span className="w-2.5 h-2.5 rounded-full bg-rose-500 animate-pulse" />
        <span className="text-xs font-semibold text-slate-300 tracking-widest uppercase font-mono">
          Patient Vitals — Live Monitor
        </span>
        <span className="ml-auto flex items-center gap-1.5 text-[10px] uppercase tracking-widest text-emerald-400 font-mono">
          <Heart className="heartbeat w-3.5 h-3.5" /> AIBot Monitored
        </span>
      </div>

      {/* ECG waveform */}
      <div className="px-4 pt-4">
        <EcgLine className="w-full h-16" />
      </div>

      {/* Vitals grid */}
      <div className="grid grid-cols-2 gap-3 p-4 md:p-5">
        {vitals.map(v => (
          <div key={v.label} className="rounded-xl bg-white/[0.03] border border-white/5 p-3.5 hover:border-teal-400/30 transition-colors">
            <div className="flex items-center gap-2 mb-1.5">
              <v.icon className={`w-4 h-4 text-teal-400 ${v.heartbeat ? 'heartbeat' : ''}`} />
              <span className="text-[10px] uppercase tracking-widest text-slate-500 font-mono">{v.label}</span>
            </div>
            <div className="flex items-baseline gap-1">
              <span className="text-2xl font-bold text-gradient font-display">{v.value}</span>
              <span className="text-xs text-slate-500 font-mono">{v.unit}</span>
            </div>
          </div>
        ))}
      </div>

      {/* Footer */}
      <div className="flex items-center justify-between px-5 py-3 border-t border-white/5 bg-white/[0.02] text-[11px] font-mono text-slate-500">
        <span>auto-report → physician dashboard</span>
        <span className="flex items-center gap-1.5 text-emerald-400">
          <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" /> Health Canada compliant
        </span>
      </div>
    </div>
  );
}
