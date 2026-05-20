import { motion } from 'framer-motion';

const SIGNALS = [
  { name: 'Python', strength: 92 },
  { name: 'C / C++', strength: 80 },
  { name: 'Bash / Shell Scripting', strength: 90 },
  { name: 'Docker / Kubernetes', strength: 85 },
  { name: 'Linux / Networking', strength: 95 },
  { name: 'CI/CD & Automation', strength: 88 },
  { name: 'Pentesting / VAPT', strength: 82 },
  { name: 'Cloud Security (AWS/GCP)', strength: 78 },
];

export function Signals() {
  return (
    <div className="space-y-6">
      <div className="text-xs text-muted-foreground uppercase tracking-widest">
        Decoding skill matrix...
      </div>
      <div className="space-y-4">
        {SIGNALS.map((signal, i) => (
          <div key={signal.name} className="space-y-1.5">
            <div className="flex justify-between text-xs uppercase tracking-widest">
              <span className="text-foreground/80">{signal.name}</span>
              <span className="text-muted-foreground font-mono">{signal.strength}%</span>
            </div>
            <div className="h-[3px] w-full bg-secondary border border-border relative overflow-hidden">
              <motion.div 
                className="absolute top-0 left-0 h-full bg-primary"
                initial={{ width: 0 }}
                animate={{ width: `${signal.strength}%` }}
                transition={{ duration: 1, delay: i * 0.15, ease: 'easeOut' }}
              />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
