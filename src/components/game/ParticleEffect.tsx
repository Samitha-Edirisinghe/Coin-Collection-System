import { useEffect, useState } from "react";
import { CoinTier } from "./Coin";

interface Particle {
  id: number;
  x: number;
  y: number;
  angle: number;
  speed: number;
  color: string;
}

const TIER_COLORS: Record<CoinTier, string[]> = {
  gold: ["hsl(45 100% 55%)", "hsl(50 100% 70%)", "hsl(38 100% 45%)"],
  silver: ["hsl(220 10% 75%)", "hsl(220 10% 85%)", "hsl(220 10% 60%)"],
  bronze: ["hsl(25 50% 50%)", "hsl(25 60% 60%)", "hsl(25 40% 40%)"],
};

export interface ParticleData {
  id: number;
  x: number;
  y: number;
  tier: CoinTier;
}

export function ParticleEffect({ data }: { data: ParticleData }) {
  const [particles] = useState<Particle[]>(() => {
    const colors = TIER_COLORS[data.tier];
    return Array.from({ length: 8 }, (_, i) => ({
      id: i,
      x: data.x,
      y: data.y,
      angle: (i / 8) * 360,
      speed: 20 + Math.random() * 20,
      color: colors[i % colors.length],
    }));
  });

  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setVisible(false), 500);
    return () => clearTimeout(timer);
  }, []);

  if (!visible) return null;

  return (
    <>
      {particles.map((p) => (
        <div
          key={p.id}
          className="absolute pointer-events-none animate-particle-burst"
          style={{
            left: p.x + 12,
            top: p.y + 12,
            width: 5,
            height: 5,
            borderRadius: "50%",
            background: p.color,
            boxShadow: `0 0 6px ${p.color}`,
            "--burst-x": `${Math.cos((p.angle * Math.PI) / 180) * p.speed}px`,
            "--burst-y": `${Math.sin((p.angle * Math.PI) / 180) * p.speed}px`,
          } as React.CSSProperties}
        />
      ))}
    </>
  );
}
