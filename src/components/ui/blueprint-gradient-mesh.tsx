"use client";

import { useEffect, useRef } from "react";
import styles from "./blueprint-gradient-mesh.module.css";

const offsets = {
  right: [1, 0],
  left: [-1, 0],
  up: [0, -1],
  down: [0, 1],
  diagonal: [1, 1],
} as const;

interface BlueprintGradientMeshProps {
  showGrid?: boolean;
  direction?: keyof typeof offsets;
  speed?: number;
  squareSize?: number;
  borderColor?: string;
  vignette?: boolean;
  hoverFillColor?: string;
  hoverStrokeColor?: string;
  hoverGlowColor?: string;
}

export default function BlueprintGradientMesh({
  showGrid = true,
  direction = "diagonal",
  speed = .2,
  squareSize = 44,
  borderColor = "rgba(179, 205, 255, .28)",
  vignette = true,
  hoverFillColor = "rgba(33, 82, 131, .18)",
  hoverStrokeColor = "rgba(172, 193, 255, .70)",
  hoverGlowColor = "rgba(122, 162, 255, .30)",
}: BlueprintGradientMeshProps) {
  const viewport = useRef<HTMLDivElement>(null);
  const grid = useRef<HTMLCanvasElement>(null);
  const grain = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const frame = viewport.current;
    const canvas = grid.current;
    const noise = grain.current;
    const ctx = canvas?.getContext("2d");
    const noiseCtx = noise?.getContext("2d");
    if (!frame || !canvas || !noise || !ctx || !noiseCtx) return;

    const tile = document.createElement("canvas");
    tile.width = tile.height = 192;
    const tileCtx = tile.getContext("2d");
    if (tileCtx) {
      const pixels = tileCtx.createImageData(tile.width, tile.height);
      for (let offset = 0; offset < pixels.data.length; offset += 4) {
        const shade = Math.random() * 255;
        pixels.data.set([shade, shade, shade, 12], offset);
      }
      tileCtx.putImageData(pixels, 0, 0);
    }

    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const cell = Math.max(8, squareSize);
    const [vx, vy] = offsets[direction];
    let width = 0;
    let height = 0;
    let xOffset = 0;
    let yOffset = 0;
    let pointer: { x: number; y: number } | undefined;
    let previousTime = 0;
    let animation = 0;
    let pageVisible = true;

    const draw = () => {
      ctx.clearRect(0, 0, width, height);
      if (!showGrid) return;

      ctx.beginPath();
      for (let x = xOffset; x <= width; x += cell) {
        ctx.moveTo(Math.floor(x) + .5, 0);
        ctx.lineTo(Math.floor(x) + .5, height);
      }
      for (let y = yOffset; y <= height; y += cell) {
        ctx.moveTo(0, Math.floor(y) + .5);
        ctx.lineTo(width, Math.floor(y) + .5);
      }
      ctx.strokeStyle = borderColor;
      ctx.stroke();

      if (!pointer) return;
      const x = xOffset + Math.floor((pointer.x - xOffset) / cell) * cell;
      const y = yOffset + Math.floor((pointer.y - yOffset) / cell) * cell;
      ctx.save();
      ctx.shadowBlur = 14;
      ctx.shadowColor = hoverGlowColor;
      ctx.fillStyle = hoverFillColor;
      ctx.fillRect(x, y, cell, cell);
      ctx.restore();
      const light = ctx.createLinearGradient(x, y, x, y + cell);
      light.addColorStop(0, "rgba(255,255,255,.08)");
      light.addColorStop(1, "rgba(255,255,255,.02)");
      ctx.fillStyle = light;
      ctx.fillRect(x, y, cell, cell);
      ctx.strokeStyle = hoverStrokeColor;
      ctx.strokeRect(x + .5, y + .5, cell - 1, cell - 1);
    };

    const resize = () => {
      width = frame.clientWidth;
      height = frame.clientHeight;
      const dpr = Math.min(2, window.devicePixelRatio || 1);
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      noise.width = width;
      noise.height = height;
      const pattern = noiseCtx.createPattern(tile, "repeat");
      if (pattern) {
        noiseCtx.fillStyle = pattern;
        noiseCtx.fillRect(0, 0, width, height);
      }
      draw();
    };

    const tick = (time: number) => {
      if (!previousTime) previousTime = time;
      if (time - previousTime >= 28) {
        const distance = speed * Math.min(time - previousTime, 50) / (1000 / 60);
        xOffset = (xOffset + distance * vx) % cell;
        yOffset = (yOffset + distance * vy) % cell;
        previousTime = time;
        draw();
      }
      animation = requestAnimationFrame(tick);
    };

    const updateAnimation = () => {
      cancelAnimationFrame(animation);
      previousTime = 0;
      draw();
      if (pageVisible && !motion.matches && !document.hidden && showGrid && speed > 0) animation = requestAnimationFrame(tick);
    };

    const movePointer = (event: PointerEvent) => {
      if (event.pointerType === "touch" || !pageVisible || motion.matches) return;
      const { left, top, right, bottom } = frame.getBoundingClientRect();
      pointer = event.clientX >= left && event.clientX < right && event.clientY >= top && event.clientY < bottom
        ? { x: event.clientX - left, y: event.clientY - top }
        : undefined;
      draw();
    };

    const clearPointer = () => {
      pointer = undefined;
      draw();
    };

    const observer = new ResizeObserver(resize);
    observer.observe(frame);
    const pageObserver = new IntersectionObserver(([entry]) => {
      pageVisible = entry.isIntersecting;
      updateAnimation();
    });
    pageObserver.observe(frame.closest("main") ?? frame);
    resize();
    updateAnimation();
    motion.addEventListener("change", updateAnimation);
    document.addEventListener("visibilitychange", updateAnimation);
    window.addEventListener("pointermove", movePointer, { passive: true });
    window.addEventListener("scroll", clearPointer, { passive: true });
    document.documentElement.addEventListener("pointerleave", clearPointer);

    return () => {
      observer.disconnect();
      pageObserver.disconnect();
      cancelAnimationFrame(animation);
      motion.removeEventListener("change", updateAnimation);
      document.removeEventListener("visibilitychange", updateAnimation);
      window.removeEventListener("pointermove", movePointer);
      window.removeEventListener("scroll", clearPointer);
      document.documentElement.removeEventListener("pointerleave", clearPointer);
    };
  }, [borderColor, direction, hoverFillColor, hoverGlowColor, hoverStrokeColor, showGrid, speed, squareSize]);

  return (
    <div className={styles.background} aria-hidden="true">
      <div className={styles.viewport} ref={viewport}>
        <canvas ref={grid} />
        <canvas ref={grain} />
        {vignette && <div className={styles.vignette} />}
      </div>
    </div>
  );
}
