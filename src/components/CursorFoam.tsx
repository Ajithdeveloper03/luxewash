"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";

type FoamTone = "purple" | "sky" | "white";

interface FoamBubble {
  id: number;
  x: number;
  y: number;
  size: number;
  drift: number;
  tone: FoamTone;
  duration: number;
  opacity: number;
}

export default function CursorFoam() {
  const [foamBubbles, setFoamBubbles] = useState<FoamBubble[]>([]);
  const nextBubbleId = useRef(0);
  const lastBubblePoint = useRef({ x: 0, y: 0, time: 0 });

  useEffect(() => {
    const handlePointerMove = (event: PointerEvent) => {
      if (event.pointerType !== "mouse" || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
      if (event.target instanceof Element && event.target.closest("button, a, [role='button'], input, textarea, select")) return;

      const now = performance.now();
      const x = event.clientX;
      const y = event.clientY;
      const previous = lastBubblePoint.current;
      const moved = Math.hypot(x - previous.x, y - previous.y);
      if (now - previous.time < 50 || moved < 5) return;

      lastBubblePoint.current = { x, y, time: now };
      const bubbles: Omit<FoamBubble, "id" | "drift" | "duration" | "opacity">[] = [
        { x: x - 15, y: y - 8, size: 6 + Math.random() * 6, tone: "white" },
        { x: x + 8, y: y + 5, size: 8 + Math.random() * 8, tone: "purple" },
        { x: x - 5, y: y - 16, size: 13 + Math.random() * 12, tone: "sky" },
        { x: x + 15, y: y - 5, size: 18 + Math.random() * 15, tone: "purple" },
        { x: x - 12, y: y + 9, size: 56 + Math.random() * 34, tone: "purple" },
        { x: x + 3, y: y - 12, size: 48 + Math.random() * 32, tone: "white" },
      ];

      const newBubbles = bubbles.map((bubble) => ({
        id: nextBubbleId.current++,
        ...bubble,
        drift: -22 + Math.random() * 44,
        duration: 1.5 + Math.random() * 1.3,
        opacity: 0.66 + Math.random() * 0.3,
      }));

      setFoamBubbles((current) => [...current, ...newBubbles].slice(-54));
    };

    window.addEventListener("pointermove", handlePointerMove, { passive: true });
    return () => window.removeEventListener("pointermove", handlePointerMove);
  }, []);

  return (
    <div className="pointer-events-none fixed inset-0 z-40 overflow-hidden" aria-hidden="true">
      {foamBubbles.map((bubble) => (
        <span
          key={bubble.id}
          className={`soap-foam-bubble soap-foam-bubble-${bubble.tone}`}
          style={{
            left: bubble.x,
            top: bubble.y,
            width: bubble.size,
            height: bubble.size,
            "--foam-drift": `${bubble.drift}px`,
            "--foam-duration": `${bubble.duration}s`,
            "--foam-opacity": bubble.opacity,
          } as CSSProperties & {
            "--foam-drift": string;
            "--foam-duration": string;
            "--foam-opacity": number;
          }}
          onAnimationEnd={() => setFoamBubbles((current) => current.filter((item) => item.id !== bubble.id))}
        />
      ))}
    </div>
  );
}
