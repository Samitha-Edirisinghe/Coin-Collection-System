import { useCallback, useEffect, useRef } from "react";
import { ChevronUp, ChevronDown, ChevronLeft, ChevronRight } from "lucide-react";

interface MobileControlsProps {
  keysRef: React.MutableRefObject<Set<string>>;
}

export function MobileControls({ keysRef }: MobileControlsProps) {
  const activeRef = useRef<Set<string>>(new Set());

  const press = useCallback((key: string) => {
    keysRef.current.add(key);
    activeRef.current.add(key);
  }, [keysRef]);

  const release = useCallback((key: string) => {
    keysRef.current.delete(key);
    activeRef.current.delete(key);
  }, [keysRef]);

  useEffect(() => {
    return () => {
      activeRef.current.forEach((k) => keysRef.current.delete(k));
    };
  }, [keysRef]);

  const btnClass =
    "w-12 h-12 rounded-xl bg-card/80 border border-primary/20 flex items-center justify-center text-primary active:bg-primary/20 transition-colors touch-none select-none";

  return (
    <div className="grid grid-cols-3 gap-1 md:hidden" style={{ gridTemplateRows: "auto auto auto" }}>
      <div />
      <button
        className={btnClass}
        onTouchStart={() => press("arrowup")}
        onTouchEnd={() => release("arrowup")}
        onMouseDown={() => press("arrowup")}
        onMouseUp={() => release("arrowup")}
        onMouseLeave={() => release("arrowup")}
      >
        <ChevronUp size={20} />
      </button>
      <div />

      <button
        className={btnClass}
        onTouchStart={() => press("arrowleft")}
        onTouchEnd={() => release("arrowleft")}
        onMouseDown={() => press("arrowleft")}
        onMouseUp={() => release("arrowleft")}
        onMouseLeave={() => release("arrowleft")}
      >
        <ChevronLeft size={20} />
      </button>
      <div />
      <button
        className={btnClass}
        onTouchStart={() => press("arrowright")}
        onTouchEnd={() => release("arrowright")}
        onMouseDown={() => press("arrowright")}
        onMouseUp={() => release("arrowright")}
        onMouseLeave={() => release("arrowright")}
      >
        <ChevronRight size={20} />
      </button>

      <div />
      <button
        className={btnClass}
        onTouchStart={() => press("arrowdown")}
        onTouchEnd={() => release("arrowdown")}
        onMouseDown={() => press("arrowdown")}
        onMouseUp={() => release("arrowdown")}
        onMouseLeave={() => release("arrowdown")}
      >
        <ChevronDown size={20} />
      </button>
      <div />
    </div>
  );
}
