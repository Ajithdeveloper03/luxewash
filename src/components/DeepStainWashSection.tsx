"use client";

import React, { useRef } from "react";
import { Sparkles } from "lucide-react";
import { useFrameCanvas } from "@/hooks/useFrameCanvas";

function backgroundFrameFilename(frameNumber: number) {
  return `${String(frameNumber).padStart(4, "0")}.jpg`;
}

export default function DeepStainWashSection() {
  const containerRef = useRef<HTMLElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useFrameCanvas({
    folder: "deep-stain-frames",
    totalFrames: 300,
    frameFilename: backgroundFrameFilename,
    triggerRef: containerRef,
    canvasRef,
    scrubSpeed: 0.45,
    scrollDistance: "+=450%",
  });

  return (
    <div className="relative w-full">
      <section
        id="extraction"
        ref={containerRef}
        className="relative w-full h-svh bg-[#00142d] text-white overflow-hidden flex items-end sm:items-center justify-start px-4 sm:px-8 md:px-12 lg:px-16 pb-10 sm:pb-0 not-italic select-none"
      >
        <div aria-hidden="true" className="absolute inset-0 size-full pointer-events-none z-0">
          <canvas ref={canvasRef} className="w-full h-full object-cover block" />
          <div className="absolute inset-0 bg-slate-950/25 sm:bg-slate-950/20 lg:bg-transparent" />
        </div>

        {/* Minimal Content Kept Strictly on the LEFT Side (Right side completely clear) */}
        <div className="relative z-20 max-w-sm sm:max-w-md w-full p-5 sm:p-7 lg:p-8 rounded-2xl sm:rounded-3xl bg-purple-950/90 border-2 border-amber-400/50 backdrop-blur-xl shadow-2xl space-y-2.5 sm:space-y-3 text-left">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-purple-900 border border-purple-400/30 text-amber-300 font-bold text-base">
            <Sparkles className="size-4 text-amber-400 shrink-0" />
            <span>Deep Stain Wash</span>
          </div>

          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-black text-white tracking-tight leading-tight">
            Powerful stain removal
          </h2>

          <p className="text-purple-100 text-base sm:text-lg font-medium leading-relaxed">
            Deep water pressure lifts tough stains while keeping fabrics spotless.
          </p>
        </div>
      </section>
    </div>
  );
}
