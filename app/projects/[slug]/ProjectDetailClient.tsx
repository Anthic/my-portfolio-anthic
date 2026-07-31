"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import gsap from "gsap";
import {
  ArrowLeft,
  ExternalLink,
  Globe,
  Terminal,
  Zap,
  Layers,
  ShieldCheck,
  CheckCircle2,
  Cpu,
} from "lucide-react";
import { FiGithub as Github } from "react-icons/fi";

type Project = {
  id: number;
  slug: string;
  thumbnail?: string | null;
  title: string;
  category: string;
  tagline?: string | null;
  role?: string | null;
  overview?: string | null;
  challenge?: string | null;
  outcome?: string | null;
  keyFeatures?: unknown;
  responsibilities?: string[];
  techStack?: unknown;
  security?: string[];
  performanceOptimizations?: string[];
  challengesAndSolutions?: unknown;
  links?: {
    live?: string | null;
    github?: {
      frontend?: string | null;
      backend?: string | null;
      agent?: string | null;
      project?: string | null;
      ml?: string | null;
    } | null;
    note?: string | null;
  } | null;
};

// ─── Helpers ──────────────────────────────────────────────────────────────────
function getTechGroups(
  techStack: unknown
): { label: string; items: string[] }[] {
  if (!techStack) return [];
  if (Array.isArray(techStack)) {
    return [{ label: "Stack", items: techStack as string[] }];
  }
  const obj = techStack as Record<string, unknown>;
  return Object.entries(obj)
    .filter(([, v]) => Array.isArray(v) && (v as string[]).length > 0)
    .map(([k, v]) => ({
      label: k.replace(/([A-Z])/g, " $1").replace(/^./, (c) => c.toUpperCase()),
      items: v as string[],
    }));
}

export default function ProjectDetailClient({
  project,
}: {
  project: Project;
}) {
  const containerRef = useRef<HTMLDivElement>(null);
  const techGroups = getTechGroups(project.techStack);

  const ghFront = project.links?.github?.frontend;
  const ghBack = project.links?.github?.backend;
  const ghAgent = project.links?.github?.agent;
  const ghProject =
    (project.links?.github as Record<string, string | null> | null)
      ?.project ?? null;
  const ghMl =
    (project.links?.github as Record<string, string | null> | null)?.ml ??
    null;

  useEffect(() => {
    if (!containerRef.current) return;

    gsap.fromTo(
      containerRef.current.querySelectorAll(".anim-entry"),
      { opacity: 0, y: 25 },
      { opacity: 1, y: 0, duration: 0.7, stagger: 0.08, ease: "power2.out" }
    );
  }, []);

  const features = project.keyFeatures;
  const featuresArr: { name: string; description?: string }[] =
    Array.isArray(features)
      ? features.map((f) =>
          typeof f === "string"
            ? { name: f }
            : (f as { name: string; description?: string })
        )
      : [];

  const challenges = (project as Record<string, unknown>)
    .challengesAndSolutions as
    | { problem: string; solution: string }[]
    | undefined;

  return (
    <div
      ref={containerRef}
      className="min-h-screen bg-[#090909] text-white font-sans selection:bg-[#607456] selection:text-white relative overflow-x-hidden"
    >
      {/* Background Architectural Grid Lines */}
      <div className="pointer-events-none fixed inset-0 z-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.02)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.02)_1px,transparent_1px)] bg-[size:4rem_4rem]" />

      {/* Ambient Glows */}
      <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden">
        <div className="absolute top-0 right-1/4 h-[550px] w-[550px] rounded-full bg-[#607456]/10 blur-[160px]" />
      </div>

      <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-12">
        {/* Top Nav Header */}
        <header className="anim-entry flex items-center justify-between mb-8 pb-6 border-b border-white/10">
          <Link
            href="/projects"
            className="group flex items-center gap-2.5 px-4 py-2 rounded-full border border-white/10 bg-white/[0.03] text-xs font-semibold text-white/80 hover:text-white hover:bg-white/[0.08] hover:border-white/20 transition-all shadow-md"
          >
            <ArrowLeft size={15} className="transition-transform group-hover:-translate-x-1 text-[#a3bd96]" />
            <span>All Projects</span>
          </Link>

          <div className="flex items-center gap-2 flex-wrap">
            {project.links?.live && (
              <a
                href={project.links.live}
                target="_blank"
                rel="noopener noreferrer"
                className="px-4 py-2 rounded-full bg-[#607456] hover:bg-[#4f6146] text-white text-xs font-semibold flex items-center gap-1.5 transition-all shadow-lg shadow-[#607456]/20"
              >
                <Globe size={14} />
                <span>Live Site</span>
                <ExternalLink size={12} />
              </a>
            )}
            {ghFront && (
              <a
                href={ghFront}
                target="_blank"
                rel="noopener noreferrer"
                className="px-3.5 py-2 rounded-full border border-white/10 bg-white/[0.03] text-white/80 hover:text-white text-xs font-semibold flex items-center gap-1.5 transition-all"
              >
                <Github size={14} />
                <span>Frontend</span>
              </a>
            )}
            {ghBack && (
              <a
                href={ghBack}
                target="_blank"
                rel="noopener noreferrer"
                className="px-3.5 py-2 rounded-full border border-white/10 bg-white/[0.03] text-white/80 hover:text-white text-xs font-semibold flex items-center gap-1.5 transition-all"
              >
                <Terminal size={14} />
                <span>Backend</span>
              </a>
            )}
            {(ghAgent || ghProject || ghMl) && (
              <a
                href={(ghAgent ?? ghProject ?? ghMl)!}
                target="_blank"
                rel="noopener noreferrer"
                className="px-3.5 py-2 rounded-full border border-white/10 bg-white/[0.03] text-white/80 hover:text-white text-xs font-semibold flex items-center gap-1.5 transition-all"
              >
                <Github size={14} />
                <span>Repository</span>
              </a>
            )}
          </div>
        </header>

        {/* Hero Title & Info Header */}
        <section className="anim-entry mb-10">
          <div className="flex items-center gap-2 mb-3 flex-wrap">
            <span className="px-3 py-1 rounded-full bg-[#607456]/20 text-[#a3bd96] border border-[#607456]/40 text-xs font-mono">
              {project.category}
            </span>
            {project.role && (
              <span className="px-3 py-1 rounded-full bg-white/5 text-white/70 border border-white/10 text-xs font-mono">
                {project.role}
              </span>
            )}
          </div>

          <h1 className="text-3xl sm:text-5xl md:text-6xl font-black uppercase tracking-tight text-white mb-4">
            {project.title}
          </h1>

          {project.tagline && (
            <p className="text-base sm:text-lg text-white/60 font-medium max-w-3xl leading-relaxed">
              {project.tagline}
            </p>
          )}
        </section>

        {/* Main Full Screenshot Frame */}
        {project.thumbnail && (
          <section className="anim-entry mb-12 rounded-3xl overflow-hidden border border-white/10 bg-neutral-950 shadow-2xl">
            <img
              src={project.thumbnail}
              alt={project.title}
              className="w-full max-h-[500px] object-cover object-top"
            />
          </section>
        )}

        {/* Two-Column Grid Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Left Main Section */}
          <div className="lg:col-span-2 space-y-8">
            {/* Executive Overview */}
            {project.overview && (
              <div className="anim-entry p-6 rounded-2xl bg-white/[0.02] border border-white/10">
                <h3 className="text-xs font-mono uppercase tracking-wider text-[#a3bd96] mb-3 flex items-center gap-2">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#a3bd96]" />
                  <span>Overview</span>
                </h3>
                <p className="text-sm sm:text-base text-white/80 leading-relaxed">
                  {project.overview}
                </p>
              </div>
            )}

            {/* Engineering Challenge */}
            {project.challenge && (
              <div className="anim-entry p-6 rounded-2xl bg-white/[0.02] border border-white/10">
                <h3 className="text-xs font-mono uppercase tracking-wider text-amber-400 mb-3 flex items-center gap-2">
                  <Zap size={14} />
                  <span>Engineering Challenge</span>
                </h3>
                <p className="text-sm text-white/80 leading-relaxed">
                  {project.challenge}
                </p>
              </div>
            )}

            {/* Key Features */}
            {featuresArr.length > 0 && (
              <div className="anim-entry">
                <h3 className="text-xs font-mono uppercase tracking-wider text-white/50 mb-4 flex items-center gap-2">
                  <Layers size={15} />
                  <span>Key Features</span>
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {featuresArr.map((feat, idx) => (
                    <div
                      key={idx}
                      className="p-4 rounded-xl bg-white/[0.02] border border-white/5 hover:border-white/15 transition-colors"
                    >
                      <h4 className="text-xs font-bold text-white mb-1 flex items-center gap-2">
                        <CheckCircle2 size={14} className="text-[#a3bd96] shrink-0" />
                        <span>{feat.name}</span>
                      </h4>
                      {feat.description && (
                        <p className="text-[11px] text-white/60 leading-relaxed pl-5">
                          {feat.description}
                        </p>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Responsibilities */}
            {project.responsibilities && project.responsibilities.length > 0 && (
              <div className="anim-entry">
                <h3 className="text-xs font-mono uppercase tracking-wider text-white/50 mb-3 flex items-center gap-2">
                  <ShieldCheck size={15} />
                  <span>Key Responsibilities</span>
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {project.responsibilities.map((resp, idx) => (
                    <div
                      key={idx}
                      className="text-xs text-white/70 flex items-start gap-2 bg-white/[0.02] p-3 rounded-xl border border-white/5"
                    >
                      <span className="h-1.5 w-1.5 rounded-full bg-[#607456] mt-1.5 shrink-0" />
                      <span>{resp}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Challenges & Solutions */}
            {challenges && challenges.length > 0 && (
              <div className="anim-entry space-y-3">
                <h3 className="text-xs font-mono uppercase tracking-wider text-white/50 mb-3">
                  Challenges & Solutions
                </h3>
                {challenges.map((cs, idx) => (
                  <div
                    key={idx}
                    className="p-4 rounded-xl bg-white/[0.02] border border-white/10 border-l-2 border-l-[#a3bd96]"
                  >
                    <p className="text-xs font-semibold text-amber-300 mb-1">
                      Problem: {cs.problem}
                    </p>
                    <p className="text-xs text-white/70 leading-relaxed">
                      Solution: {cs.solution}
                    </p>
                  </div>
                ))}
              </div>
            )}

            {/* Impact & Outcome */}
            {project.outcome && (
              <div className="anim-entry p-6 rounded-2xl bg-[#607456]/10 border border-[#607456]/30 text-xs sm:text-sm text-[#a3bd96]">
                <span className="font-bold text-white block mb-1 text-sm">
                  Project Outcome & Impact:
                </span>
                <span>{project.outcome}</span>
              </div>
            )}
          </div>

          {/* Right Meta Sidebar */}
          <aside className="space-y-6">
            {/* Specification Sidebar */}
            <div className="anim-entry p-6 rounded-2xl bg-white/[0.02] border border-white/10 space-y-4">
              <h3 className="text-xs font-mono uppercase tracking-wider text-[#a3bd96]">
                Project Meta
              </h3>

              <div className="border-t border-white/10 pt-3">
                <span className="text-[11px] font-mono text-white/40 block mb-1">CATEGORY</span>
                <span className="text-xs font-semibold text-white">{project.category}</span>
              </div>

              {project.role && (
                <div className="border-t border-white/10 pt-3">
                  <span className="text-[11px] font-mono text-white/40 block mb-1">ROLE</span>
                  <span className="text-xs font-semibold text-white">{project.role}</span>
                </div>
              )}

              {project.links?.live && (
                <div className="border-t border-white/10 pt-3">
                  <span className="text-[11px] font-mono text-white/40 block mb-1">STATUS</span>
                  <span className="text-xs font-semibold text-emerald-400 flex items-center gap-1.5">
                    <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-ping" />
                    Production Live
                  </span>
                </div>
              )}
            </div>

            {/* Tech Stack Breakdown */}
            {techGroups.length > 0 && (
              <div className="anim-entry p-6 rounded-2xl bg-white/[0.02] border border-white/10 space-y-4">
                <h3 className="text-xs font-mono uppercase tracking-wider text-white/50 flex items-center gap-2">
                  <Cpu size={14} />
                  <span>Tech Stack</span>
                </h3>

                {techGroups.map((group) => (
                  <div key={group.label} className="space-y-2">
                    <span className="text-[11px] font-mono text-[#a3bd96] uppercase">
                      {group.label}
                    </span>
                    <div className="flex flex-wrap gap-1.5">
                      {group.items.map((tech) => (
                        <span
                          key={tech}
                          className="px-2.5 py-1 rounded-md bg-white/[0.04] border border-white/10 text-[11px] font-mono text-white/80"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            )}

            {/* Security Badges */}
            {project.security && project.security.length > 0 && (
              <div className="anim-entry p-6 rounded-2xl bg-white/[0.02] border border-white/10 space-y-3">
                <h3 className="text-xs font-mono uppercase tracking-wider text-white/50">
                  Security Features
                </h3>
                <div className="flex flex-wrap gap-1.5">
                  {project.security.map((sec) => (
                    <span
                      key={sec}
                      className="px-2.5 py-1 rounded-md bg-white/[0.03] border border-white/10 text-[10px] font-mono text-white/70"
                    >
                      {sec}
                    </span>
                  ))}
                </div>
              </div>
            )}
          </aside>
        </div>
      </div>
    </div>
  );
}
