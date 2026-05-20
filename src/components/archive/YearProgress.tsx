import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';

export function YearProgress() {
  const [now, setNow] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => setNow(new Date()), 60000);
    return () => clearInterval(timer);
  }, []);

  const year = now.getFullYear();
  const start = new Date(year, 0, 1).getTime();
  const end = new Date(year + 1, 0, 1).getTime();
  const elapsed = now.getTime() - start;
  const total = end - start;
  const percent = (elapsed / total) * 100;
  const daysLeft = Math.ceil((end - now.getTime()) / (1000 * 60 * 60 * 24));
  const daysPassed = Math.floor(elapsed / (1000 * 60 * 60 * 24));

  return (
    <div className="text-xs font-mono space-y-3">
      <div className="flex justify-between text-xs uppercase tracking-widest">
        <span className="text-foreground/80">Year {year}</span>
        <span className="text-muted-foreground font-mono">{percent.toFixed(2)}%</span>
      </div>
      <div className="h-[3px] w-full bg-secondary border border-border relative overflow-hidden">
        <motion.div
          className="absolute top-0 left-0 h-full bg-primary"
          initial={{ width: 0 }}
          animate={{ width: `${percent}%` }}
          transition={{ duration: 1, ease: 'easeOut' }}
        />
      </div>
      <div className="flex justify-between text-muted-foreground text-[10px]">
        <span>{daysPassed} days elapsed</span>
        <span className="text-primary">{daysLeft} days remaining</span>
      </div>
    </div>
  );
}
