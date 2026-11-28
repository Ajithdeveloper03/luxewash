"use client";

import { useEffect, useRef, useState, useCallback } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { assetPath } from "@/lib/site";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

interface UseFrameCanvasOptions {
  folder: string;
  totalFrames: number;
  frameFilename?: (frameNumber: number) => string;
  triggerRef: React.RefObject<HTMLElement | null>;
  canvasRef: React.RefObject<HTMLCanvasElement | null>;
  scrubSpeed?: number;
  scrollDistance?: string;
  scaleMultiplier?: number;
  fitMode?: "cover" | "contain";
  mobileOffsetX?: number;
  backgroundColor?: string;
  onProgress?: (progress: number, frameIndex: number) => void;
}

function numberedFrameFilename(frameNumber: number) {
  return `ezgif-frame-${String(frameNumber).padStart(3, "0")}.jpg`;
}

export function useFrameCanvas({
  folder,
  totalFrames,
  frameFilename = numberedFrameFilename,
  triggerRef,
  canvasRef,
  scrubSpeed = 1.2,
  scrollDistance = "+=420%",
  scaleMultiplier = 1.0,
  fitMode = "cover",
  mobileOffsetX = 0,
  backgroundColor = "transparent",
  onProgress,
}: UseFrameCanvasOptions) {
  const imagesRef = useRef<HTMLImageElement[]>([]);
  const lastDrawnImageRef = useRef<HTMLImageElement | null>(null);
  const canvasSizeRef = useRef<{ width: number; height: number; dpr: number } | null>(null);
  const currentFrameRef = useRef<number>(0);
  const animFrameIdRef = useRef<number | null>(null);
  const onProgressRef = useRef(onProgress);
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    onProgressRef.current = onProgress;
  }, [onProgress]);

  const getFrameUrl = useCallback(
    (index: number) => {
      const frameNum = Math.min(totalFrames, Math.max(1, index + 1));
      return assetPath(`/${folder}/${frameFilename(frameNum)}`);
    },
    [folder, frameFilename, totalFrames]
  );

  const renderFrame = useCallback(
    (targetIdx: number) => {
      const canvas = canvasRef.current;
      if (!canvas) return;
      const ctx = canvas.getContext("2d");
      if (!ctx) return;

      const images = imagesRef.current;
      if (!images || images.length === 0) return;

      // 1. Target frame
      let img = images[targetIdx];

      // 2. Nearest-frame fallback so canvas never flashes blank
      if (!img || !img.complete || img.naturalWidth === 0) {
        for (let offset = 1; offset < totalFrames; offset++) {
          const prev = images[targetIdx - offset];
          if (prev && prev.complete && prev.naturalWidth > 0) {
            img = prev;
            break;
          }
          const next = images[targetIdx + offset];
          if (next && next.complete && next.naturalWidth > 0) {
            img = next;
            break;
          }
        }
      }

      // 3. Fallback to frame 0
      if (!img || !img.complete || img.naturalWidth === 0) {
        img = images[0];
      }

      if (!img || !img.complete || img.naturalWidth === 0) return;

      if (img === lastDrawnImageRef.current) return;

      const { width: cw, height: ch, dpr } = canvasSizeRef.current ??= {
        width: canvas.parentElement?.clientWidth || window.innerWidth,
        height: canvas.parentElement?.clientHeight || window.innerHeight,
        dpr: Math.min(window.devicePixelRatio || 1, 1.5),
      };

      const targetW = Math.floor(cw * dpr);
      const targetH = Math.floor(ch * dpr);

      if (canvas.width !== targetW || canvas.height !== targetH) {
        canvas.width = targetW;
        canvas.height = targetH;
      }

      ctx.save();
      ctx.scale(dpr, dpr);

      // Clear / fill backdrop
      if (backgroundColor && backgroundColor !== "transparent") {
        ctx.fillStyle = backgroundColor;
        ctx.fillRect(0, 0, cw, ch);
      } else {
        ctx.clearRect(0, 0, cw, ch);
      }

      const imgRatio = img.naturalWidth / img.naturalHeight;
      const canvasRatio = cw / ch;

      let renderW = cw;
      let renderH = ch;

      const responsiveContainScale =
        cw < 640
          ? Math.min(0.92, scaleMultiplier * 1.18)
          : cw < 1024
          ? Math.min(0.86, scaleMultiplier * 1.1)
          : scaleMultiplier;

      if (fitMode === "contain") {
        if (canvasRatio > imgRatio) {
          renderH = ch * responsiveContainScale;
          renderW = renderH * imgRatio;
        } else {
          renderW = cw * responsiveContainScale;
          renderH = renderW / imgRatio;
        }
      } else {
        if (canvasRatio > imgRatio) {
          renderW = cw * scaleMultiplier;
          renderH = (cw / imgRatio) * scaleMultiplier;
        } else {
          renderH = ch * scaleMultiplier;
          renderW = ch * imgRatio * scaleMultiplier;
        }
      }

      // Keep the default centered crop, with an optional mobile focal shift.
      const offsetX = (cw - renderW) / 2 + (cw < 640 ? cw * mobileOffsetX : 0);
      const offsetY = (ch - renderH) / 2;

      ctx.imageSmoothingEnabled = true;
      ctx.imageSmoothingQuality = "medium";
      ctx.drawImage(img, offsetX, offsetY, renderW, renderH);

      ctx.restore();
      lastDrawnImageRef.current = img;
    },
    [backgroundColor, canvasRef, fitMode, mobileOffsetX, scaleMultiplier, totalFrames]
  );

  const requestDraw = useCallback(() => {
    if (animFrameIdRef.current !== null) return;
    animFrameIdRef.current = requestAnimationFrame(() => {
      animFrameIdRef.current = null;
      renderFrame(currentFrameRef.current);
    });
  }, [renderFrame]);

  // Load nearby frames first without flooding the browser's image decoder.
  useEffect(() => {
    const images: HTMLImageElement[] = new Array(totalFrames);
    const requested = new Set<number>();
    const nearbyRadius = 12;
    imagesRef.current = images;
    lastDrawnImageRef.current = null;
    let active = true;
    let pending = 0;
    let nextSequentialFrame = 0;

    function nextFrame() {
      const current = currentFrameRef.current;
      for (let offset = 0; offset <= nearbyRadius; offset++) {
        const ahead = current + offset;
        const behind = current - offset;
        if (ahead < totalFrames && !requested.has(ahead)) return ahead;
        if (behind >= 0 && !requested.has(behind)) return behind;
      }
      while (requested.has(nextSequentialFrame)) nextSequentialFrame++;
      return nextSequentialFrame;
    }

    async function loadFrame(index: number) {
      const image = new Image();
      image.decoding = "async";
      image.src = getFrameUrl(index);
      try {
        await image.decode();
        if (!active) return;
        images[index] = image;
        if (index === 0) setIsLoaded(true);
        requestDraw();
      } catch {
        // Keep showing the closest available frame if an asset fails.
      } finally {
        pending--;
        fillQueue();
      }
    }

    function fillQueue() {
      while (active && pending < 4 && requested.size < totalFrames) {
        const index = nextFrame();
        requested.add(index);
        pending++;
        void loadFrame(index);
      }
    }

    fillQueue();

    return () => {
      active = false;
      if (animFrameIdRef.current !== null) {
        cancelAnimationFrame(animFrameIdRef.current);
        animFrameIdRef.current = null;
      }
    };
  }, [getFrameUrl, requestDraw, totalFrames]);

  // Slow, Steady, Smooth Pinned GSAP ScrollTrigger Playhead
  useEffect(() => {
    if (typeof window === "undefined") return;
    const triggerEl = triggerRef.current;
    if (!triggerEl) return;

    gsap.registerPlugin(ScrollTrigger);

    const playhead = { frame: 0 };

    const ctx = gsap.context(() => {
      gsap.to(playhead, {
        frame: totalFrames - 1,
        ease: "none",
        onUpdate(this: gsap.core.Tween) {
          const targetIdx = Math.min(
            totalFrames - 1,
            Math.max(0, Math.round(playhead.frame))
          );

          if (targetIdx !== currentFrameRef.current) {
            currentFrameRef.current = targetIdx;
            requestDraw();
          }

          onProgressRef.current?.(this.progress(), targetIdx);
        },
        scrollTrigger: {
          trigger: triggerEl,
          start: "top top",
          end: scrollDistance,
          pin: true,
          pinSpacing: true,
          scrub: scrubSpeed,
          anticipatePin: 1,
          invalidateOnRefresh: true,
        },
      });
    }, triggerEl);

    ScrollTrigger.sort();
    ScrollTrigger.refresh();

    const handleResize = () => {
      canvasSizeRef.current = null;
      lastDrawnImageRef.current = null;
      requestDraw();
    };

    window.addEventListener("resize", handleResize);

    return () => {
      window.removeEventListener("resize", handleResize);
      ctx.revert();
    };
  }, [requestDraw, scrubSpeed, scrollDistance, totalFrames, triggerRef]);

  return {
    isLoaded,
    renderFrame,
    currentFrameRef,
  };
}
