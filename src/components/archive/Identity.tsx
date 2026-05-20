import { GlitchText } from './GlitchText';
import { TypingText } from './TypingText';

export function Identity() {
  return (
    <div className="space-y-6 text-sm text-foreground/70 font-mono">
      {/* Header */}
      <div className="border-b border-border pb-4 mb-4">
        <div className="text-xs text-muted-foreground uppercase tracking-widest mb-1">ID: ARCHIVE_OF_ADI</div>
        <div className="text-xs text-muted-foreground uppercase tracking-widest mb-1">SYSTEM VERSION: 2.0.26</div>
        <div className="text-xs text-primary uppercase tracking-widest animate-pulse">STATUS: LIVE RECONSTRUCTION</div>
      </div>

      {/* Identity */}
      <div className="space-y-2">
        <h3 className="text-primary text-lg uppercase tracking-widest mb-4">
          <GlitchText text="[IDENTITY]" />
        </h3>
        <div className="text-xs text-muted-foreground uppercase tracking-widest mb-4">
          SUBJECT: ADI<br/>
          STATUS: ACTIVE // ROLE: SYSTEM ARCHITECT
        </div>
        <div className="leading-relaxed text-foreground/70 min-h-[60px]">
          <TypingText 
            text="Data reconstruction complete. Subject identified as a high-functioning developer operating across frontend systems, cloud infrastructure, and unconventional interface design." 
            speed={10} 
          />
        </div>
        <div className="mt-4 text-foreground/60">
          <TypingText text="Behavioral pattern indicates:" delay={1500} speed={10} />
          <ul className="list-none mt-2 space-y-1 ml-4 border-l border-border pl-4">
            <li><TypingText text="— Preference for non-standard UI structures" delay={2000} speed={10} /></li>
            <li><TypingText text="— Tendency to bypass traditional design logic" delay={2500} speed={10} /></li>
            <li><TypingText text="— Focus on immersive, system-level experiences" delay={3000} speed={10} /></li>
          </ul>
        </div>
        <div className="mt-6 text-primary font-medium">
          <TypingText text="Subject does not follow frameworks." delay={4000} speed={20} /><br/>
          <TypingText text="Subject redefines them." delay={4500} speed={20} />
        </div>
      </div>

      <div className="h-px w-full bg-border my-6" />

      {/* Capabilities */}
      <div className="space-y-2">
        <h3 className="text-primary text-lg uppercase tracking-widest mb-4">
          <GlitchText text="[CAPABILITIES]" />
        </h3>
        <ul className="list-none space-y-2 text-foreground/60">
          <li>— Full Stack System Design</li>
          <li>— API Manipulation & Integration</li>
          <li>— Cloud Infrastructure (Edge / Serverless)</li>
          <li>— Experimental UI/UX Engineering</li>
          <li>— Performance Optimization</li>
        </ul>
      </div>

      <div className="h-px w-full bg-border my-6" />

      {/* Log Entries */}
      <div className="space-y-2">
        <h3 className="text-primary text-lg uppercase tracking-widest mb-4">
          <GlitchText text="[LOG_ENTRIES]" />
        </h3>
        <div className="space-y-2 text-muted-foreground text-xs">
          <p>[LOG_01]: "I build systems, not just websites."</p>
          <p>[LOG_02]: "Interfaces should feel like environments."</p>
          <p>[LOG_03]: "If it looks normal, it's already outdated."</p>
        </div>
      </div>

      <div className="h-px w-full bg-border my-6" />

      {/* Current State */}
      <div className="space-y-2">
        <h3 className="text-primary text-lg uppercase tracking-widest mb-4">
          <GlitchText text="[CURRENT_STATE]" />
        </h3>
        <div className="grid grid-cols-2 gap-2 text-xs">
          <div className="text-muted-foreground">NODE:</div><div className="text-primary">WTFADI.IN</div>
          <div className="text-muted-foreground">ACCESS LEVEL:</div><div className="text-primary">PARTIAL</div>
          <div className="text-muted-foreground">THREAT LEVEL:</div><div className="text-primary">UNKNOWN</div>
          <div className="text-muted-foreground">OBJECTIVE:</div><div className="text-primary animate-pulse">EVOLUTION</div>
        </div>
      </div>

      {/* Warning */}
      <div className="mt-8 p-4 border border-destructive/30 bg-destructive/5 text-destructive text-xs">
        <TypingText text="> WARNING:" delay={5000} speed={20} /><br/>
        <TypingText text="> Subject operates outside conventional boundaries." delay={5500} speed={20} /><br/>
        <TypingText text="> Interaction may result in unexpected outcomes." delay={6000} speed={20} />
      </div>
    </div>
  );
}
