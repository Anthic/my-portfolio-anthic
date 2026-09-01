"use client";

import { useEffect, useRef } from "react";

type Ember = {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  life: number;
  maxLife: number;
  heat: number;
};

export default function FireCursor() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas || !window.matchMedia("(pointer: fine)").matches) return;

    const context = canvas.getContext("2d");
    if (!context) return;

    const embers: Ember[] = [];
    const pointer = { x: -100, y: -100, active: false };
    let frame = 0;
    let previousTime = performance.now();
    let pixelRatio = Math.min(window.devicePixelRatio || 1, 2);

    const resize = () => {
      pixelRatio = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = window.innerWidth * pixelRatio;
      canvas.height = window.innerHeight * pixelRatio;
      canvas.style.width = `${window.innerWidth}px`;
      canvas.style.height = `${window.innerHeight}px`;
      context.setTransform(pixelRatio, 0, 0, pixelRatio, 0, 0);
    };

    const emit = (amount: number, intensity = 1) => {
      if (!pointer.active) return;

      for (let index = 0; index < amount; index += 1) {
        const maxLife = 260 + Math.random() * 360 * intensity;
        embers.push({
          x: pointer.x + (Math.random() - 0.5) * 7 * intensity,
          y: pointer.y + 5 + (Math.random() - 0.5) * 6 * intensity,
          vx: (Math.random() - 0.5) * (0.7 + intensity * 1.6),
          vy: -(0.9 + Math.random() * (1.5 + intensity * 2.2)),
          size: (2.5 + Math.random() * 5.5) * intensity,
          life: maxLife,
          maxLife,
          heat: Math.random(),
        });
      }

      if (embers.length > 180) embers.splice(0, embers.length - 180);
    };

    const updatePointer = (event: PointerEvent) => {
      pointer.x = event.clientX;
      pointer.y = event.clientY;
      pointer.active = true;
    };

    const burst = (event: MouseEvent) => {
      pointer.x = event.clientX;
      pointer.y = event.clientY;
      pointer.active = true;
      emit(28, 1.35);
    };

    const draw = (time: number) => {
      const delta = Math.min(time - previousTime, 32);
      previousTime = time;
      context.clearRect(0, 0, window.innerWidth, window.innerHeight);

      for (let index = embers.length - 1; index >= 0; index -= 1) {
        const ember = embers[index];
        ember.life -= delta;

        if (ember.life <= 0) {
          embers.splice(index, 1);
          continue;
        }

        const age = 1 - ember.life / ember.maxLife;
        ember.x += ember.vx * (delta / 16.67);
        ember.y += ember.vy * (delta / 16.67);
        ember.vx += Math.sin(time * 0.01 + ember.heat * 12) * 0.012;
        ember.vy -= 0.004 * (delta / 16.67);

        const alpha = Math.pow(1 - age, 1.45);
        const radius = ember.size * (1 - age * 0.45);
        const gradient = context.createRadialGradient(
          ember.x,
          ember.y,
          0,
          ember.x,
          ember.y,
          radius * 2.8,
        );
        gradient.addColorStop(0, `rgba(255, 205, 95, ${alpha * 0.86})`);
        gradient.addColorStop(0.22, `rgba(224, 85, 15, ${alpha * 0.86})`);
        gradient.addColorStop(0.55, `rgba(126, 24, 8, ${alpha * 0.68})`);
        gradient.addColorStop(1, "rgba(44, 5, 3, 0)");

        context.fillStyle = gradient;
        context.beginPath();
        context.ellipse(
          ember.x,
          ember.y + radius * 0.45,
          radius * 1.25,
          radius * 2.8,
          0,
          0,
          Math.PI * 2,
        );
        context.fill();
      }

      frame = requestAnimationFrame(draw);
    };

    resize();
    frame = requestAnimationFrame(draw);
    window.addEventListener("resize", resize);
    window.addEventListener("pointermove", updatePointer, { passive: true });
    window.addEventListener("click", burst, { passive: true });

    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointermove", updatePointer);
      window.removeEventListener("click", burst);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[100000]"
    />
  );
}
