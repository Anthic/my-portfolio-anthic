"use client";

import { useState, useMemo, useEffect, useRef } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowLeft,
  ExternalLink,
  Search,
  Grid,
  List,
  Sparkles,
  X,
  ChevronRight,
  Code2,
  Cpu,
  Layers,
  ShieldCheck,
  Zap,
  Globe,
  Briefcase,
  Terminal,
  ArrowUpRight,
  Filter,
  CheckCircle2,
} from "lucide-react";
import { FiGithub as Github } from "react-icons/fi";
import projectData from "@/data/project.json";

type Project = (typeof projectData.projects)[0];

const CATEGORIES = [
  "All",
  "Tax Filing",
  "AI / ML",
  "E-Commerce",
  "Logistics",
  "Real Estate",
  "Community",
];

export default function ProjectsPage() {
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid");
  const [activeModalProject, setActiveModalProject] = useState<Project | null>(null);

  // Mouse position state for spotlight effect
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const containerRef = useRef<HTMLDivElement>(null);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    setMousePos({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
    });
  };

  // Close modal on ESC key
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setActiveModalProject(null);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  // Filter projects based on category and search text
  const filteredProjects = useMemo(() => {
    return projectData.projects.filter((p) => {
      const matchesCategory =
        selectedCategory === "All" ||
        p.category.toLowerCase().includes(selectedCategory.toLowerCase()) ||
        (selectedCategory === "AI / ML" &&
          (p.category.includes("AI") || p.category.includes("Machine Learning")));

      const searchLower = searchQuery.toLowerCase().trim();
      const matchesSearch =
        !searchLower ||
        p.title.toLowerCase().includes(searchLower) ||
        p.category.toLowerCase().includes(searchLower) ||
        p.tagline?.toLowerCase().includes(searchLower) ||
        p.overview?.toLowerCase().includes(searchLower) ||
        (p.role && p.role.toLowerCase().includes(searchLower));

      return matchesCategory && matchesSearch;
    });
  }, [selectedCategory, searchQuery]);

  return (
    <div
      ref={containerRef}
      onMouseMove={handleMouseMove}
      className="min-h-screen bg-[#050608] text-white selection:bg-[#607456] selection:text-white font-sans relative overflow-x-hidden"
    >
      {/* ── Architectural Blueprint Grid Lines Background ────────────── */}
      <div className="pointer-events-none fixed inset-0 z-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.03)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.03)_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)]" />

      {/* ── Mouse Spotlight Glow ────────────────────────────────────── */}
      <div
        className="pointer-events-none fixed inset-0 z-0 transition-opacity duration-300"
        style={{
          background: `radial-gradient(600px circle at ${mousePos.x}px ${mousePos.y}px, rgba(96, 116, 86, 0.12), transparent 80%)`,
        }}
      />

      {/* ── Ambient Background Lighting ─────────────────────────────── */}
      <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden">
        <div className="absolute -top-40 left-1/4 h-[550px] w-[550px] rounded-full bg-[#607456]/10 blur-[160px]" />
        <div className="absolute top-1/2 -right-40 h-[650px] w-[650px] rounded-full bg-emerald-950/20 blur-[180px]" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-14">
        {/* ── Top Navigation Bar ──────────────────────────────────── */}
        <header className="flex items-center justify-between mb-12">
          <Link
            href="/"
            className="group flex items-center gap-3 px-4 py-2 rounded-full border border-white/10 bg-white/[0.03] backdrop-blur-xl text-xs sm:text-sm font-medium text-white/80 hover:text-white hover:bg-white/[0.08] hover:border-white/20 transition-all duration-300 shadow-2xl"
          >
            <ArrowLeft size={16} className="transition-transform group-hover:-translate-x-1 text-[#a3bd96]" />
            <span>Back to Portfolio</span>
          </Link>

          <div className="flex items-center gap-3">
            <div className="hidden sm:flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-[#607456]/30 bg-[#607456]/10 text-xs font-mono text-[#a3bd96]">
              <span className="h-2 w-2 rounded-full bg-[#a3bd96] animate-ping" />
              <span>LIVE ARCHIVE</span>
            </div>
            <div className="px-3.5 py-1.5 rounded-full border border-white/10 bg-white/[0.03] text-xs font-mono text-white/60">
              <span className="text-white font-bold">{projectData.projects.length}</span> PROJECTS
            </div>
          </div>
        </header>

        {/* ── Editorial Hero Section ──────────────────────────────── */}
        <section className="mb-14 relative">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
            className="max-w-4xl"
          >
            <div className="flex items-center gap-2 mb-4">
              <span className="h-px w-8 bg-[#607456]" />
              <span className="text-xs font-mono tracking-[0.25em] uppercase text-[#a3bd96]">
                ARCHIVE // SELECTED WORKS
              </span>
            </div>

            <h1 className="text-4xl sm:text-7xl font-black tracking-tight uppercase leading-[0.95] mb-6">
              Engineering <br />
              <span className="bg-gradient-to-r from-white via-white/90 to-white/40 bg-clip-text text-transparent">
                Digital Systems
              </span>
            </h1>

            <p className="text-sm sm:text-base text-white/60 leading-relaxed max-w-2xl font-normal">
              A curated catalog of production tax engines, autonomous multi-agent AI frameworks, real-time logistics platforms, and bespoke web applications.
            </p>
          </motion.div>

          {/* ── Search & Filter Controls Bar ──────────────────────── */}
          <div className="mt-10 pt-8 border-t border-white/10 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
            {/* Category Tabs */}
            <div className="flex items-center gap-1.5 overflow-x-auto pb-2 lg:pb-0 scrollbar-none">
              {CATEGORIES.map((cat) => {
                const isActive = selectedCategory === cat;
                return (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => setSelectedCategory(cat)}
                    className={`relative px-4 py-2 rounded-full text-xs font-semibold whitespace-nowrap transition-all duration-300 cursor-pointer ${
                      isActive
                        ? "text-white shadow-lg shadow-[#607456]/20"
                        : "text-white/50 hover:text-white/90 hover:bg-white/[0.04]"
                    }`}
                  >
                    {isActive && (
                      <motion.div
                        layoutId="activeCategoryBg"
                        className="absolute inset-0 bg-[#607456] rounded-full"
                        transition={{ type: "spring", stiffness: 400, damping: 30 }}
                      />
                    )}
                    <span className="relative z-10">{cat}</span>
                  </button>
                );
              })}
            </div>

            {/* Search Input & View Switcher */}
            <div className="flex items-center gap-3">
              <div className="relative flex-1 sm:w-72">
                <Search size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-white/40" />
                <input
                  type="text"
                  placeholder="Filter projects or tech..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-10 pr-9 py-2.5 rounded-xl bg-white/[0.03] border border-white/10 text-xs text-white placeholder:text-white/40 focus:outline-none focus:border-[#607456] focus:ring-1 focus:ring-[#607456] transition-all backdrop-blur-md"
                />
                {searchQuery && (
                  <button
                    type="button"
                    onClick={() => setSearchQuery("")}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-white/40 hover:text-white"
                  >
                    <X size={14} />
                  </button>
                )}
              </div>

              <div className="flex items-center p-1 bg-white/[0.03] border border-white/10 rounded-xl shrink-0">
                <button
                  type="button"
                  onClick={() => setViewMode("grid")}
                  className={`p-2 rounded-lg transition-colors cursor-pointer ${
                    viewMode === "grid"
                      ? "bg-[#607456] text-white shadow"
                      : "text-white/40 hover:text-white"
                  }`}
                  title="Grid View"
                >
                  <Grid size={16} />
                </button>
                <button
                  type="button"
                  onClick={() => setViewMode("list")}
                  className={`p-2 rounded-lg transition-colors cursor-pointer ${
                    viewMode === "list"
                      ? "bg-[#607456] text-white shadow"
                      : "text-white/40 hover:text-white"
                  }`}
                  title="List View"
                >
                  <List size={16} />
                </button>
              </div>
            </div>
          </div>
        </section>

        {/* ── Project Showcase ────────────────────────────────────── */}
        {filteredProjects.length === 0 ? (
          <div className="text-center py-24 border border-dashed border-white/10 rounded-3xl bg-white/[0.01]">
            <p className="text-base text-white/60 font-medium mb-3">No projects matching your search filter.</p>
            <button
              type="button"
              onClick={() => {
                setSelectedCategory("All");
                setSearchQuery("");
              }}
              className="text-xs font-mono text-[#a3bd96] underline underline-offset-4 hover:text-white cursor-pointer"
            >
              Clear all filters
            </button>
          </div>
        ) : viewMode === "grid" ? (
          <motion.div
            layout
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
          >
            <AnimatePresence>
              {filteredProjects.map((project, idx) => (
                <ProjectCard
                  key={project.id}
                  project={project}
                  index={idx}
                  onOpenModal={() => setActiveModalProject(project)}
                />
              ))}
            </AnimatePresence>
          </motion.div>
        ) : (
          <motion.div layout className="flex flex-col gap-3">
            <AnimatePresence>
              {filteredProjects.map((project, idx) => (
                <ProjectListItem
                  key={project.id}
                  project={project}
                  index={idx}
                  onOpenModal={() => setActiveModalProject(project)}
                />
              ))}
            </AnimatePresence>
          </motion.div>
        )}
      </div>

      {/* ── Interactive Detail Modal ────────────────────────────── */}
      <AnimatePresence>
        {activeModalProject && (
          <ProjectDetailModal
            project={activeModalProject}
            onClose={() => setActiveModalProject(null)}
          />
        )}
      </AnimatePresence>
    </div>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
// Project Card Component (Handcrafted Grid View)
// ─────────────────────────────────────────────────────────────────────────────
function ProjectCard({
  project,
  index,
  onOpenModal,
}: {
  project: Project;
  index: number;
  onOpenModal: () => void;
}) {
  const techList = useMemo(() => {
    if (!project.techStack) return [];
    if (Array.isArray(project.techStack)) return project.techStack;
    const combined: string[] = [];
    Object.values(project.techStack).forEach((val) => {
      if (Array.isArray(val)) combined.push(...val);
    });
    return combined.slice(0, 4);
  }, [project.techStack]);

  const projectIndexFormatted = (index + 1).toString().padStart(2, "0");

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 25 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.96 }}
      transition={{ duration: 0.4, delay: index * 0.04 }}
      className="group relative flex flex-col justify-between rounded-2xl border border-white/10 bg-[#0c0e12]/80 backdrop-blur-xl overflow-hidden hover:border-[#607456]/60 transition-all duration-500 hover:shadow-[0_20px_50px_rgba(0,0,0,0.6)]"
    >
      <div>
        {/* Card Header Info Strip */}
        <div className="px-5 pt-4 pb-3 flex items-center justify-between border-b border-white/5 text-xs font-mono text-white/40">
          <div className="flex items-center gap-2">
            <span className="text-[#a3bd96] font-bold">[{projectIndexFormatted}]</span>
            <span className="truncate max-w-[140px] uppercase text-[10px] tracking-wider text-white/50">
              {project.category}
            </span>
          </div>
          {project.role && (
            <span className="text-[10px] uppercase tracking-wider px-2 py-0.5 rounded bg-white/5 text-white/60">
              {project.role}
            </span>
          )}
        </div>

        {/* Thumbnail Preview Area */}
        <div className="relative h-48 w-full overflow-hidden bg-[#090b0e] flex items-center justify-center border-b border-white/5 group-hover:bg-[#0f1218] transition-colors">
          {project.thumbnail ? (
            <img
              src={project.thumbnail}
              alt={project.title}
              className="h-full w-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-105"
            />
          ) : (
            <div className="flex flex-col items-center justify-center p-6 text-center">
              <div className="h-12 w-12 rounded-xl bg-[#607456]/15 border border-[#607456]/30 flex items-center justify-center text-[#a3bd96] mb-2 group-hover:scale-110 transition-transform">
                <Code2 size={22} />
              </div>
              <span className="text-[11px] font-mono text-white/40 uppercase tracking-widest">
                ARCHIVE ENTRY
              </span>
            </div>
          )}

          {/* Floating Hover Action Overlay */}
          <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 backdrop-blur-xs flex items-center justify-center gap-3">
            <button
              type="button"
              onClick={onOpenModal}
              className="px-4 py-2 rounded-xl bg-white text-black font-semibold text-xs flex items-center gap-1.5 shadow-xl hover:bg-white/90 transition-all cursor-pointer"
            >
              <span>Explore Details</span>
              <ArrowUpRight size={14} />
            </button>
            {project.links?.live && (
              <a
                href={project.links.live}
                target="_blank"
                rel="noopener noreferrer"
                className="p-2.5 rounded-xl bg-black/80 text-white border border-white/20 hover:bg-black transition-colors"
                title="Live Demo"
              >
                <ExternalLink size={14} />
              </a>
            )}
          </div>
        </div>

        {/* Content Body */}
        <div className="p-5">
          <h3 className="text-lg font-bold text-white group-hover:text-[#a3bd96] transition-colors mb-2 line-clamp-1">
            {project.title}
          </h3>

          <p className="text-xs text-white/60 line-clamp-2 leading-relaxed mb-4 font-normal">
            {project.tagline || project.overview}
          </p>

          {/* Tech Badges */}
          {techList.length > 0 && (
            <div className="flex flex-wrap gap-1.5">
              {techList.map((tech) => (
                <span
                  key={tech}
                  className="px-2.5 py-1 rounded-md bg-white/[0.03] border border-white/10 text-[10px] font-mono text-white/70"
                >
                  {tech}
                </span>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Card Action Footer */}
      <div className="px-5 py-3.5 border-t border-white/5 flex items-center justify-between bg-white/[0.01]">
        <button
          type="button"
          onClick={onOpenModal}
          className="text-xs font-mono text-[#a3bd96] hover:text-white transition-colors flex items-center gap-1 cursor-pointer"
        >
          <span>SPECIFICATIONS</span>
          <ChevronRight size={14} />
        </button>

        {project.links?.live ? (
          <span className="text-[10px] font-mono text-emerald-400/90 flex items-center gap-1">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse" />
            LIVE DEMO
          </span>
        ) : (
          <span className="text-[10px] font-mono text-white/30">CONFIDENTIAL</span>
        )}
      </div>
    </motion.div>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
// Project List Item Component (Handcrafted Executive List View)
// ─────────────────────────────────────────────────────────────────────────────
function ProjectListItem({
  project,
  index,
  onOpenModal,
}: {
  project: Project;
  index: number;
  onOpenModal: () => void;
}) {
  const projectIndexFormatted = (index + 1).toString().padStart(2, "0");

  return (
    <motion.div
      layout
      initial={{ opacity: 0, x: -15 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: 15 }}
      transition={{ duration: 0.3, delay: index * 0.03 }}
      className="group flex flex-col md:flex-row md:items-center justify-between p-4 sm:p-5 rounded-2xl border border-white/10 bg-[#0c0e12]/80 backdrop-blur-xl hover:border-[#607456]/60 transition-all gap-4"
    >
      <div className="flex items-center gap-4 min-w-0">
        <span className="font-mono text-xs text-[#a3bd96] font-bold hidden sm:inline-block">
          [{projectIndexFormatted}]
        </span>

        {/* Thumbnail Preview */}
        <div className="h-14 w-14 rounded-xl bg-neutral-900 overflow-hidden shrink-0 border border-white/10 relative group-hover:scale-105 transition-transform">
          {project.thumbnail ? (
            <img src={project.thumbnail} alt={project.title} className="h-full w-full object-cover" />
          ) : (
            <div className="h-full w-full flex items-center justify-center text-[#a3bd96]">
              <Code2 size={18} />
            </div>
          )}
        </div>

        <div className="min-w-0">
          <div className="flex items-center gap-2 flex-wrap mb-1">
            <h3 className="text-base font-bold text-white group-hover:text-[#a3bd96] transition-colors truncate">
              {project.title}
            </h3>
            <span className="px-2 py-0.5 rounded bg-[#607456]/20 text-[#a3bd96] border border-[#607456]/30 text-[10px] font-mono">
              {project.category}
            </span>
          </div>
          <p className="text-xs text-white/50 truncate max-w-xl">
            {project.tagline || project.overview}
          </p>
        </div>
      </div>

      <div className="flex items-center gap-3 shrink-0 self-end md:self-center">
        {project.links?.live && (
          <a
            href={project.links.live}
            target="_blank"
            rel="noopener noreferrer"
            className="p-2 rounded-xl bg-white/[0.04] hover:bg-white/15 text-white/80 transition-colors border border-white/10"
            title="Live Demo"
          >
            <ExternalLink size={15} />
          </a>
        )}

        <button
          type="button"
          onClick={onOpenModal}
          className="px-4 py-2 rounded-xl bg-[#607456] hover:bg-[#4f6146] text-white text-xs font-semibold uppercase tracking-wider transition-all flex items-center gap-1 cursor-pointer"
        >
          <span>View Spec</span>
          <ChevronRight size={14} />
        </button>
      </div>
    </motion.div>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
// Interactive Full Detail Modal
// ─────────────────────────────────────────────────────────────────────────────
function ProjectDetailModal({
  project,
  onClose,
}: {
  project: Project;
  onClose: () => void;
}) {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 md:p-8">
      {/* Backdrop */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
        className="absolute inset-0 bg-black/85 backdrop-blur-md"
      />

      {/* Modal Card */}
      <motion.div
        initial={{ opacity: 0, scale: 0.96, y: 15 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.96, y: 15 }}
        transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
        className="relative z-10 w-full max-w-4xl max-h-[92vh] overflow-y-auto rounded-3xl border border-white/15 bg-[#090b0e] p-6 sm:p-8 shadow-2xl text-white scrollbar-thin scrollbar-thumb-white/20"
      >
        {/* Header Bar */}
        <div className="flex items-start justify-between gap-4 mb-6 border-b border-white/10 pb-6">
          <div>
            <div className="flex items-center gap-2 mb-2 flex-wrap">
              <span className="px-3 py-1 rounded-full bg-[#607456]/20 text-[#a3bd96] border border-[#607456]/40 text-xs font-mono">
                {project.category}
              </span>
              {project.role && (
                <span className="px-3 py-1 rounded-full bg-white/5 text-white/70 border border-white/10 text-xs font-mono">
                  {project.role}
                </span>
              )}
            </div>

            <h2 className="text-2xl sm:text-4xl font-extrabold text-white tracking-tight">
              {project.title}
            </h2>
            {project.tagline && (
              <p className="text-sm text-white/60 font-medium mt-1">
                {project.tagline}
              </p>
            )}
          </div>

          <button
            type="button"
            onClick={onClose}
            className="p-2.5 rounded-full bg-white/10 hover:bg-white/20 text-white/80 hover:text-white transition-colors cursor-pointer shrink-0"
            title="Close (ESC)"
          >
            <X size={18} />
          </button>
        </div>

        {/* Links CTA Row */}
        <div className="flex items-center gap-3 mb-8 flex-wrap">
          {project.links?.live && (
            <a
              href={project.links.live}
              target="_blank"
              rel="noopener noreferrer"
              className="px-5 py-2.5 rounded-xl bg-[#607456] hover:bg-[#4f6146] text-white text-xs font-semibold flex items-center gap-2 transition-all shadow-lg"
            >
              <Globe size={16} />
              <span>Visit Live Platform</span>
              <ExternalLink size={14} />
            </a>
          )}

          {project.links?.github?.frontend && (
            <a
              href={project.links.github.frontend}
              target="_blank"
              rel="noopener noreferrer"
              className="px-4 py-2.5 rounded-xl bg-white/10 hover:bg-white/20 text-white text-xs font-semibold flex items-center gap-2 transition-all border border-white/10"
            >
              <Github size={16} />
              <span>Frontend Repo</span>
            </a>
          )}

          {project.links?.github?.backend && (
            <a
              href={project.links.github.backend}
              target="_blank"
              rel="noopener noreferrer"
              className="px-4 py-2.5 rounded-xl bg-white/10 hover:bg-white/20 text-white text-xs font-semibold flex items-center gap-2 transition-all border border-white/10"
            >
              <Terminal size={16} />
              <span>Backend Repo</span>
            </a>
          )}
        </div>

        {/* Thumbnail Preview Banner */}
        {project.thumbnail && (
          <div className="mb-8 rounded-2xl overflow-hidden border border-white/10 bg-neutral-950">
            <img
              src={project.thumbnail}
              alt={project.title}
              className="w-full max-h-[380px] object-cover object-top"
            />
          </div>
        )}

        {/* Overview & Core Challenge */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mb-8">
          {project.overview && (
            <div className="p-5 rounded-2xl bg-white/[0.02] border border-white/10">
              <h4 className="text-xs font-mono uppercase tracking-wider text-[#a3bd96] mb-2 flex items-center gap-2">
                <Briefcase size={14} />
                <span>Executive Overview</span>
              </h4>
              <p className="text-xs sm:text-sm text-white/80 leading-relaxed font-normal">
                {project.overview}
              </p>
            </div>
          )}

          {project.challenge && (
            <div className="p-5 rounded-2xl bg-white/[0.02] border border-white/10">
              <h4 className="text-xs font-mono uppercase tracking-wider text-amber-400 mb-2 flex items-center gap-2">
                <Zap size={14} />
                <span>Engineering Challenge</span>
              </h4>
              <p className="text-xs sm:text-sm text-white/80 leading-relaxed font-normal">
                {project.challenge}
              </p>
            </div>
          )}
        </div>

        {/* Key Features */}
        {project.keyFeatures && project.keyFeatures.length > 0 && (
          <div className="mb-8">
            <h3 className="text-xs font-mono uppercase tracking-wider text-white/40 mb-4 flex items-center gap-2">
              <Layers size={15} />
              <span>Key System Features</span>
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {project.keyFeatures.map((feat, idx) => {
                const isObj = typeof feat === "object" && feat !== null;
                const name = isObj ? feat.name : feat;
                const description = isObj ? feat.description : null;
                return (
                  <div
                    key={idx}
                    className="p-4 rounded-xl bg-white/[0.02] border border-white/5 hover:border-white/15 transition-colors"
                  >
                    <h5 className="text-xs font-bold text-white mb-1 flex items-center gap-1.5">
                      <CheckCircle2 size={13} className="text-[#a3bd96] shrink-0" />
                      <span>{name}</span>
                    </h5>
                    {description && (
                      <p className="text-[11px] text-white/60 leading-relaxed pl-5">
                        {description}
                      </p>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* Responsibilities */}
        {project.responsibilities && project.responsibilities.length > 0 && (
          <div className="mb-8">
            <h3 className="text-xs font-mono uppercase tracking-wider text-white/40 mb-3 flex items-center gap-2">
              <ShieldCheck size={15} />
              <span>Key Responsibilities</span>
            </h3>
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              {project.responsibilities.map((resp, idx) => (
                <li
                  key={idx}
                  className="text-xs text-white/70 flex items-start gap-2 bg-white/[0.02] p-2.5 rounded-lg border border-white/5"
                >
                  <span className="h-1.5 w-1.5 rounded-full bg-[#607456] mt-1.5 shrink-0" />
                  <span>{resp}</span>
                </li>
              ))}
            </ul>
          </div>
        )}

        {/* Tech Stack */}
        {project.techStack && (
          <div className="mb-8">
            <h3 className="text-xs font-mono uppercase tracking-wider text-white/40 mb-3 flex items-center gap-2">
              <Cpu size={15} />
              <span>Architecture & Stack</span>
            </h3>
            <div className="flex flex-wrap gap-2">
              {Array.isArray(project.techStack)
                ? project.techStack.map((tech) => (
                    <span
                      key={tech}
                      className="px-3 py-1 rounded-lg bg-white/[0.04] border border-white/10 text-xs font-mono text-white/90"
                    >
                      {tech}
                    </span>
                  ))
                : Object.entries(project.techStack).map(([groupKey, stackItems]) =>
                    Array.isArray(stackItems) ? (
                      stackItems.map((tech) => (
                        <span
                          key={`${groupKey}-${tech}`}
                          className="px-3 py-1 rounded-lg bg-white/[0.04] border border-white/10 text-xs font-mono text-[#a3bd96]"
                        >
                          {tech}
                        </span>
                      ))
                    ) : null
                  )}
            </div>
          </div>
        )}

        {/* Outcome */}
        {project.outcome && (
          <div className="p-5 rounded-2xl bg-[#607456]/10 border border-[#607456]/30 text-xs sm:text-sm text-[#a3bd96]">
            <span className="font-bold text-white block mb-1">Project Impact & Outcome:</span>
            <span>{project.outcome}</span>
          </div>
        )}
      </motion.div>
    </div>
  );
}
