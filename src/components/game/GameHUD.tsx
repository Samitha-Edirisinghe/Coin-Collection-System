import { CoinTier } from "./Coin";

interface GameHUDProps {
  score: number;
  animating: boolean;
  coinCounts: Record<CoinTier, number>;
}

export function GameHUD({ score, animating, coinCounts }: GameHUDProps) {
  return (
    <div
      className="flex items-center gap-5 px-6 py-3 rounded-xl bg-card border border-primary/20"
      style={{ boxShadow: "0 0 20px hsl(45 100% 55% / 0.08)" }}
    >
      {/* Per-tier counts */}
      <div className="flex items-center gap-4 text-xs">
        <TierBadge tier="gold" count={coinCounts.gold} />
        <TierBadge tier="silver" count={coinCounts.silver} />
        <TierBadge tier="bronze" count={coinCounts.bronze} />
      </div>

      <div className="w-px h-6 bg-border" />

      {/* Total */}
      <div className="flex items-center gap-2">
        <span className="text-muted-foreground font-medium text-sm">Score:</span>
        <span
          className={`text-primary font-bold text-2xl tabular-nums ${animating ? "animate-score-pop" : ""}`}
        >
          {score}
        </span>
      </div>
    </div>
  );
}

const TIER_STYLES: Record<CoinTier, { bg: string; color: string; label: string }> = {
  gold: { bg: "hsl(45 100% 55%)", color: "hsl(35 80% 25%)", label: "G" },
  silver: { bg: "hsl(220 10% 70%)", color: "hsl(220 10% 25%)", label: "S" },
  bronze: { bg: "hsl(25 50% 50%)", color: "hsl(25 40% 20%)", label: "B" },
};

function TierBadge({ tier, count }: { tier: CoinTier; count: number }) {
  const style = TIER_STYLES[tier];
  return (
    <div className="flex items-center gap-1.5">
      <div
        className="w-4 h-4 rounded-full flex items-center justify-center font-bold"
        style={{ background: style.bg, color: style.color, fontSize: 8 }}
      >
        {style.label}
      </div>
      <span className="text-foreground tabular-nums font-semibold">{count}</span>
    </div>
  );
}
