import { motion } from 'framer-motion';
import { Mail, Github, Instagram, ExternalLink, Terminal } from 'lucide-react';

const links = [
  { label: 'EMAIL', value: 'aditya@wtfadi.in', href: 'mailto:aditya@wtfadi.in', icon: Mail, status: 'OPEN' },
  { label: 'GITHUB', value: 'github.com/wtfadi', href: 'https://github.com/wtfadi', icon: Github, status: 'ACTIVE' },
  { label: 'INSTAGRAM', value: '@xpz_xz', href: 'https://www.instagram.com/xpz_xz/', icon: Instagram, status: 'LIVE' },
];

export function Transmission() {
  return (
    <div className="space-y-5">
      <div className="flex items-center gap-2 text-xs text-muted-foreground uppercase tracking-widest mb-2">
        <Terminal className="w-3 h-3" />
        <span>Scanning available channels...</span>
        <span className="ml-auto flex items-center gap-1.5">
          <span className="w-1.5 h-1.5 bg-accent-green rounded-full animate-pulse" />
          {links.length} found
        </span>
      </div>

      <div className="space-y-2">
        {links.map((link, i) => (
          <motion.a
            key={link.label}
            href={link.href}
            target="_blank"
            rel="noopener noreferrer"
            initial={{ opacity: 0, x: -8 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: i * 0.12, duration: 0.4 }}
            className="group relative block border border-border bg-card hover:bg-surface-hover hover:border-primary/60 transition-all duration-300 p-4 overflow-hidden"
          >
            {/* Animated left accent bar */}
            <div className="absolute left-0 top-0 bottom-0 w-[2px] bg-muted-foreground/20 group-hover:bg-primary transition-colors duration-300" />

            <div className="flex items-center gap-4 pl-3">
              {/* Icon container */}
              <div className="relative flex items-center justify-center w-8 h-8 border border-border group-hover:border-primary/40 bg-secondary/50 group-hover:bg-primary/5 transition-all duration-300">
                <link.icon className="w-3.5 h-3.5 text-muted-foreground group-hover:text-primary transition-colors duration-300" />
              </div>

              {/* Content */}
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 mb-0.5">
                  <span className="text-[10px] text-dim uppercase tracking-[0.25em] font-medium">
                    {link.label}
                  </span>
                  <span className="text-[9px] px-1.5 py-0.5 border border-border text-muted-foreground tracking-widest group-hover:border-primary/30 group-hover:text-primary/70 transition-colors">
                    {link.status}
                  </span>
                </div>
                <span className="text-sm text-foreground/70 group-hover:text-primary transition-colors duration-300 truncate block">
                  {link.value}
                </span>
              </div>

              {/* Arrow */}
              <ExternalLink className="w-3.5 h-3.5 text-dim opacity-0 group-hover:opacity-100 group-hover:text-primary transition-all duration-300 translate-x-1 group-hover:translate-x-0 flex-shrink-0" />
            </div>

            {/* Subtle hover glow */}
            <div className="absolute inset-0 bg-gradient-to-r from-primary/[0.02] to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />
          </motion.a>
        ))}
      </div>

      <div className="text-[10px] text-dim tracking-widest uppercase pt-2 border-t border-border/50">
        All channels encrypted // Response time: &lt;24h
      </div>
    </div>
  );
}
