import { useState, useEffect } from "react";

interface PaintSplatter {
  id: number;
  x: number;
  y: number;
  size: number;
  rotation: number;
  color: string;
}

const PaintEffect = () => {
  const [splatters, setSplatters] = useState<PaintSplatter[]>([]);
  const [nextId, setNextId] = useState(0);

  const colors = [
    'hsl(var(--accent))',
    'hsl(var(--primary))',
    'hsl(var(--foreground))',
  ];

  const createSplatter = (x: number, y: number) => {
    const newSplatter: PaintSplatter = {
      id: nextId,
      x,
      y,
      size: Math.random() * 60 + 40,
      rotation: Math.random() * 360,
      color: colors[Math.floor(Math.random() * colors.length)],
    };

    setSplatters((prev) => [...prev, newSplatter]);
    setNextId((prev) => prev + 1);

    // Remove splatter after animation
    setTimeout(() => {
      setSplatters((prev) => prev.filter((s) => s.id !== newSplatter.id));
    }, 2000);
  };

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      // Only create splatters occasionally to avoid performance issues
      if (Math.random() > 0.95) {
        createSplatter(e.clientX, e.clientY);
      }
    };

    const handleTouchMove = (e: TouchEvent) => {
      if (Math.random() > 0.95 && e.touches[0]) {
        createSplatter(e.touches[0].clientX, e.touches[0].clientY);
      }
    };

    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('touchmove', handleTouchMove);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('touchmove', handleTouchMove);
    };
  }, [nextId]);

  return (
    <div className="fixed inset-0 pointer-events-none z-50 overflow-hidden">
      {splatters.map((splatter) => (
        <div
          key={splatter.id}
          className="absolute animate-fade-out"
          style={{
            left: `${splatter.x}px`,
            top: `${splatter.y}px`,
            transform: `translate(-50%, -50%) rotate(${splatter.rotation}deg)`,
          }}
        >
          {/* Paint splatter SVG */}
          <svg
            width={splatter.size}
            height={splatter.size}
            viewBox="0 0 100 100"
            className="animate-scale-in"
          >
            <circle
              cx="50"
              cy="50"
              r="25"
              fill={splatter.color}
              opacity="0.3"
            />
            <circle
              cx="50"
              cy="50"
              r="20"
              fill={splatter.color}
              opacity="0.4"
            />
            <circle
              cx="35"
              cy="35"
              r="10"
              fill={splatter.color}
              opacity="0.3"
            />
            <circle
              cx="65"
              cy="40"
              r="8"
              fill={splatter.color}
              opacity="0.35"
            />
            <circle
              cx="55"
              cy="70"
              r="12"
              fill={splatter.color}
              opacity="0.3"
            />
            <circle
              cx="30"
              cy="65"
              r="7"
              fill={splatter.color}
              opacity="0.4"
            />
            <circle
              cx="70"
              cy="65"
              r="9"
              fill={splatter.color}
              opacity="0.35"
            />
          </svg>
        </div>
      ))}
    </div>
  );
};

export default PaintEffect;
