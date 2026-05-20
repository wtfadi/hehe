import { motion } from 'framer-motion';

const ARTIFACTS = [
  { id: 'PRJ-01', name: 'VulnRadar', date: '2025', status: 'DEPLOYED', description: 'Vulnerability scanning and radar detection tool', url: 'https://github.com/wtfadi/VulnRadar' },
  { id: 'PRJ-02', name: 'Autowifi-LPU', date: '2025', status: 'ACTIVE', description: 'Automated WiFi authentication system for LPU', url: 'https://github.com/wtfadi/Autowifi-lpu' },
  { id: 'PRJ-03', name: 'B.Tech Exam Prep AI', date: '2025', status: 'IN-DEV', description: 'AI-powered exam preparation tool for B.Tech students', url: 'https://github.com/wtfadi/B.Tech-Exam-prep-AI' },
  { id: 'PRJ-04', name: 'GC-Checker', date: '2025', status: 'STABLE', description: 'Gift card checker that sends hits to Telegram', url: 'https://github.com/wtfadi/GC-Checker' },
];

export function Artifacts() {
  return (
    <div className="space-y-4">
      <div className="text-xs text-muted-foreground uppercase tracking-widest mb-4">
        Scanning vault... {ARTIFACTS.length} records found.
      </div>
      <div className="grid gap-2">
        {ARTIFACTS.map((artifact, i) => (
          <motion.div 
            key={artifact.id}
            initial={{ opacity: 0, x: -10 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: i * 0.1 }}
            onClick={() => window.open(artifact.url, '_blank')}
            className="group flex flex-col sm:flex-row sm:items-center justify-between p-3 sm:p-4 border border-border hover:border-primary bg-card hover:bg-surface-hover transition-all cursor-pointer"
          >
            <div className="flex-1 mb-2 sm:mb-0">
              <div className="flex items-center gap-3 mb-1">
                <span className="text-[10px] text-dim group-hover:text-primary transition-colors font-mono">[{artifact.id}]</span>
                <span className="text-sm text-foreground/80 group-hover:text-primary transition-colors uppercase tracking-wider">{artifact.name}</span>
              </div>
              <p className="text-xs text-muted-foreground ml-[calc(10px+0.75rem+theme(spacing.3))] sm:ml-0 sm:pl-[calc(3ch+0.75rem)]">{artifact.description}</p>
            </div>
            <div className="flex items-center gap-4 text-xs">
              <span className="text-muted-foreground">{artifact.date}</span>
              <span className={`px-2 py-1 border text-[10px] tracking-widest ${
                artifact.status === 'DEPLOYED' ? 'border-accent-green text-accent-green' :
                artifact.status === 'ACTIVE' ? 'border-primary text-primary' :
                artifact.status === 'IN-DEV' ? 'border-yellow-500 text-yellow-500' :
                'border-border text-muted-foreground'
              }`}>
                {artifact.status}
              </span>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
