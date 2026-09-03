"use client";

import { useEffect, useState, useRef, type MouseEvent } from "react";
import { AnimatePresence, motion } from "framer-motion";
import Image from "next/image";
import { ArrowRight, Menu, X } from "lucide-react";
import { getLenisInstance } from "@/lib/lenis";

const navItems = [
  { label: "Work", href: "#recent-works", scrollTarget: "#recent-works" },
  { label: "Services", href: "#services", scrollTarget: "#services" },
  // These are phases within the pinned About sequence, rather than separate
  // DOM sections. Their progress values place the visitor at the relevant view.
  {
    label: "About",
    href: "#about",
    scrollTarget: "#about",
    sequenceProgress: 0.38,
  },
  {
    label: "Stats",
    href: "#statistics",
    scrollTarget: "#about",
    sequenceProgress: 0,
  },
  {
    label: "Stack",
    href: "#stack",
    scrollTarget: "#about",
    sequenceProgress: 0.8,
  },
];

type NavbarProps = {
  isReady?: boolean;
};

function NavLink({
  label,
  href,
  onClick,
}: {
  label: string;
  href: string;
  onClick: (event: MouseEvent<HTMLAnchorElement>) => void;
}) {
  return (
    <a
      href={href}
      onClick={onClick}
      className="whitespace-nowrap rounded-full px-3 xl:px-4 py-2 text-[11px] lg:text-[12px] xl:text-[13px] 2xl:text-[14px] font-semibold uppercase tracking-widest text-black/60 transition-colors duration-200 hover:bg-black/5 hover:text-black"
      style={{ fontFamily: "Satoshi, system-ui, sans-serif" }}
    >
      {label}
    </a>
  );
}
function HireBtn({ onClick }: { onClick?: () => void }) {
  return (
    <a
      href="#contact"
      onClick={onClick}
      className="group flex shrink-0 items-center overflow-hidden rounded-full bg-[#607456] transition-all duration-300 hover:bg-[#4f6146] hover:shadow-[0_0_15px_rgba(96,116,86,0.3)]"
    >
      <span
        className="whitespace-nowrap px-4 xl:px-5 py-2 text-[11px] lg:text-[12px] font-semibold uppercase tracking-[0.14em] text-[#F6F0F0]"
        style={{ fontFamily: "Satoshi, system-ui, sans-serif" }}
      >
        Hire Me
      </span>
      <span className="mr-1 flex h-8 w-8 lg:h-9 lg:w-9 shrink-0 items-center justify-center rounded-full bg-white/10 transition-colors group-hover:bg-white/20">
        <ArrowRight size={11} className="text-[#F6F0F0]" />
      </span>
    </a>
  );
}

export default function Navbar({ isReady = true }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [visible, setVisible] = useState(true);
  const lastScrollY = useRef(0);

  useEffect(() => {
    const onScroll = () => {
      const currentScrollY = window.scrollY;
      setScrolled(currentScrollY > 60);

      // Hide on scroll down, show on scroll up
      if (currentScrollY > lastScrollY.current && currentScrollY > 100) {
        setVisible(false);
      } else {
        setVisible(true);
      }

      lastScrollY.current = currentScrollY;
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });

    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const scrollToSection = (
    event: MouseEvent<HTMLAnchorElement>,
    item: (typeof navItems)[number],
  ) => {
    event.preventDefault();

    const target = document.querySelector<HTMLElement>(item.scrollTarget);
    if (!target) return;

    const sequenceOffset = item.sequenceProgress
      ? window.innerHeight * 8 * item.sequenceProgress
      : 0;
    const top =
      target.getBoundingClientRect().top + window.scrollY + sequenceOffset;
    const lenis = getLenisInstance();

    if (lenis) {
      lenis.scrollTo(top, { offset: -84, duration: 1.05 });
    } else {
      window.scrollTo({ top: top - 84, behavior: "smooth" });
    }

    window.history.replaceState(null, "", item.href);
  };

  return (
    <>
      <nav
        className="fixed left-0 top-0 z-50 hidden w-full justify-center px-3 pt-4 md:flex"
        aria-label="Primary navigation"
        style={{
          transform:
            visible || mobileOpen ? "translateY(0)" : "translateY(-120px)",
          transition: "transform 0.4s cubic-bezier(0.25, 1, 0.5, 1)",
        }}
      >
        <motion.div
          initial={{ opacity: 0, y: -18 }}
          animate={isReady ? { opacity: 1, y: 0 } : { opacity: 0, y: -18 }}
          transition={{
            type: "spring",
            stiffness: 260,
            damping: 28,
          }}
          className="flex h-15 w-[calc(100vw-24px)] max-w-[95%] sm:max-w-160 md:max-w-190 lg:max-w-230 xl:max-w-270 2xl:max-w-310 items-center overflow-hidden rounded-full border border-black/10 bg-[#E8F5FF]/94 px-4 lg:px-5 shadow-[0_18px_42px_rgba(0,0,0,0.12),0_4px_16px_rgba(0,0,0,0.1),inset_0_1px_0_rgba(255,255,255,0.8)] backdrop-blur-xl transition-all duration-300"
          style={{
            backgroundColor: scrolled
              ? "rgba(232, 245, 255, 0.88)"
              : "rgba(232, 245, 255, 0.94)",
            backgroundImage: scrolled
              ? "linear-gradient(135deg, rgba(255,255,255,0.92), rgba(226,244,255,0.88) 52%, rgba(232,255,248,0.86))"
              : "linear-gradient(135deg, rgba(255,255,255,0.98), rgba(226,244,255,0.94) 52%, rgba(232,255,248,0.92))",
            borderColor: scrolled
              ? "rgba(9, 9, 9, 0.15)"
              : "rgba(9, 9, 9, 0.08)",
            boxShadow: scrolled
              ? "0 4px 24px rgba(0,0,0,0.12), inset 0 1px 0 rgba(255,255,255,0.6)"
              : "0 18px 42px rgba(0,0,0,0.12), inset 0 1px 0 rgba(255,255,255,0.8)",
          }}
        >
          <a
            href="#home"
            aria-label="Anthic Kumar Singh portfolio home"
            className="mr-3 flex w-30 shrink-0 items-center md:w-33.75 lg:w-37.5 xl:w-41.25 2xl:w-45"
          >
            <Image
              src="/logos/navbar logo.png"
              alt="Anthic Kumar Singh"
              width={150}
              height={30}
              priority
              className="h-full w-auto object-cover"
            />
          </a>

          <div className="flex min-w-0 flex-1 items-center justify-center gap-2 md:gap-3 lg:gap-4 xl:gap-5 2xl:gap-6">
            {navItems.map((item) => (
              <NavLink
                key={item.label}
                label={item.label}
                href={item.href}
                onClick={(event) => scrollToSection(event, item)}
              />
            ))}
          </div>

          <HireBtn />
        </motion.div>
      </nav>

      <nav
        className="fixed left-0 top-0 z-50 w-full px-4 pt-4 md:hidden"
        aria-label="Mobile navigation"
        style={{
          transform:
            visible || mobileOpen ? "translateY(0)" : "translateY(-120px)",
          transition: "transform 0.4s cubic-bezier(0.25, 1, 0.5, 1)",
        }}
      >
        <div className="flex items-center justify-between gap-3">
          <a
            href="#home"
            aria-label="Anthic Kumar Singh portfolio home"
            className="flex h-14 w-[clamp(140px,42vw,172px)] shrink-0 items-center overflow-hidden rounded-full border border-black/10 p-1.5 shadow-[0_6px_28px_rgba(0,0,0,0.12)] backdrop-blur-xl"
            style={{
              background:
                "linear-gradient(135deg, rgba(255,255,255,0.98), rgba(226,244,255,0.94) 52%, rgba(232,255,248,0.92))",
            }}
          >
            <div className="relative h-full w-full">
              <Image
                src="/logos/navbar logo.png"
                alt="Anthic Kumar Singh"
                fill
                priority
                className="h-full w-full object-cover"
                sizes="(max-width: 770px) 180px, 0px"
              />
            </div>
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((current) => !current)}
            className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-black/10 text-black shadow-[0_6px_28px_rgba(0,0,0,0.12)] backdrop-blur-xl"
            style={{
              background:
                "linear-gradient(135deg, rgba(255,255,255,0.98), rgba(226,244,255,0.94) 52%, rgba(232,255,248,0.92))",
            }}
            aria-label="Menu"
          >
            {mobileOpen ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>

        <AnimatePresence>
          {mobileOpen && (
            <motion.div
              initial={{ opacity: 0, y: -14 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -14 }}
              transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
              className="mt-3 rounded-[28px] border border-black/10 px-5 pb-6 pt-5 shadow-[0_24px_70px_rgba(0,0,0,0.12)] backdrop-blur-2xl"
              style={{
                background:
                  "linear-gradient(135deg, rgba(255,255,255,0.98), rgba(226,244,255,0.94) 52%, rgba(232,255,248,0.92))",
              }}
            >
              <div className="flex flex-col">
                {navItems.map((item) => (
                  <a
                    key={item.label}
                    href={item.href}
                    onClick={(event) => {
                      setMobileOpen(false);
                      scrollToSection(event, item);
                    }}
                    className="flex items-center justify-between border-b border-black/8 py-3.5 text-[clamp(1.35rem,6vw,1.8rem)] font-black tracking-[-0.04em] text-black"
                    style={{ fontFamily: "Satoshi, system-ui, sans-serif" }}
                  >
                    <span>{item.label}</span>
                    <ArrowRight size={18} className="text-black/30" />
                  </a>
                ))}

                <div className="pt-6">
                  <HireBtn onClick={() => setMobileOpen(false)} />
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>
    </>
  );
}
