export function SystemOverlay() {
  return (
    <>
      <div className="noise" />
      <div className="scanlines pointer-events-none fixed inset-0 z-50" />
      <div className="fixed bottom-3 right-3 z-50 text-[10px] text-muted-foreground tracking-widest uppercase pointer-events-none font-mono flex items-center gap-2">
        <span className="w-1 h-1 bg-accent-green rounded-full animate-pulse" />
        System Active // Data Recovery In Progress
      </div>
    </>
  );
}
