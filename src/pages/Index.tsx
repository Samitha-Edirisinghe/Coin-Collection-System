import { GameCanvas } from "@/components/game/GameCanvas";

const Index = () => {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center gap-4 bg-background p-4">
      <h1 className="text-3xl font-bold text-primary tracking-tight">
        Coin Collector
      </h1>
      <GameCanvas />
    </div>
  );
};

export default Index;
