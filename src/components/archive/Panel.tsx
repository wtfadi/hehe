import { motion } from 'framer-motion';
import { ReactNode } from 'react';

interface PanelProps {
  id: string;
  title: string;
  children: ReactNode;
  onClick?: () => void;
  isActive?: boolean;
  className?: string;
}

export function Panel({ id, title, children, onClick, isActive, className = '' }: PanelProps) {
  return (
    <motion.div
      layoutId={`panel-${id}`}
      onClick={onClick}
      className={`
        relative border bg-card p-4 sm:p-6 
        transition-colors duration-300 corner-marks
        ${onClick ? 'cursor-pointer hover:border-primary hover:bg-surface-hover' : 'border-border'}
        ${isActive ? 'border-primary bg-surface-hover' : ''}
        ${className}
      `}
      whileHover={onClick ? { scale: 0.998 } : {}}
      whileTap={onClick ? { scale: 0.995 } : {}}
    >
      {/* Extra corner marks (top-right, bottom-left) */}
      <div className="absolute top-0 right-0 w-2 h-2 border-t border-r border-primary" />
      <div className="absolute bottom-0 left-0 w-2 h-2 border-b border-l border-primary" />
      
      <div className="flex justify-between items-center mb-4 border-b border-border pb-2">
        <h2 className="text-xs sm:text-sm tracking-[0.2em] uppercase text-muted-foreground">
          {title}
        </h2>
        <span className="text-[10px] text-dim font-mono">[{id}]</span>
      </div>
      
      <div className="relative z-10">
        {children}
      </div>

      {onClick && (
        <div className="absolute bottom-2 right-3 text-[9px] text-dim tracking-widest uppercase opacity-0 group-hover:opacity-100 transition-opacity">
          ENTER →
        </div>
      )}
    </motion.div>
  );
}
