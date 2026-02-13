interface StartScreenProps {
  onStart: () => void;
}

export function StartScreen({ onStart }: StartScreenProps) {
  return (
    <div className="absolute inset-0 z-20 flex flex-col items-center justify-center bg-background/90 backdrop-blur-sm rounded-lg">
      <h2 className="text-4xl font-bold text-primary mb-2 tracking-tight">Coin Collector</h2>
      <p className="text-muted-foreground text-sm mb-6 max-w-xs text-center">
        Collect coins to earn points! Different coins have different values.
      </p>

      <div className="flex flex-col gap-2 mb-8 text-sm">
        <div className="flex items-center gap-3">
          <div className="w-6 h-6 rounded-full flex items-center justify-center text-[10px] font-bold"
            style={{ background: "hsl(45 100% 55%)", color: "hsl(35 80% 25%)" }}>G</div>
          <span className="text-foreground">Gold — <span className="text-primary font-semibold">3 points</span></span>
        </div>
        <div className="flex items-center gap-3">
          <div className="w-5 h-5 rounded-full flex items-center justify-center text-[9px] font-bold"
            style={{ background: "hsl(220 10% 70%)", color: "hsl(220 10% 25%)" }}>S</div>
          <span className="text-foreground">Silver — <span className="text-secondary font-semibold">2 points</span></span>
        </div>
        <div className="flex items-center gap-3">
          <div className="w-4 h-4 rounded-full flex items-center justify-center text-[8px] font-bold"
            style={{ background: "hsl(25 50% 50%)", color: "hsl(25 40% 20%)" }}>B</div>
          <span className="text-foreground">Bronze — <span className="text-muted-foreground font-semibold">1 point</span></span>
        </div>
      </div>

      <button
        onClick={onStart}
        className="px-8 py-3 rounded-lg bg-primary text-primary-foreground font-bold text-lg hover:opacity-90 transition-opacity"
        style={{ boxShadow: "0 0 20px hsl(45 100% 55% / 0.3)" }}
      >
        Start Game
      </button>

      <p className="text-muted-foreground text-xs mt-4">
        Use <kbd className="px-1 py-0.5 rounded bg-muted text-foreground font-mono text-[10px]">WASD</kbd> or{" "}
        <kbd className="px-1 py-0.5 rounded bg-muted text-foreground font-mono text-[10px]">Arrow Keys</kbd> to move
      </p>
      <p className="text-muted-foreground text-xs mt-1">On mobile, use the on-screen controls</p>
    </div>
  );
}
