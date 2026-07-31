"use client";

import { useState, useMemo, useEffect, useRef } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";
import {
  ArrowLeft,
  ArrowUpRight,
  Code2,
  ExternalLink,
  Sparkles,
  CheckCircle2,
} from "lucide-react";
import projectData from "@/data/project.json";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

type Project = (typeof projectData.projects)[0];

const FILTERS = [
  { label: "All Projects", key: "all" },
  { label: "Full Stack", key: "fullstack" },
  { label: "AI Agent", key: "agent" },
  { label: "ML Project", key: "ml" },
  { label: "Frontend", key: "frontend" },
];

function matchesFilter(project: Project, key: string): boolean {
  const cat = project.category.toLowerCase();
  const role = (project.role ?? "").toLowerCase();
  switch (key) {
    case "all":
      return true;
    case "fullstack":
      return (
        cat.includes("platform") ||
        cat.includes("e-commerce") ||
        cat.includes("logistics") ||
        cat.includes("real estate") ||
        cat.includes("community") ||
        cat.includes("tax filing") ||
        cat.includes("property") ||
        cat.includes("parcel") ||
        role.includes("full stack")
      );
    case "agent":
      return (
        cat.includes("multi-agent") ||
        cat.includes("ai customer support") ||
        cat.includes("ai / multi-agent") ||
        cat.includes("generative ai") ||
        cat.includes("ai career")
      );
    case "ml":
      return (
        cat.includes("machine learning") ||
        cat.includes("healthcare ai") ||
        cat.includes("public health")
      );
    case "frontend":
      return (
        role.includes("frontend developer") ||
        cat.includes("creative agency") ||
        cat.includes("luxury villa") ||
        cat.includes("community platform")
      );
    default:
      return true;
  }
}

// ── Distinct Card Tone Palette (Premium dark themes with vibrant accent glows) ──
const CARD_TONES = [
  {
    bg: "rgba(12, 18, 12, 0.96)",
    border: "rgba(96, 116, 86, 0.5)",
    accent: "#a3bd96",
    highlight: "#607456",
    tagBg: "rgba(96, 116, 86, 0.2)",
    badgeBorder: "rgba(163, 189, 150, 0.3)",
  },
  {
    bg: "rgba(10, 15, 24, 0.96)",
    border: "rgba(59, 130, 246, 0.4)",
    accent: "#93c5fd",
    highlight: "#3b82f6",
    tagBg: "rgba(59, 130, 246, 0.18)",
    badgeBorder: "rgba(147, 197, 253, 0.3)",
  },
  {
    bg: "rgba(18, 10, 24, 0.96)",
    border: "rgba(168, 85, 247, 0.4)",
    accent: "#d8b4fe",
    highlight: "#a855f7",
    tagBg: "rgba(168, 85, 247, 0.18)",
    badgeBorder: "rgba(216, 180, 254, 0.3)",
  },
  {
    bg: "rgba(24, 17, 10, 0.96)",
    border: "rgba(245, 158, 11, 0.4)",
    accent: "#fde68a",
    highlight: "#f59e0b",
    tagBg: "rgba(245, 158, 11, 0.18)",
    badgeBorder: "rgba(253, 230, 138, 0.3)",
  },
  {
    bg: "rgba(10, 24, 22, 0.96)",
    border: "rgba(20, 184, 166, 0.4)",
    accent: "#99f6e4",
    highlight: "#14b8a6",
    tagBg: "rgba(20, 184, 166, 0.18)",
    badgeBorder: "rgba(153, 246, 228, 0.3)",
  },
];

const PEEK = 28;
const SCALE_STEP = 0.035;

function stackPose(index: number) {
  return {
    y: index * PEEK,
    scale: 1 - index * SCALE_STEP,
  };
}

export default function ProjectsPage() {
  const [activeFilter, setActiveFilter] = useState("all");
  const router = useRouter();

  const filteredProjects = useMemo(
    () => projectData.projects.filter((p) => matchesFilter(p, activeFilter)),
    [activeFilter]
  );

  // ── Initialize Lenis Smooth Scroll ─────────────────────────────────────────
  useEffect(() => {
    if (typeof window === "undefined") return;

    const lenis = new Lenis({
      duration: 1.15,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    });

    lenis.on("scroll", ScrollTrigger.update);
    const updateLenis = (time: number) => lenis.raf(time * 1000);
    gsap.ticker.add(updateLenis);
    gsap.ticker.lagSmoothing(0);

    return () => {
      gsap.ticker.remove(updateLenis);
      lenis.destroy();
    };
  }, []);

  return (
    <div className="min-h-screen bg-[#090909] text-white selection:bg-[#607456] selection:text-white font-sans relative overflow-x-hidden">
      {/* Background Grid Lines */}
      <div className="pointer-events-none fixed inset-0 z-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.02)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.02)_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)]" />

      {/* Ambient Glow Effects */}
      <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden">
        <div className="absolute -top-40 left-1/4 h-[550px] w-[550px] rounded-full bg-[#607456]/12 blur-[160px]" />
        <div className="absolute top-1/2 -right-40 h-[550px] w-[550px] rounded-full bg-emerald-950/15 blur-[170px]" />
      </div>

      <div className="relative z-10">
        {/* Intro / Filter Header */}
        <IntroHeader
          activeFilter={activeFilter}
          setActiveFilter={setActiveFilter}
          projectCount={filteredProjects.length}
        />

        {/* Stack Animation Deck */}
        <StackDeck
          projects={filteredProjects}
          onCardClick={(slug) => router.push(`/projects/${slug}`)}
        />
      </div>
    </div>
  );
}

// ── Intro Header Component ───────────────────────────────────────────────────
function IntroHeader({
  activeFilter,
  setActiveFilter,
  projectCount,
}: {
  activeFilter: string;
  setActiveFilter: (k: string) => void;
  projectCount: number;
}) {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!containerRef.current) return;
    gsap.fromTo(
      containerRef.current.querySelectorAll(".intro-elem"),
      { opacity: 0, y: 20 },
      { opacity: 1, y: 0, duration: 0.6, stagger: 0.08, ease: "power2.out" }
    );
  }, []);

  return (
    <header ref={containerRef} className="pt-8 pb-3 max-w-6xl mx-auto px-4 sm:px-6">
      {/* Top Bar */}
      <div className="intro-elem flex items-center justify-between mb-6">
        <Link
          href="/"
          className="group flex items-center gap-2.5 px-4 py-2 rounded-full border border-white/10 bg-white/[0.03] backdrop-blur-md text-xs font-semibold text-white/80 hover:text-white hover:bg-white/[0.08] hover:border-white/20 transition-all shadow-lg"
        >
          <ArrowLeft size={15} className="transition-transform group-hover:-translate-x-1 text-[#a3bd96]" />
          <span>Back to Home</span>
        </Link>

        <div className="flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-[#607456]/30 bg-[#607456]/10 text-xs font-mono text-[#a3bd96]">
          <span className="h-2 w-2 rounded-full bg-[#a3bd96] animate-pulse" />
          <span>{projectCount} ARCHIVED PROJECTS</span>
        </div>
      </div>

      {/* Hero Heading */}
      <div className="text-center max-w-2xl mx-auto mb-6">
        <h1 className="intro-elem text-3xl sm:text-5xl font-black uppercase tracking-tight mb-2">
          Featured <span className="text-[#a3bd96]">Projects</span>
        </h1>
        <p className="intro-elem text-xs sm:text-sm text-white/50 leading-relaxed font-normal">
          Enterprise platforms, autonomous multi-agent AI systems, and modern web applications. Scroll down to stack and explore cards.
        </p>
      </div>

      {/* Filter Tabs */}
      <div className="intro-elem flex flex-wrap justify-center gap-2 max-w-3xl mx-auto">
        {FILTERS.map((f) => {
          const isActive = activeFilter === f.key;
          return (
            <button
              key={f.key}
              type="button"
              onClick={() => setActiveFilter(f.key)}
              className={`px-4 py-2 rounded-full text-xs font-semibold tracking-wider transition-all duration-300 cursor-pointer ${
                isActive
                  ? "bg-[#607456] text-white shadow-lg shadow-[#607456]/30 border border-[#a3bd96]/40"
                  : "bg-white/[0.04] text-white/60 hover:text-white hover:bg-white/[0.08] border border-white/10"
              }`}
            >
              {f.label}
            </button>
          );
        })}
      </div>
    </header>
  );
}

// ── Stack Deck Component (Using gsap.context to prevent React removeChild DOM error) ──
function StackDeck({
  projects,
  onCardClick,
}: {
  projects: Project[];
  onCardClick: (slug: string) => void;
}) {
  const sectionRef = useRef<HTMLElement>(null);
  const cardRefs = useRef<HTMLElement[]>([]);

  // Reset refs before rendering
  cardRefs.current = [];

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const cards = cardRefs.current.slice(0, projects.length).filter(Boolean);
    if (cards.length === 0) return;

    // Use gsap.context() so cleanup ctx.revert() safely restores DOM & unpins section BEFORE React unmounts
    const ctx = gsap.context(() => {
      cards.forEach((card, i) => {
        gsap.set(card, {
          zIndex: cards.length - i,
          y: window.innerHeight * 0.22 + i * PEEK,
          scale: stackPose(i).scale * 0.94,
          rotate: 0,
          force3D: true,
          transformOrigin: "50% 0%",
        });
      });

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: section,
          start: "top top",
          end: () => `+=${cards.length * (window.innerHeight * 0.75)}`,
          pin: true,
          scrub: true,
          invalidateOnRefresh: true,
        },
      });

      // Phase 1: Stack Pose
      cards.forEach((card, i) => {
        tl.to(
          card,
          {
            ...stackPose(i),
            ease: "power1.out",
            duration: 1,
            force3D: true,
          },
          i * 0.08
        );
      });

      tl.to({}, { duration: 0.2 });

      // Phase 2: Card Fly Off
      const flyAt = tl.duration();
      const flying = cards.slice(0, -1);

      flying.forEach((card, i) => {
        const time = flyAt + i * 0.85;
        const behind = cards.slice(i + 1);

        tl.to(
          card,
          {
            y: () => -window.innerHeight * 1.05,
            rotate: -15,
            scale: 0.95,
            opacity: 0,
            ease: "power1.inOut",
            duration: 1,
            force3D: true,
          },
          time
        );

        tl.to(
          behind,
          {
            y: (index: number) => stackPose(index).y,
            scale: (index: number) => stackPose(index).scale,
            ease: "power1.out",
            duration: 1,
            force3D: true,
          },
          time
        );
      });

      tl.to({}, { duration: 0.3 });
    }, section);

    const handleResize = () => ScrollTrigger.refresh();
    window.addEventListener("resize", handleResize);

    return () => {
      window.removeEventListener("resize", handleResize);
      ctx.revert(); // Reverts pin spacers and cleans up DOM safely
    };
  }, [projects]);

  if (projects.length === 0) {
    return (
      <div className="py-24 text-center text-xs font-mono text-white/40 border border-dashed border-white/10 rounded-2xl max-w-xl mx-auto my-12">
        No projects matching this filter category.
      </div>
    );
  }

  return (
    <section
      ref={sectionRef}
      className="relative min-h-screen flex flex-col items-center justify-center px-4 py-4 overflow-hidden"
    >
      <div className="relative w-full max-w-[1020px] mx-auto">
        <div className="relative w-full h-[600px] sm:h-[650px]">
          {projects.map((project, i) => {
            const tone = CARD_TONES[i % CARD_TONES.length];
            return (
              <VerticalProjectCard
                key={project.id}
                project={project}
                index={i}
                tone={tone}
                onCardRef={(el) => {
                  if (el) cardRefs.current[i] = el;
                }}
                onCardClick={() => onCardClick(project.slug)}
              />
            );
          })}
        </div>
      </div>
    </section>
  );
}

// ── Unique Senior Dev Card Component (Tags Moved to Content Section Right Side) ──
function VerticalProjectCard({
  project,
  index,
  tone,
  onCardRef,
  onCardClick,
}: {
  project: Project;
  index: number;
  tone: {
    bg: string;
    border: string;
    accent: string;
    highlight: string;
    tagBg: string;
    badgeBorder: string;
  };
  onCardRef: (el: HTMLElement | null) => void;
  onCardClick: () => void;
}) {
  const indexStr = (index + 1).toString().padStart(2, "0");

  const techItems = useMemo(() => {
    if (!project.techStack) return [];
    if (Array.isArray(project.techStack)) return project.techStack.slice(0, 6);
    const all: string[] = [];
    Object.values(project.techStack).forEach((v) => {
      if (Array.isArray(v)) all.push(...v);
    });
    return all.slice(0, 6);
  }, [project.techStack]);

  const keyFeatureHighlights = useMemo(() => {
    if (!project.keyFeatures || !Array.isArray(project.keyFeatures)) return [];
    return project.keyFeatures
      .slice(0, 2)
      .map((f) => (typeof f === "string" ? f : f.name));
  }, [project.keyFeatures]);

  return (
    <article
      ref={(el) => onCardRef(el)}
      onClick={onCardClick}
      style={{
        position: "absolute",
        inset: 0,
        backgroundColor: tone.bg,
        borderColor: tone.border,
        boxShadow: `0 25px 60px -15px rgba(0, 0, 0, 0.8), 0 0 30px ${tone.border}`,
        willChange: "transform, opacity",
      }}
      className="group flex flex-col rounded-3xl border shadow-2xl overflow-hidden cursor-pointer backdrop-blur-2xl transition-all duration-300 hover:border-white/40"
    >
      {/* ── Top Section: Full Clean Thumbnail Banner ─────────────────── */}
      <div className="relative w-full h-[52%] bg-black/60 overflow-hidden flex items-center justify-center border-b border-white/10">
        {project.thumbnail ? (
          <img
            src={project.thumbnail}
            alt={project.title}
            className="w-full h-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-105"
          />
        ) : (
          <div className="flex flex-col items-center justify-center p-6 text-center text-white/30">
            <Code2 size={40} style={{ color: tone.accent }} className="mb-2 opacity-60" />
            <span className="text-[10px] font-mono uppercase tracking-widest text-white/50">
              SYSTEM ARCHITECTURE
            </span>
          </div>
        )}

        {/* Index Overlay Badge (Top Left) */}
        <div className="absolute top-3.5 left-4 px-3 py-1 rounded-full bg-black/80 backdrop-blur-md border border-white/20 text-xs font-mono font-bold text-white flex items-center gap-1.5">
          <span style={{ color: tone.accent }}>[{indexStr}]</span>
        </div>

        {/* Bottom Overlay Info Strip */}
        <div className="absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-black/90 via-black/40 to-transparent flex items-end justify-between px-5 pb-2.5">
          {project.role ? (
            <span className="text-[11px] font-mono text-white/70 flex items-center gap-1.5">
              <Sparkles size={12} style={{ color: tone.accent }} />
              <span>{project.role}</span>
            </span>
          ) : (
            <span className="text-[11px] font-mono text-white/60">Featured Project</span>
          )}

          {techItems.length > 0 && (
            <span className="text-[10px] font-mono text-white/50 hidden sm:inline-block">
              {techItems.length}+ TECH MODULES
            </span>
          )}
        </div>
      </div>

      {/* ── Bottom Section: Content + Badges Moved to Right Side ─────── */}
      <div className="p-5 sm:p-6 flex-1 flex flex-col justify-between">
        <div>
          {/* Header Row: Left Title | Right Badges (Category & Live tag moved here!) */}
          <div className="flex items-start justify-between gap-4 mb-2">
            <h3
              style={{ color: tone.accent }}
              className="text-xl sm:text-2xl font-black tracking-tight group-hover:text-white transition-colors line-clamp-1 flex-1"
            >
              {project.title}
            </h3>

            {/* Right Side Badges Container */}
            <div className="flex items-center gap-2 shrink-0">
              <div
                style={{
                  backgroundColor: tone.tagBg,
                  color: tone.accent,
                  borderColor: tone.badgeBorder,
                }}
                className="px-3 py-1 rounded-full border text-[10px] font-mono uppercase tracking-wider font-semibold backdrop-blur-md"
              >
                {project.category}
              </div>

              {project.links?.live && (
                <div className="hidden sm:flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-emerald-500/20 border border-emerald-500/40 text-[10px] font-mono font-semibold text-emerald-300 backdrop-blur-md">
                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-ping" />
                  <span>LIVE</span>
                </div>
              )}
            </div>
          </div>

          {/* Tagline / Overview */}
          <p className="text-xs sm:text-sm text-white/70 line-clamp-2 leading-relaxed mb-3 font-normal">
            {project.tagline || project.overview}
          </p>

          {/* Key Feature Highlights */}
          {keyFeatureHighlights.length > 0 && (
            <div className="mb-3 flex flex-wrap gap-3 pt-2 border-t border-white/10">
              {keyFeatureHighlights.map((feat, fIdx) => (
                <div key={fIdx} className="flex items-center gap-1.5 text-[11px] text-white/80">
                  <CheckCircle2 size={13} style={{ color: tone.accent }} className="shrink-0" />
                  <span className="truncate max-w-[240px] font-medium">{feat}</span>
                </div>
              ))}
            </div>
          )}

          {/* Tech Badges */}
          {techItems.length > 0 && (
            <div className="flex flex-wrap gap-1.5 mb-2">
              {techItems.map((tech) => (
                <span
                  key={tech}
                  style={{
                    backgroundColor: tone.tagBg,
                    borderColor: tone.badgeBorder,
                    color: tone.accent,
                  }}
                  className="px-2.5 py-1 rounded-lg border text-[10px] font-mono font-medium backdrop-blur-sm"
                >
                  {tech}
                </span>
              ))}
            </div>
          )}
        </div>

        {/* Card Action Footer */}
        <div className="pt-3 border-t border-white/10 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div
              style={{ backgroundColor: tone.highlight }}
              className="group/btn inline-flex items-center gap-2 px-4 py-2 rounded-full text-white text-xs font-semibold transition-all shadow-lg hover:brightness-110"
            >
              <span>Explore Specifications</span>
              <ArrowUpRight
                size={14}
                className="transition-transform group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5"
              />
            </div>
          </div>

          {project.links?.live && (
            <a
              href={project.links.live}
              target="_blank"
              rel="noopener noreferrer"
              onClick={(e) => e.stopPropagation()}
              className="p-2 rounded-full bg-white/10 hover:bg-white/20 text-white/80 hover:text-white transition-colors border border-white/15"
              title="Visit Live Site"
            >
              <ExternalLink size={14} />
            </a>
          )}
        </div>
      </div>
    </article>
  );
}
