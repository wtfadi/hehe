import { useState, useEffect, useRef } from 'react';
import { TypingText } from './TypingText';

interface TelemetryData {
  requests: number;
  bytes: number;
  cachedBytes: number;
  threats: number;
  visitors: number;
  pageViews: number;
}

const FALLBACK_STATS: TelemetryData = {
  requests: 24891,
  bytes: 1073741824,
  cachedBytes: 858993459,
  threats: 47,
  visitors: 3842,
  pageViews: 12450,
};

export function Telemetry() {
  const [bootSequence, setBootSequence] = useState(0);
  const [stats, setStats] = useState<TelemetryData>({
    requests: 0, bytes: 0, cachedBytes: 0, threats: 0, visitors: 0, pageViews: 0
  });
  const [isLive, setIsLive] = useState(false);
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);

  useEffect(() => {
    const timer = setInterval(() => {
      setBootSequence(prev => {
        if (prev >= 3) { clearInterval(timer); return prev; }
        return prev + 1;
      });
    }, 800);
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    if (bootSequence < 3) return;

    const fetchTelemetry = async () => {
      try {
        const res = await fetch('/api/telemetry');
        if (!res.ok) throw new Error('API error');
        const data: TelemetryData = await res.json();
        setStats(data);
        setIsLive(true);
      } catch {
        // Fallback to simulated data
        setStats(FALLBACK_STATS);
        setIsLive(false);
      }
    };

    fetchTelemetry();

    // Refresh every 60s if live
    intervalRef.current = setInterval(fetchTelemetry, 60000);

    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
    };
  }, [bootSequence]);

  const formatBytes = (bytes: number) => {
    if (bytes === 0) return '0 B';
    const k = 1024;
    const sizes = ['B', 'KB', 'MB', 'GB', 'TB'];
    const i = Math.min(Math.floor(Math.log(bytes) / Math.log(k)), sizes.length - 1);
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
  };

  return (
    <div className="text-xs sm:text-sm text-foreground/70 font-mono space-y-2">
      <div className="text-muted-foreground mb-4 space-y-1">
        {bootSequence >= 0 && <div><TypingText text="> connecting to node: wtfadi.in" speed={20} /></div>}
        {bootSequence >= 1 && <div><TypingText text="> retrieving telemetry..." speed={20} /></div>}
        {bootSequence >= 2 && (
          <div className="text-primary">
            <TypingText text={`> connection stable ${isLive ? '[LIVE]' : '[SIMULATED]'}`} speed={20} />
          </div>
        )}
      </div>

      {bootSequence >= 3 && (
        <div className="grid grid-cols-2 gap-x-2 gap-y-4 sm:gap-4 mt-4 border-t border-border pt-4">
          <div>
            <div className="text-muted-foreground text-[10px] uppercase tracking-widest">Unique Visitors</div>
            <div className="text-primary text-sm">{stats.visitors.toLocaleString()}</div>
          </div>
          <div>
            <div className="text-muted-foreground text-[10px] uppercase tracking-widest">Total Requests</div>
            <div className="text-primary text-sm">{stats.requests.toLocaleString()}</div>
          </div>
          <div>
            <div className="text-muted-foreground text-[10px] uppercase tracking-widest">Percent Cached</div>
            <div className="text-primary text-sm">{stats.bytes > 0 ? ((stats.cachedBytes / stats.bytes) * 100).toFixed(2) : '0.00'}%</div>
          </div>
          <div>
            <div className="text-muted-foreground text-[10px] uppercase tracking-widest">Total Data Served</div>
            <div className="text-primary text-sm">{formatBytes(stats.bytes)}</div>
          </div>
          <div>
            <div className="text-muted-foreground text-[10px] uppercase tracking-widest">Data Cached</div>
            <div className="text-primary text-sm">{formatBytes(stats.cachedBytes)}</div>
          </div>
          <div>
            <div className="text-muted-foreground text-[10px] uppercase tracking-widest">Hostile Interactions</div>
            <div className="text-accent-amber text-sm">{stats.threats.toLocaleString()} blocked</div>
          </div>
          <div className="col-span-2 mt-2">
            <div className="text-muted-foreground text-[10px] uppercase tracking-widest">Routing</div>
            <div className="text-primary text-sm flex items-center gap-2">
              <span className={`w-1.5 h-1.5 rounded-full animate-pulse ${isLive ? 'bg-accent-green' : 'bg-accent-amber'}`} />
              {isLive ? 'Live via Cloudflare' : 'Secured via Cloudflare'}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
