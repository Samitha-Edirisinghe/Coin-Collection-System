import { useState, useEffect, useCallback, useRef } from "react";
import { Coin, CoinData, CoinTier, getCoinValue } from "./Coin";
import { Player } from "./Player";
import { GameHUD } from "./GameHUD";
import { ParticleEffect, ParticleData } from "./ParticleEffect";
import { playCollectSound } from "./SoundManager";
import { StartScreen } from "./StartScreen";
import { MobileControls } from "./MobileControls";

const MAP_WIDTH = 800;
const MAP_HEIGHT = 600;
const PLAYER_SIZE = 32;
const PLAYER_SPEED = 4;
const COIN_COUNT = 12;
const RESPAWN_DELAY = 3000;

const TIER_SIZES: Record<CoinTier, number> = { gold: 28, silver: 24, bronze: 20 };

function randomTier(): CoinTier {
  const r = Math.random();
  if (r < 0.2) return "gold";
  if (r < 0.5) return "silver";
  return "bronze";
}

function generateCoins(): CoinData[] {
  const coins: CoinData[] = [];
  for (let i = 0; i < COIN_COUNT; i++) {
    const tier = randomTier();
    coins.push({
      id: i,
      x: 40 + Math.random() * (MAP_WIDTH - 80),
      y: 40 + Math.random() * (MAP_HEIGHT - 80),
      collected: false,
      collecting: false,
      animDelay: Math.random() * 2,
      tier,
    });
  }
  return coins;
}

function checkCollision(
  px: number, py: number, pSize: number,
  cx: number, cy: number, cSize: number
): boolean {
  const dist = Math.hypot(px + pSize / 2 - cx - cSize / 2, py + pSize / 2 - cy - cSize / 2);
  return dist < (pSize + cSize) / 2;
}

let particleIdCounter = 0;

export function GameCanvas() {
  const [started, setStarted] = useState(false);
  const [playerPos, setPlayerPos] = useState({ x: MAP_WIDTH / 2 - PLAYER_SIZE / 2, y: MAP_HEIGHT / 2 - PLAYER_SIZE / 2 });
  const [coins, setCoins] = useState<CoinData[]>(generateCoins);
  const [score, setScore] = useState(0);
  const [coinCounts, setCoinCounts] = useState<Record<CoinTier, number>>({ gold: 0, silver: 0, bronze: 0 });
  const [scoreAnimating, setScoreAnimating] = useState(false);
  const [particles, setParticles] = useState<ParticleData[]>([]);
  const keysRef = useRef<Set<string>>(new Set());

  const handleKeyDown = useCallback((e: KeyboardEvent) => {
    keysRef.current.add(e.key.toLowerCase());
  }, []);

  const handleKeyUp = useCallback((e: KeyboardEvent) => {
    keysRef.current.delete(e.key.toLowerCase());
  }, []);

  useEffect(() => {
    window.addEventListener("keydown", handleKeyDown);
    window.addEventListener("keyup", handleKeyUp);
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      window.removeEventListener("keyup", handleKeyUp);
    };
  }, [handleKeyDown, handleKeyUp]);

  const playerPosRef = useRef(playerPos);
  playerPosRef.current = playerPos;

  useEffect(() => {
    if (!started) return;
    let animId: number;
    const loop = () => {
      const keys = keysRef.current;
      setPlayerPos((prev) => {
        let { x, y } = prev;
        if (keys.has("arrowup") || keys.has("w")) y -= PLAYER_SPEED;
        if (keys.has("arrowdown") || keys.has("s")) y += PLAYER_SPEED;
        if (keys.has("arrowleft") || keys.has("a")) x -= PLAYER_SPEED;
        if (keys.has("arrowright") || keys.has("d")) x += PLAYER_SPEED;
        x = Math.max(0, Math.min(MAP_WIDTH - PLAYER_SIZE, x));
        y = Math.max(0, Math.min(MAP_HEIGHT - PLAYER_SIZE, y));
        return { x, y };
      });

      const pos = playerPosRef.current;
      setCoins((prev) => {
        let anyCollected = false;
        const next = prev.map((coin) => {
          if (coin.collected || coin.collecting) return coin;
          const coinSize = TIER_SIZES[coin.tier];
          if (checkCollision(pos.x, pos.y, PLAYER_SIZE, coin.x, coin.y, coinSize)) {
            anyCollected = true;
            const value = getCoinValue(coin.tier);

            playCollectSound(coin.tier);

            setParticles((p) => [
              ...p,
              { id: particleIdCounter++, x: coin.x, y: coin.y, tier: coin.tier },
            ]);
            setTimeout(() => {
              setParticles((p) => p.slice(1));
            }, 600);

            setScore((s) => s + value);
            setCoinCounts((c) => ({ ...c, [coin.tier]: c[coin.tier] + 1 }));
            setScoreAnimating(true);
            setTimeout(() => setScoreAnimating(false), 300);

            setTimeout(() => {
              setCoins((c) =>
                c.map((cc) => (cc.id === coin.id ? { ...cc, collected: true, collecting: false } : cc))
              );
            }, 300);

            setTimeout(() => {
              const newTier = randomTier();
              setCoins((c) =>
                c.map((cc) =>
                  cc.id === coin.id
                    ? {
                        ...cc,
                        collected: false,
                        collecting: false,
                        x: 40 + Math.random() * (MAP_WIDTH - 80),
                        y: 40 + Math.random() * (MAP_HEIGHT - 80),
                        tier: newTier,
                      }
                    : cc
                )
              );
            }, RESPAWN_DELAY);

            return { ...coin, collecting: true };
          }
          return coin;
        });
        return anyCollected ? next : prev;
      });

      animId = requestAnimationFrame(loop);
    };
    animId = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(animId);
  }, [started]);

  return (
    <div className="flex flex-col items-center gap-4">
      <GameHUD score={score} animating={scoreAnimating} coinCounts={coinCounts} />
      <div
        className="relative overflow-hidden rounded-lg border-2 border-primary/30"
        style={{
          width: MAP_WIDTH,
          height: MAP_HEIGHT,
          maxWidth: "100vw",
          background: "radial-gradient(ellipse at center, hsl(220 20% 14%) 0%, hsl(220 20% 8%) 100%)",
          boxShadow: "inset 0 0 60px hsl(220 20% 5% / 0.5), 0 0 30px hsl(45 100% 55% / 0.05)",
        }}
      >
        <div
          className="absolute inset-0 opacity-[0.06]"
          style={{
            backgroundImage: "linear-gradient(hsl(45 100% 55%) 1px, transparent 1px), linear-gradient(90deg, hsl(45 100% 55%) 1px, transparent 1px)",
            backgroundSize: "40px 40px",
          }}
        />

        {coins.map((coin) => (
          <Coin key={coin.id} data={coin} />
        ))}

        {particles.map((p) => (
          <ParticleEffect key={p.id} data={p} />
        ))}

        <Player x={playerPos.x} y={playerPos.y} size={PLAYER_SIZE} />

        {!started && <StartScreen onStart={() => setStarted(true)} />}
      </div>

      <MobileControls keysRef={keysRef} />

      <p className="text-muted-foreground text-xs hidden md:block">
        Use <kbd className="px-1.5 py-0.5 rounded bg-muted text-foreground font-mono">WASD</kbd> or{" "}
        <kbd className="px-1.5 py-0.5 rounded bg-muted text-foreground font-mono">Arrow Keys</kbd> to move
      </p>
    </div>
  );
}
