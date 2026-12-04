import React, { useEffect, useRef, useState } from 'react';
import { motion } from 'motion/react';

export interface TopographicLinesProps {
  children?: React.ReactNode;
  className?: string;
  backgroundColor?: string;
  lineColor?: string;
  lineOpacity?: number;
  lineWidth?: number;
  contourLevels?: number;
  speed?: number;
  interactive?: boolean;
}

interface Ripple {
  x: number;
  y: number;
  startTime: number;
  strength: number;
}

/**
 * Animated canvas-based TopographicLines background with mouse tracking,
 * click ripples, IntersectionObserver viewport pausing, and reduced-motion support.
 */
export function TopographicLines({
  children,
  className = '',
  backgroundColor = '#111111',
  lineColor = '#C5F451',
  lineOpacity = 0.16,
  lineWidth = 1.15,
  contourLevels = 11,
  speed = 0.28,
  interactive = true,
}: TopographicLinesProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  const isVisibleRef = useRef<boolean>(true);
  const reducedMotionRef = useRef<boolean>(false);
  const pointerRef = useRef<{ x: number; y: number; active: boolean; smoothX: number; smoothY: number }>({
    x: 0.5,
    y: 0.5,
    active: false,
    smoothX: 0.5,
    smoothY: 0.5,
  });
  const ripplesRef = useRef<Ripple[]>([]);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);

  useEffect(() => {
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    const updateMotionPreference = () => {
      reducedMotionRef.current = mediaQuery.matches;
      setPrefersReducedMotion(mediaQuery.matches);
    };
    updateMotionPreference();
    mediaQuery.addEventListener('change', updateMotionPreference);
    return () => mediaQuery.removeEventListener('change', updateMotionPreference);
  }, []);

  useEffect(() => {
    const container = containerRef.current;
    const canvas = canvasRef.current;
    if (!container || !canvas) return;

    const ctx = canvas.getContext('2d', { alpha: true });
    if (!ctx) return;

    let animationFrameId: number | null = null;
    let width = container.clientWidth;
    let height = container.clientHeight;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);

    const resizeCanvas = () => {
      if (!container || !canvas) return;
      width = Math.max(1, container.clientWidth);
      height = Math.max(1, container.clientHeight);
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resizeCanvas();

    // Smooth continuous elevation field combining multi-directional harmonic waves
    const evaluateField = (
      nx: number,
      ny: number,
      time: number,
      nowMs: number
    ): number => {
      // Base topographic ridge waves
      let value =
        Math.sin(nx * 3.6 + time * 0.7 + Math.cos(ny * 2.4 - time * 0.45)) * 0.42 +
        Math.cos(ny * 4.1 - time * 0.55 + Math.sin(nx * 2.8 + time * 0.35)) * 0.34 +
        Math.sin((nx + ny) * 5.2 + time * 0.4) * 0.16 +
        Math.cos((nx - ny * 1.3) * 6.4 - time * 0.3) * 0.08;

      // Subtle mouse/pointer elevation influence
      if (interactive && pointerRef.current.active) {
        const dx = nx - pointerRef.current.smoothX;
        const dy = (ny - pointerRef.current.smoothY) * (height / Math.max(1, width));
        const distSq = dx * dx + dy * dy;
        value += Math.exp(-distSq * 18) * 0.42;
      }

      // Click/tap ripples
      const ripples = ripplesRef.current;
      for (let i = 0; i < ripples.length; i++) {
        const r = ripples[i];
        const age = (nowMs - r.startTime) / 1000;
        if (age >= 0 && age < 2.2) {
          const dx = nx - r.x;
          const dy = (ny - r.y) * (height / Math.max(1, width));
          const dist = Math.sqrt(dx * dx + dy * dy);
          const waveFront = age * 0.48;
          const envelope = Math.exp(-Math.pow((dist - waveFront) * 9.5, 2)) * Math.exp(-age * 1.45);
          value += Math.sin((dist - waveFront) * 32) * envelope * r.strength;
        }
      }

      return value;
    };

    // Parse hex color once for crisp RGBA strokes
    const hexToRgb = (hex: string): { r: number; g: number; b: number } => {
      const clean = hex.replace('#', '');
      if (clean.length === 3) {
        return {
          r: parseInt(clean[0] + clean[0], 16),
          g: parseInt(clean[1] + clean[1], 16),
          b: parseInt(clean[2] + clean[2], 16),
        };
      }
      const num = parseInt(clean, 16);
      if (Number.isNaN(num)) return { r: 197, g: 244, b: 81 };
      return {
        r: (num >> 16) & 255,
        g: (num >> 8) & 255,
        b: num & 255,
      };
    };

    const rgb = hexToRgb(lineColor);

    const drawFrame = (nowMs: number) => {
      const time = (nowMs / 1000) * speed;

      // Smooth pointer interpolation
      pointerRef.current.smoothX += (pointerRef.current.x - pointerRef.current.smoothX) * 0.08;
      pointerRef.current.smoothY += (pointerRef.current.y - pointerRef.current.smoothY) * 0.08;

      // Prune expired ripples
      ripplesRef.current = ripplesRef.current.filter(
        (r) => (nowMs - r.startTime) / 1000 < 2.2
      );

      ctx.clearRect(0, 0, width, height);

      // Adaptive cell size for desktop vs mobile performance
      const cellSize = width < 640 ? 22 : 16;
      const cols = Math.ceil(width / cellSize) + 1;
      const rows = Math.ceil(height / cellSize) + 1;

      const field = new Float32Array(cols * rows);
      for (let r = 0; r < rows; r++) {
        const ny = (r * cellSize) / Math.max(1, height);
        for (let c = 0; c < cols; c++) {
          const nx = (c * cellSize) / Math.max(1, width);
          field[r * cols + c] = evaluateField(nx, ny, time, nowMs);
        }
      }

      const minLevel = -0.85;
      const maxLevel = 0.85;
      const step = (maxLevel - minLevel) / Math.max(1, contourLevels - 1);

      const interp = (v1: number, v2: number, threshold: number): number => {
        const diff = v2 - v1;
        if (Math.abs(diff) < 1e-5) return 0.5;
        return (threshold - v1) / diff;
      };

      for (let l = 0; l < contourLevels; l++) {
        const threshold = minLevel + l * step;
        const isIndexContour = l % 3 === 0;
        const alpha = isIndexContour
          ? Math.min(0.35, lineOpacity * 1.45)
          : lineOpacity;

        ctx.beginPath();
        ctx.strokeStyle = `rgba(${rgb.r}, ${rgb.g}, ${rgb.b}, ${alpha})`;
        ctx.lineWidth = isIndexContour ? lineWidth * 1.3 : lineWidth;

        for (let r = 0; r < rows - 1; r++) {
          const y0 = r * cellSize;
          const y1 = y0 + cellSize;
          const rowOffset = r * cols;
          const nextRowOffset = (r + 1) * cols;

          for (let c = 0; c < cols - 1; c++) {
            const v0 = field[rowOffset + c]; // top-left
            const v1 = field[rowOffset + c + 1]; // top-right
            const v2 = field[nextRowOffset + c + 1]; // bottom-right
            const v3 = field[nextRowOffset + c]; // bottom-left

            let caseIndex = 0;
            if (v0 >= threshold) caseIndex |= 8;
            if (v1 >= threshold) caseIndex |= 4;
            if (v2 >= threshold) caseIndex |= 2;
            if (v3 >= threshold) caseIndex |= 1;

            if (caseIndex === 0 || caseIndex === 15) continue;

            const x0 = c * cellSize;
            const x1 = x0 + cellSize;

            // Edge intersection points: top (0), right (1), bottom (2), left (3)
            const topX = x0 + interp(v0, v1, threshold) * cellSize;
            const rightY = y0 + interp(v1, v2, threshold) * cellSize;
            const bottomX = x0 + interp(v3, v2, threshold) * cellSize;
            const leftY = y0 + interp(v0, v3, threshold) * cellSize;

            const drawSeg = (ax: number, ay: number, bx: number, by: number) => {
              ctx.moveTo(ax, ay);
              ctx.lineTo(bx, by);
            };

            switch (caseIndex) {
              case 1:
              case 14:
                drawSeg(x0, leftY, bottomX, y1);
                break;
              case 2:
              case 13:
                drawSeg(bottomX, y1, x1, rightY);
                break;
              case 3:
              case 12:
                drawSeg(x0, leftY, x1, rightY);
                break;
              case 4:
              case 11:
                drawSeg(topX, y0, x1, rightY);
                break;
              case 5:
                drawSeg(x0, leftY, topX, y0);
                drawSeg(bottomX, y1, x1, rightY);
                break;
              case 6:
              case 9:
                drawSeg(topX, y0, bottomX, y1);
                break;
              case 7:
              case 8:
                drawSeg(x0, leftY, topX, y0);
                break;
              case 10:
                drawSeg(topX, y0, x1, rightY);
                drawSeg(x0, leftY, bottomX, y1);
                break;
            }
          }
        }
        ctx.stroke();
      }
    };

    const loop = (nowMs: number) => {
      if (!isVisibleRef.current || reducedMotionRef.current) {
        animationFrameId = null;
        return;
      }
      drawFrame(nowMs);
      animationFrameId = window.requestAnimationFrame(loop);
    };

    const startLoop = () => {
      if (reducedMotionRef.current) {
        drawFrame(0);
        return;
      }
      if (animationFrameId === null && isVisibleRef.current) {
        animationFrameId = window.requestAnimationFrame(loop);
      }
    };

    const stopLoop = () => {
      if (animationFrameId !== null) {
        window.cancelAnimationFrame(animationFrameId);
        animationFrameId = null;
      }
    };

    // Pause animation when outside viewport
    const intersectionObserver = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (!entry) return;
        isVisibleRef.current = entry.isIntersecting;
        if (entry.isIntersecting) {
          startLoop();
        } else {
          stopLoop();
        }
      },
      { threshold: 0.05 }
    );
    intersectionObserver.observe(container);

    const resizeObserver = new ResizeObserver(() => {
      resizeCanvas();
      if (reducedMotionRef.current || !isVisibleRef.current) {
        drawFrame(performance.now());
      }
    });
    resizeObserver.observe(container);

    // Initial render
    if (reducedMotionRef.current) {
      drawFrame(0);
    } else {
      startLoop();
    }

    return () => {
      stopLoop();
      intersectionObserver.disconnect();
      resizeObserver.disconnect();
    };
  }, [lineColor, lineOpacity, lineWidth, contourLevels, speed, interactive, prefersReducedMotion]);

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!interactive || reducedMotionRef.current) return;
    const rect = containerRef.current?.getBoundingClientRect();
    if (!rect || rect.width === 0 || rect.height === 0) return;
    pointerRef.current.x = (e.clientX - rect.left) / rect.width;
    pointerRef.current.y = (e.clientY - rect.top) / rect.height;
    pointerRef.current.active = true;
  };

  const handlePointerLeave = () => {
    pointerRef.current.active = false;
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!interactive || reducedMotionRef.current) return;
    const rect = containerRef.current?.getBoundingClientRect();
    if (!rect || rect.width === 0 || rect.height === 0) return;
    ripplesRef.current.push({
      x: (e.clientX - rect.left) / rect.width,
      y: (e.clientY - rect.top) / rect.height,
      startTime: performance.now(),
      strength: 0.48,
    });
    if (ripplesRef.current.length > 5) {
      ripplesRef.current.shift();
    }
  };

  return (
    <motion.div
      ref={containerRef}
      initial={prefersReducedMotion ? false : { opacity: 0.96 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.35 }}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      onPointerDown={handlePointerDown}
      style={{ backgroundColor }}
      className={`relative overflow-hidden ${className}`}
    >
      <canvas
        ref={canvasRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0 h-full w-full"
      />
      <div className="relative z-10">{children}</div>
    </motion.div>
  );
}
