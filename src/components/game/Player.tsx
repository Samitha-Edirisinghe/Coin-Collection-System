export function Player({ x, y, size }: { x: number; y: number; size: number }) {
  return (
    <div
      className="absolute transition-[left,top] duration-[16ms] linear"
      style={{
        left: x,
        top: y,
        width: size,
        height: size,
      }}
    >
      <div
        className="w-full h-full rounded-lg"
        style={{
          background: "radial-gradient(circle at 40% 35%, hsl(200 80% 65%), hsl(200 70% 45%), hsl(210 60% 30%))",
          boxShadow: "0 0 16px hsl(200 80% 55% / 0.5), 0 2px 6px hsl(220 20% 5% / 0.5)",
        }}
      >
        {/* Eyes */}
        <div className="flex gap-1.5 justify-center pt-2">
          <div className="w-1.5 h-2 rounded-full bg-white/90" />
          <div className="w-1.5 h-2 rounded-full bg-white/90" />
        </div>
      </div>
    </div>
  );
}
