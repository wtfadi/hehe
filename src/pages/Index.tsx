import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { SystemOverlay } from '@/components/archive/SystemOverlay';
import { Panel } from '@/components/archive/Panel';
import { Telemetry } from '@/components/archive/Telemetry';
import { Identity } from '@/components/archive/Identity';
import { Artifacts } from '@/components/archive/Artifacts';
import { Signals } from '@/components/archive/Signals';
import { Transmission } from '@/components/archive/Transmission';
import { YearProgress } from '@/components/archive/YearProgress';
import { GlitchText } from '@/components/archive/GlitchText';

type ActivePanel = 'identity' | 'artifacts' | 'signals' | 'transmission' | null;

const Index = () => {
  const [activePanel, setActivePanel] = useState<ActivePanel>(null);

  const renderContent = (id: ActivePanel) => {
    switch (id) {
      case 'identity': return <Identity />;
      case 'artifacts': return <Artifacts />;
      case 'signals': return <Signals />;
      case 'transmission': return <Transmission />;
      default: return null;
    }
  };

  return (
    <div className="min-h-screen bg-background text-foreground p-3 sm:p-8 font-mono relative">
      <SystemOverlay />
      
      <div className="max-w-7xl mx-auto relative z-10">
        <header className="mb-6 sm:mb-12 border-b border-border pb-4 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <h1 className="text-xl sm:text-4xl font-bold tracking-widest sm:tracking-[0.3em] uppercase mb-2 text-primary">
              <GlitchText text="ARCHIVE OF ADI" />
            </h1>
            <p className="text-[10px] sm:text-sm text-muted-foreground tracking-widest uppercase">
              System Version 2.0.26 // Live Reconstruction
            </p>
          </div>
          <div className="text-right">
            <div className="text-[10px] text-dim tracking-widest uppercase">
              Node: wtfadi.in
            </div>
            <div className="text-[10px] text-dim tracking-widest uppercase flex items-center justify-end gap-2">
              <span className="w-1.5 h-1.5 bg-accent-green rounded-full animate-pulse" />
              Online
            </div>
          </div>
        </header>

        <AnimatePresence mode="wait">
          {activePanel ? (
            <motion.div
              key="detail-view"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="space-y-6"
            >
              <button 
                onClick={() => setActivePanel(null)}
                className="text-xs uppercase tracking-widest text-muted-foreground hover:text-primary transition-colors flex items-center gap-2 py-2 px-1 -ml-1"
              >
                <span>←</span> Return to System Grid
              </button>
              
              <Panel 
                id={activePanel} 
                title={activePanel.toUpperCase()} 
                isActive={true}
              >
                {renderContent(activePanel)}
              </Panel>
            </motion.div>
          ) : (
            <motion.div
              key="grid-view"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="grid grid-cols-1 md:grid-cols-2 gap-3 sm:gap-6"
            >
              <div className="space-y-3 sm:space-y-6">
                <Panel 
                  id="identity" 
                  title="IDENTITY FRAGMENT" 
                  onClick={() => setActivePanel('identity')}
                >
                  <div className="text-sm text-foreground/60 line-clamp-3">
                    Data reconstruction successful. Subject identified as a frontend architect and creative developer. 
                    Click to view full identity matrix.
                  </div>
                </Panel>

                <Panel 
                  id="artifacts" 
                  title="ARTIFACT VAULT" 
                  onClick={() => setActivePanel('artifacts')}
                >
                  <div className="text-sm text-foreground/60">
                    4 archived projects found.
                  </div>
                </Panel>

                <Panel 
                  id="signals" 
                  title="SIGNAL READINGS" 
                  onClick={() => setActivePanel('signals')}
                >
                  <div className="text-sm text-foreground/60">
                    Skill matrix decoded.
                  </div>
                </Panel>

                <Panel id="year-progress" title="YEAR PROGRESS">
                  <YearProgress />
                </Panel>
              </div>

              <div className="space-y-3 sm:space-y-6">
                <Panel id="telemetry" title="SYSTEM TELEMETRY">
                  <Telemetry />
                </Panel>

                <Panel 
                  id="transmission" 
                  title="TRANSMISSION CHANNEL" 
                  onClick={() => setActivePanel('transmission')}
                >
                  <div className="text-sm text-foreground/60">
                    Secure line available.
                  </div>
                </Panel>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
};

export default Index;
