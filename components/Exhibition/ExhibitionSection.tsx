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
  const [scrollProgress, setScrollProgress] = useState(0);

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
      >
        {/* ── Three.js / R3F Canvas Scene ────────────────────────────── */}
        <ExhibitionCanvas scrollProgress={scrollProgress} />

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
