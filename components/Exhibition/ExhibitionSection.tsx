"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { gsap, ScrollTrigger } from "@/lib/gsap";
import ExhibitionCanvas from "./ExhibitionCanvas";

type ExhibitionSectionProps = {
  trigger?: boolean;
};

export default function ExhibitionSection({
  trigger = true,
}: ExhibitionSectionProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const stickyRef = useRef<HTMLDivElement>(null);
  const customCursorRef = useRef<HTMLDivElement>(null);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [isScreenHovered, setIsScreenHovered] = useState(true);
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMousePos({ x: e.clientX, y: e.clientY });
    };
    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  useEffect(() => {
    if (!customCursorRef.current) return;
    gsap.to(customCursorRef.current, {
      x: mousePos.x,
      y: mousePos.y,
      duration: 0.08,
      ease: "power1.out",
    });
  }, [mousePos]);

  useEffect(() => {
    const container = containerRef.current;
    const sticky = stickyRef.current;

    if (!container || !sticky || !trigger) return;

    const ctx = gsap.context(() => {
      // Pin sticky 100vh canvas over the 500vh scroll height
      ScrollTrigger.create({
        trigger: container,
        start: "top top",
        end: "bottom bottom",
        pin: sticky,
        pinSpacing: false,
        anticipatePin: 1,
        onUpdate: (self) => {
          setScrollProgress(self.progress);
        },
      });

      ScrollTrigger.refresh();
    }, container);

    return () => ctx.revert();
  }, [trigger]);

  // Image 1: Solid black top header banner sliding up on scroll (p: 0 -> 0.3)
  const bannerY = Math.min(100, scrollProgress * 300);
  const headerOpacity = Math.max(0, 1 - scrollProgress * 3.5);

  // Image 4 & 5: [ VIEW CASE ] button visible when approaching whiteboard screen (p: 0.65 -> 1.0)
  const buttonProgress = gsap.utils.clamp(
    0,
    1,
    (scrollProgress - 0.65) / 0.28,
  );
  // Ease the scroll-driven values directly so the button has no stepped CSS lag.
  const buttonOpacity = 1 - Math.pow(1 - buttonProgress, 3);

  return (
    <div
      ref={containerRef}
      id="recent-works"
      className="relative w-full"
      style={{ height: "500vh" }}
    >
      {/* ── Sticky 100vh 3D Exhibition Container ───────────────────────── */}
      <div
        ref={stickyRef}
        className="sticky top-0 w-full h-[100dvh] overflow-hidden z-10 bg-[#080808]"
        style={{ cursor: isScreenHovered ? "none" : "auto" }}
        onMouseEnter={() => setIsScreenHovered(true)}
        onMouseLeave={() => setIsScreenHovered(false)}
      >
        {/* ── Three.js / R3F Canvas Scene ────────────────────────────── */}
        <ExhibitionCanvas
          scrollProgress={scrollProgress}
          onScreenHoverChange={setIsScreenHovered}
        />

        {/* ── RAW CUSTOM BLACK SVG HOVER CURSOR ("/svg/Swipe Left.svg") ────────────── */}
        <div
          ref={customCursorRef}
          className={`fixed top-0 left-0 pointer-events-none z-[9999] transition-all duration-200 ease-out -translate-x-1/2 -translate-y-1/2 ${
            isScreenHovered ? "scale-100 opacity-100" : "scale-0 opacity-0"
          }`}
        >
          <div className="relative flex flex-col items-center justify-center select-none">
            {/* Original Black SVG Animated Swipe Hand Icon */}
            <img
              src="/svg/Swipe Left.svg"
              alt="Swipe Left Gesture"
              className="w-16 h-16 object-contain drop-shadow-[0_0_8px_rgba(255,255,255,0.85)]"
            />

            {/* Black SWIPE Text Label */}
            <span className="text-black text-[11px] font-mono font-black tracking-widest uppercase drop-shadow-[0_0_5px_rgba(255,255,255,0.9)] mt-0.5">
              SWIPE
            </span>
          </div>
        </div>

        {/* ── OVERLAY 1: Solid Black Header Banner extending to Whiteboard (50vh) ──── */}
        <div
          className="absolute top-0 left-0 w-full h-[50vh] bg-[#090909] flex flex-col items-center justify-center pointer-events-none transition-transform duration-100 ease-out z-20 shadow-2xl border-b border-white/5"
          style={{
            transform: `translateY(-${bannerY}%)`,
            opacity: headerOpacity,
          }}
        >
          <h2 className="text-5xl md:text-8xl font-black tracking-tighter text-white uppercase font-sans">
            RECENT WORKS
          </h2>
        </div>

        {/* ── OVERLAY 2: "MORE PROJECTS" Button ─── */}
        <div
          className="absolute bottom-5 left-1/2 z-20 flex items-center justify-center will-change-transform sm:bottom-8"
          style={{
            opacity: buttonOpacity,
            transform: `translate3d(-50%, ${Math.max(0, (1 - buttonOpacity) * 42)}px, 0) scale(${0.96 + buttonOpacity * 0.04})`,
            pointerEvents: buttonOpacity > 0.05 ? "auto" : "none",
          }}
        >
          <Link
            href="/projects"
            className="group flex items-center justify-center rounded-full bg-[#607456] px-6 py-3 text-xs font-semibold uppercase tracking-[0.14em] text-[#F6F0F0] shadow-2xl transition-[background-color,box-shadow,transform] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] hover:bg-[#4f6146] hover:shadow-[0_0_20px_rgba(96,116,86,0.4)] active:scale-95 md:text-sm"
          >
            MORE PROJECTS
          </Link>
        </div>
      </div>
    </div>
  );
}
