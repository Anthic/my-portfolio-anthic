"use client";

import { useEffect, useRef } from "react";
import { gsap } from "@/lib/gsap";
import type { IconType } from "react-icons";
import {
  SiHuggingface,
  SiDocker,
  SiFastapi,
  SiJupyter,
  SiLangchain,
  SiLanggraph,
  SiNextdotjs,
  SiNodedotjs,
  SiOpenrouter,
  SiMongodb,
  SiPandas,
  SiPlotly,
  SiPostgresql,
  SiPython,
  SiPytorch,
  SiR,
  SiReact,
  SiScipy,
  SiScikitlearn,
  SiTensorflow,
  SiTypescript,
} from "react-icons/si";

type ServiceIcon = { label: string; Icon: IconType; color: string };

type Service = {
  title: string;
  detail: string;
  leftLogos: ServiceIcon[];
  rightLogos: ServiceIcon[];
};

const services: Service[] = [
  {
    title: "Full-Stack Development",
    detail: "Scalable product experiences from interface to infrastructure.",
    leftLogos: [
      { label: "React", Icon: SiReact, color: "#61DAFB" },
      { label: "Next.js", Icon: SiNextdotjs, color: "#F6F0F0" },
      { label: "TypeScript", Icon: SiTypescript, color: "#3178C6" },
    ],
    rightLogos: [
      { label: "Node.js", Icon: SiNodedotjs, color: "#5FA04E" },
      { label: "PostgreSQL", Icon: SiPostgresql, color: "#4169E1" },
      { label: "Docker", Icon: SiDocker, color: "#2496ED" },
    ],
  },
  {
    title: "Agentic AI & Generative AI",
    detail: "Useful AI systems with thoughtful tools, memory, and workflows.",
    leftLogos: [
      { label: "Hugging Face", Icon: SiHuggingface, color: "#FFD21E" },
      { label: "LangChain", Icon: SiLangchain, color: "#43C8C8" },
      { label: "Python", Icon: SiPython, color: "#3776AB" },
    ],
    rightLogos: [
      { label: "LangGraph", Icon: SiLanggraph, color: "#7C3AED" },
      { label: "OpenRouter", Icon: SiOpenrouter, color: "#FF4B00" },
      { label: "FastAPI", Icon: SiFastapi, color: "#009688" },
    ],
  },
  {
    title: "Machine Learning & Data Science",
    detail: "Reliable models, data pipelines, and clear decision support.",
    leftLogos: [
      { label: "Python", Icon: SiPython, color: "#3776AB" },
      { label: "TensorFlow", Icon: SiTensorflow, color: "#FF6F00" },
      { label: "PyTorch", Icon: SiPytorch, color: "#EE4C2C" },
    ],
    rightLogos: [
      { label: "scikit-learn", Icon: SiScikitlearn, color: "#F7931E" },
      { label: "Pandas", Icon: SiPandas, color: "#A8C6FA" },
      { label: "MongoDB", Icon: SiMongodb, color: "#47A248" },
    ],
  },
  {
    title: "Statistics",
    detail: "Rigorous analysis that turns uncertainty into direction.",
    leftLogos: [
      { label: "R", Icon: SiR, color: "#276DC3" },
      { label: "Jupyter", Icon: SiJupyter, color: "#F37626" },
      { label: "Python", Icon: SiPython, color: "#3776AB" },
    ],
    rightLogos: [
      { label: "SciPy", Icon: SiScipy, color: "#8CAAE6" },
      { label: "Plotly", Icon: SiPlotly, color: "#3F4F75" },
      { label: "PostgreSQL", Icon: SiPostgresql, color: "#4169E1" },
    ],
  },
];

function ServiceIconStack({ icons }: { icons: ServiceIcon[] }) {
  return (
    <div className="flex items-center gap-2">
      {icons.map(({ label, Icon, color }) => (
        <span
          key={label}
          data-service-logo
          title={label}
          aria-label={label}
          className="flex h-11 w-11 items-center justify-center rounded-full border border-white/25 bg-[#111]/75 text-white shadow-[0_6px_0_rgba(0,0,0,0.18),0_14px_24px_rgba(0,0,0,0.18)] will-change-transform"
        >
          <Icon
            data-service-icon
            aria-hidden="true"
            className="h-5 w-5 will-change-transform"
            style={{ color }}
          />
        </span>
      ))}
    </div>
  );
}

function ServiceRow({ service, index }: { service: Service; index: number }) {
  const rowRef = useRef<HTMLDivElement>(null);
  const fillRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const timelineRef = useRef<gsap.core.Timeline | null>(null);
  const floatTimelineRef = useRef<gsap.core.Timeline | null>(null);

  useEffect(() => {
    const row = rowRef.current;
    const fill = fillRef.current;
    const content = contentRef.current;

    if (!row || !fill || !content) return;

    const logos = row.querySelectorAll<HTMLElement>("[data-service-logo]");
    const iconFaces = row.querySelectorAll<HTMLElement>("[data-service-icon]");

    const ctx = gsap.context(() => {
      gsap.set(fill, { scaleY: 0, transformOrigin: "center bottom" });
      gsap.set(logos, { autoAlpha: 0, y: 20 });

      timelineRef.current = gsap
        .timeline({ paused: true, defaults: { overwrite: "auto" } })
        .to(fill, { scaleY: 1, duration: 0.5, ease: "power3.out" }, 0)
        .to(content, { color: "#F6F0F0", duration: 0.5, ease: "power3.out" }, 0)
        .to(
          logos,
          {
            autoAlpha: 1,
            y: 0,
            duration: 0.34,
            ease: "power3.out",
            stagger: 0.045,
          },
          0.12,
        );

      // Nested icon faces float independently from the cards' entrance motion.
      floatTimelineRef.current = gsap
        .timeline({ paused: true })
        .to(iconFaces, {
          y: -5,
          rotation: 7,
          duration: 0.85,
          ease: "sine.inOut",
          stagger: { each: 0.1, from: "random" },
        })
        .to(iconFaces, {
          y: 2,
          rotation: -5,
          duration: 0.85,
          ease: "sine.inOut",
          stagger: { each: 0.1, from: "random" },
          repeat: -1,
          yoyo: true,
        });
    }, row);

    return () => ctx.revert();
  }, []);

  const play = () => {
    if (window.matchMedia("(hover: hover) and (pointer: fine)").matches) {
      timelineRef.current?.play();
      floatTimelineRef.current?.restart();
    }
  };

  const reverse = () => {
    timelineRef.current?.reverse();
    floatTimelineRef.current?.pause(0);
  };

  return (
    <div
      ref={rowRef}
      className="group relative isolate overflow-hidden border-b border-white/12"
      onPointerEnter={play}
      onPointerLeave={reverse}
    >
      <div
        ref={fillRef}
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-[#607456]"
      />
      <div
        ref={contentRef}
        className="grid min-h-32 grid-cols-[1fr_auto] items-center gap-6 py-7 text-white transition-none sm:min-h-36 sm:grid-cols-[auto_1fr_auto] sm:py-8"
      >
        <div className="hidden items-center gap-8 md:flex">
          <ServiceIconStack icons={service.leftLogos} />
        </div>

        <div className="min-w-0">
          <span className="mb-3 block text-[10px] font-semibold uppercase tracking-[0.22em] text-current/55">
            0{index + 1}
          </span>
          <h3
            className="text-2xl font-semibold tracking-[-0.04em] sm:text-3xl lg:text-4xl"
            style={{ fontFamily: "Satoshi, system-ui, sans-serif" }}
          >
            {service.title}
          </h3>
          <p className="mt-2 max-w-xl text-sm leading-relaxed text-current/65 sm:text-base">
            {service.detail}
          </p>
        </div>

        <div className="hidden items-center justify-end gap-8 md:flex">
          <ServiceIconStack icons={service.rightLogos} />
        </div>
        <span className="text-sm font-medium text-current/60 md:hidden">+</span>
      </div>
    </div>
  );
}

export default function ServicesSection() {
  return (
    <section
      id="services"
      className="relative bg-[#090909] px-5 py-24 sm:px-8 lg:px-12 lg:py-32"
    >
      <div className="mx-auto max-w-7xl">
        <div className="mb-14 flex items-end justify-between gap-6 sm:mb-18">
          <div>
            <p className="mb-4 text-xs uppercase tracking-[0.38em] text-[#9CB080]">
              What I do
            </p>
            <h2
              className="text-5xl font-semibold tracking-[-0.06em] text-white sm:text-6xl lg:text-7xl"
              style={{ fontFamily: "Satoshi, system-ui, sans-serif" }}
            >
              Services
            </h2>
          </div>
          <p className="hidden max-w-62.5 text-right text-sm leading-relaxed text-white/45 md:block">
            Built for teams that need intelligent, dependable digital products.
          </p>
        </div>

        <div className="border-t border-white/12">
          {services.map((service, index) => (
            <ServiceRow key={service.title} service={service} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}
