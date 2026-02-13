import { CoinTier } from "./Coin";

let audioCtx: AudioContext | null = null;

function getAudioContext(): AudioContext {
  if (!audioCtx) {
    audioCtx = new AudioContext();
  }
  return audioCtx;
}

const TIER_SOUNDS: Record<CoinTier, { freq: number; freq2: number; duration: number }> = {
  gold: { freq: 880, freq2: 1320, duration: 0.25 },
  silver: { freq: 660, freq2: 990, duration: 0.2 },
  bronze: { freq: 440, freq2: 660, duration: 0.15 },
};

export function playCollectSound(tier: CoinTier) {
  try {
    const ctx = getAudioContext();
    const { freq, freq2, duration } = TIER_SOUNDS[tier];
    const now = ctx.currentTime;

    const osc1 = ctx.createOscillator();
    const osc2 = ctx.createOscillator();
    const gain = ctx.createGain();

    osc1.type = "sine";
    osc1.frequency.setValueAtTime(freq, now);
    osc1.frequency.exponentialRampToValueAtTime(freq2, now + duration * 0.5);

    osc2.type = "triangle";
    osc2.frequency.setValueAtTime(freq * 1.5, now);
    osc2.frequency.exponentialRampToValueAtTime(freq2 * 1.2, now + duration * 0.5);

    gain.gain.setValueAtTime(0.15, now);
    gain.gain.exponentialRampToValueAtTime(0.01, now + duration);

    osc1.connect(gain);
    osc2.connect(gain);
    gain.connect(ctx.destination);

    osc1.start(now);
    osc2.start(now);
    osc1.stop(now + duration);
    osc2.stop(now + duration);
  } catch {
    // Audio not available
  }
}
