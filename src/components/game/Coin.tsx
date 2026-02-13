export type CoinTier = "gold" | "silver" | "bronze";

export interface CoinData {
  id: number;
  x: number;
  y: number;
  collected: boolean;
  collecting: boolean;
  animDelay: number;
  tier: CoinTier;
}

const TIER_CONFIG: Record<CoinTier, { value: number; symbol: string; size: number; gradient: string; glow: string; textColor: string }> = {
  gold: {
    value: 3,
    symbol: "G",
    size: 28,
    gradient: "radial-gradient(circle at 35% 35%, hsl(50 100% 75%), hsl(45 100% 55%), hsl(38 100% 40%))",
    glow: "0 0 14px hsl(45 100% 55% / 0.7), inset 0 -2px 4px hsl(38 100% 30% / 0.4)",
    textColor: "hsl(35 80% 25%)",
  },
  silver: {
    value: 2,
    symbol: "S",
    size: 24,
    gradient: "radial-gradient(circle at 35% 35%, hsl(220 10% 85%), hsl(220 10% 65%), hsl(220 10% 50%))",
    glow: "0 0 10px hsl(220 10% 70% / 0.6), inset 0 -2px 4px hsl(220 10% 40% / 0.4)",
    textColor: "hsl(220 10% 25%)",
  },
  bronze: {
    value: 1,
    symbol: "B",
    size: 20,
    gradient: "radial-gradient(circle at 35% 35%, hsl(25 60% 60%), hsl(25 50% 45%), hsl(25 40% 32%))",
    glow: "0 0 8px hsl(25 50% 45% / 0.5), inset 0 -2px 4px hsl(25 40% 25% / 0.4)",
    textColor: "hsl(25 40% 20%)",
  },
};

export function getCoinValue(tier: CoinTier): number {
  return TIER_CONFIG[tier].value;
}

export function Coin({ data }: { data: CoinData }) {
  if (data.collected) return null;

  const config = TIER_CONFIG[data.tier];

  return (
    <div
      className={`absolute ${data.collecting ? "animate-coin-collect" : "animate-coin-float animate-pulse-glow"}`}
      style={{
        left: data.x,
        top: data.y,
        width: config.size,
        height: config.size,
        animationDelay: data.collecting ? "0s" : `${data.animDelay}s`,
      }}
    >
      <div
        className="animate-coin-spin w-full h-full rounded-full flex items-center justify-center font-bold"
        style={{
          background: config.gradient,
          boxShadow: config.glow,
          color: config.textColor,
          fontSize: config.size * 0.38,
          animationDelay: `${data.animDelay * 0.5}s`,
        }}
      >
        {config.symbol}
      </div>
    </div>
  );
}
