"use client";

import { useEffect, useRef, useState } from "react";
import { gsap, ScrollTrigger } from "@/lib/gsap";
import ExhibitionCanvas from "./ExhibitionCanvas";

type ExhibitionSectionProps = {
  trigger?: boolean;
};

export default function ExhibitionSection({ trigger = true }: ExhibitionSectionProps) {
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
  const buttonOpacity = scrollProgress > 0.65 ? Math.min(1, (scrollProgress - 0.65) * 3) : 0;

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

        {/* ── OVERLAY 2: "[ VIEW CASE ]" Prompt (Image 4 & 5 reference) ─── */}
        <div
          className="absolute bottom-20 left-1/2 -translate-x-1/2 flex items-center justify-center pointer-events-auto transition-all duration-300 z-20"
          style={{
            opacity: buttonOpacity,
            transform: `translate(-50%, ${Math.max(0, (1 - buttonOpacity) * 20)}px)`,
          }}
        >
          <button
            type="button"
            className="px-6 py-2.5 rounded-full border border-white/20 bg-black/60 backdrop-blur-md text-white text-xs md:text-sm font-mono tracking-widest hover:border-white/60 hover:bg-white/10 transition-all duration-300 cursor-pointer shadow-2xl active:scale-95"
            onClick={() => {
              const el = document.getElementById("projects-gallery");
              if (el) el.scrollIntoView({ behavior: "smooth" });
            }}
          >
            [ VIEW CASE ]
          </button>
        </div>
      </div>
    </div>
  );
}
