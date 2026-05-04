"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { ParticleCanvas } from "@/components/ui/ParticleCanvas";
import { MagneticWrap } from "@/components/ui/MagneticWrap";
import { Marquee } from "@/components/ui/Marquee";
import { Counter } from "@/components/ui/Counter";

const aiTools = [
  {
    name: "Claude",
    logo: (
      <svg viewBox="0 0 24 24" fill="none" className="h-5 w-5 shrink-0">
        <line x1="12" y1="2" x2="12" y2="9" stroke="#CC785C" strokeWidth="2.5" strokeLinecap="round" />
        <line x1="12" y1="15" x2="12" y2="22" stroke="#CC785C" strokeWidth="2.5" strokeLinecap="round" />
        <line x1="3.1" y1="6.5" x2="8.6" y2="9.5" stroke="#CC785C" strokeWidth="2.5" strokeLinecap="round" />
        <line x1="15.4" y1="14.5" x2="20.9" y2="17.5" stroke="#CC785C" strokeWidth="2.5" strokeLinecap="round" />
        <line x1="3.1" y1="17.5" x2="8.6" y2="14.5" stroke="#CC785C" strokeWidth="2.5" strokeLinecap="round" />
        <line x1="15.4" y1="9.5" x2="20.9" y2="6.5" stroke="#CC785C" strokeWidth="2.5" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    name: "Gemini",
    logo: (
      <svg viewBox="0 0 24 24" className="h-5 w-5 shrink-0">
        <path d="M12 2C12 7.52 16.48 12 22 12C16.48 12 12 16.48 12 22C12 16.48 7.52 12 2 12C7.52 12 12 7.52 12 2Z" fill="#4285F4" />
      </svg>
    ),
  },
  {
    name: "Google Antigravity",
    logo: (
      <svg viewBox="0 0 24 24" fill="none" className="h-5 w-5 shrink-0">
        <path d="M12 3L4 20h5l3-6 3 6h5L12 3Z" fill="#4285F4" />
        <path d="M8.5 16h7" stroke="#EA4335" strokeWidth="1.8" strokeLinecap="round" />
        <circle cx="18.5" cy="5.5" r="2.5" fill="#FBBC04" />
      </svg>
    ),
  },
  {
    name: "Perplexity",
    logo: (
      <svg viewBox="0 0 24 24" fill="none" className="h-5 w-5 shrink-0">
        <circle cx="12" cy="12" r="9" stroke="#20808D" strokeWidth="1.5" />
        <path d="M12 5v14M5 12h14" stroke="#20808D" strokeWidth="1.5" strokeLinecap="round" />
        <path d="M7.05 7.05l9.9 9.9M16.95 7.05l-9.9 9.9" stroke="#20808D" strokeWidth="1.5" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    name: "ChatGPT",
    logo: (
      <svg viewBox="0 0 24 24" fill="none" className="h-5 w-5 shrink-0">
        <path d="M12 3a9 9 0 100 18A9 9 0 0012 3z" stroke="#10A37F" strokeWidth="1.5" />
        <path d="M9 9.5c.5-2 3.5-2.5 4.5-.5s-.5 4-2.5 4.5-3.5-1-3-3" stroke="#10A37F" strokeWidth="1.5" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    name: "Stitch",
    logo: (
      <svg viewBox="0 0 24 24" fill="none" className="h-5 w-5 shrink-0">
        <circle cx="12" cy="12" r="9" stroke="#111" strokeWidth="1.5" />
        <path d="M8 16c1.5-3 5.5-8.5 8-9.5" stroke="#111" strokeWidth="2" strokeLinecap="round" />
        <circle cx="16" cy="6.5" r="1.5" fill="#111" />
      </svg>
    ),
  },
  {
    name: "Emergent",
    logo: (
      <svg viewBox="0 0 24 24" className="h-5 w-5 shrink-0">
        <rect width="24" height="24" rx="4" fill="#0A0A0A" />
        <rect x="5" y="9" width="9" height="1.5" rx="0.75" fill="#00B4C6" />
        <rect x="5" y="12" width="7" height="1.5" rx="0.75" fill="#00B4C6" />
        <rect x="5" y="15" width="9" height="1.5" rx="0.75" fill="#00B4C6" />
      </svg>
    ),
  },
  {
    name: "Cursor",
    logo: (
      <svg viewBox="0 0 24 24" className="h-5 w-5 shrink-0">
        <path d="M5 3l14 9-8 1.5-3 8.5z" fill="#111" strokeLinejoin="round" />
      </svg>
    ),
  },
  {
    name: "Copilot",
    logo: (
      <svg viewBox="0 0 24 24" fill="none" className="h-5 w-5 shrink-0">
        <circle cx="8.5" cy="12" r="5.5" fill="#F3821B" fillOpacity="0.9" />
        <circle cx="15.5" cy="12" r="5.5" fill="#24BFA5" fillOpacity="0.9" />
        <circle cx="8.5" cy="11.5" r="2" fill="white" />
        <circle cx="15.5" cy="11.5" r="2" fill="white" />
        <circle cx="9" cy="11.5" r="1" fill="#333" />
        <circle cx="16" cy="11.5" r="1" fill="#333" />
      </svg>
    ),
  },
  {
    name: "KiCo",
    logo: (
      <svg viewBox="0 0 24 24" fill="none" className="h-5 w-5 shrink-0">
        <rect x="2.5" y="2.5" width="8" height="8" rx="1" stroke="#F5C518" strokeWidth="2" />
        <rect x="13.5" y="2.5" width="8" height="8" rx="1" stroke="#F5C518" strokeWidth="2" />
        <rect x="2.5" y="13.5" width="8" height="8" rx="1" stroke="#F5C518" strokeWidth="2" />
        <rect x="13.5" y="13.5" width="8" height="8" rx="1" stroke="#F5C518" strokeWidth="2" />
      </svg>
    ),
  },
  {
    name: "v0",
    logo: (
      <svg viewBox="0 0 24 24" className="h-5 w-5 shrink-0">
        <path d="M12 4L22 20H2L12 4Z" fill="#000" />
      </svg>
    ),
  },
  {
    name: "Replit",
    logo: (
      <svg viewBox="0 0 24 24" className="h-5 w-5 shrink-0">
        <path d="M4 4h8v5H4z" fill="#F26207" />
        <path d="M12 4h8v5H12z" fill="#F26207" fillOpacity="0.5" />
        <path d="M4 9h8v6H4z" fill="#F26207" fillOpacity="0.8" />
        <path d="M4 15h8v5H4z" fill="#F26207" />
        <path d="M12 15h8v5H12z" fill="#F26207" fillOpacity="0.5" />
      </svg>
    ),
  },
  {
    name: "Make",
    logo: (
      <svg viewBox="0 0 24 24" className="h-5 w-5 shrink-0">
        <circle cx="4.5" cy="12" r="3.5" fill="#6C1FD4" />
        <circle cx="12" cy="12" r="3.5" fill="#9B47F7" />
        <circle cx="19.5" cy="12" r="3.5" fill="#C67EFF" />
      </svg>
    ),
  },
  {
    name: "Roocode",
    logo: (
      <svg viewBox="0 0 24 24" fill="none" className="h-5 w-5 shrink-0">
        <ellipse cx="13" cy="9" rx="5" ry="6" stroke="#111" strokeWidth="1.5" />
        <path d="M8 13c-2.5 1.5-4 5-3.5 8" stroke="#111" strokeWidth="1.5" strokeLinecap="round" />
        <path d="M18 8c2 0 4 1 4 3s-2 3-4 3" stroke="#111" strokeWidth="1.5" strokeLinecap="round" />
        <circle cx="14" cy="7" r="1" fill="#111" />
      </svg>
    ),
  },
  {
    name: "DeepSeek",
    logo: (
      <svg viewBox="0 0 24 24" fill="none" className="h-5 w-5 shrink-0">
        <path d="M4 13C4 9 6 6 10 5C14 4 19 6 20 10C21 14 18 18 14 19C10 20 4 17 4 13Z" stroke="#0066CC" strokeWidth="1.5" fill="#0066CC" fillOpacity="0.15" />
        <path d="M4 13c2.5-1 5 0 6 2.5" stroke="#0066CC" strokeWidth="1.5" strokeLinecap="round" />
        <circle cx="16.5" cy="9" r="1.5" fill="#0066CC" />
      </svg>
    ),
  },
  {
    name: "Grok",
    logo: (
      <svg viewBox="0 0 24 24" fill="none" className="h-5 w-5 shrink-0">
        <circle cx="12" cy="12" r="9" stroke="#111" strokeWidth="1.5" />
        <path d="M8 8l4 4-4 4M12 16h4" stroke="#111" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
  },
  {
    name: "Trae",
    logo: (
      <svg viewBox="0 0 24 24" className="h-5 w-5 shrink-0">
        <rect width="24" height="24" rx="4" fill="#0A0A0A" />
        <path d="M5 9l5 3-5 3" stroke="#00FF7F" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M13 15h6" stroke="#00FF7F" strokeWidth="1.8" strokeLinecap="round" />
      </svg>
    ),
  },
];

const stats = [
  { value: "200+", label: "Projects delivered" },
  { value: "50+", label: "Enterprise clients" },
  { value: "99.9%", label: "Infrastructure uptime" },
  { value: "8", label: "Industries served" },
];

export function Hero() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      const section = sectionRef.current;
      if (!section) return;
      section
        .querySelectorAll(
          "[data-h-badge],[data-h-line],[data-h-ticker],[data-h-sub],[data-h-bar],[data-cine-top],[data-cine-bottom],[data-cine-sweep]"
        )
        .forEach((el) => {
          const h = el as HTMLElement;
          h.style.opacity = "1";
          h.style.transform = "none";
        });
      section
        .querySelectorAll("[data-cine-top],[data-cine-bottom]")
        .forEach((el) => {
          (el as HTMLElement).style.height = "0";
        });
      section.querySelectorAll("[data-h-ctas] > *").forEach((el) => {
        (el as HTMLElement).style.opacity = "1";
        (el as HTMLElement).style.transform = "none";
      });
      return;
    }

    let cleanup: (() => void) | undefined;
    let started = false;

    function startAnimation() {
      if (started) return;
      started = true;

      (async () => {
        try {
          const { gsap } = await import("gsap");
          const section = sectionRef.current;
          if (!section) return;

          const tl = gsap.timeline();

          /* ── Phase 1: Cinematic reveal ── */

          // Letterbox bars retract
          tl.to("[data-cine-top]", {
            height: 0,
            duration: 1.1,
            ease: "power3.inOut",
          }, 0);
          tl.to("[data-cine-bottom]", {
            height: 0,
            duration: 1.1,
            ease: "power3.inOut",
          }, 0);

          // Content scale zoom-out
          tl.fromTo(
            "[data-cine-content]",
            { scale: 1.08, opacity: 0.6 },
            { scale: 1, opacity: 1, duration: 2.0, ease: "power2.out" },
            0
          );

          // Vignette fades in gently
          tl.fromTo(
            "[data-cine-vignette]",
            { opacity: 0 },
            { opacity: 1, duration: 1.6, ease: "power1.inOut" },
            0.2
          );

          /* ── Phase 2: Content choreography ── */

          tl.fromTo(
            "[data-h-badge]",
            { opacity: 0, y: -14, scale: 0.94 },
            { opacity: 1, y: 0, scale: 1, duration: 0.55, ease: "back.out(1.6)" },
            0.5
          );

          tl.fromTo(
            "[data-h-line]",
            { opacity: 0, y: 64, skewY: 2 },
            {
              opacity: 1,
              y: 0,
              skewY: 0,
              duration: 1.0,
              stagger: 0.12,
              ease: "expo.out",
            },
            0.6
          );

          tl.fromTo(
            "[data-h-ticker]",
            { opacity: 0 },
            { opacity: 1, duration: 0.5 },
            "-=0.4"
          );

          tl.fromTo(
            "[data-h-sub]",
            { opacity: 0, y: 24, filter: "blur(6px)" },
            { opacity: 1, y: 0, filter: "blur(0px)", duration: 0.7, ease: "power2.out" },
            "-=0.3"
          );

          tl.fromTo(
            "[data-h-ctas] > *",
            { opacity: 0, y: 20 },
            { opacity: 1, y: 0, duration: 0.5, stagger: 0.1, ease: "power2.out" },
            "-=0.4"
          );

          tl.fromTo(
            "[data-h-bar]",
            { opacity: 0, y: 14 },
            { opacity: 1, y: 0, duration: 0.5, ease: "power2.out" },
            "-=0.2"
          );

          /* ── Phase 3: Light sweep ── */
          tl.fromTo(
            "[data-cine-sweep]",
            { xPercent: -120, opacity: 0 },
            { xPercent: 350, opacity: 1, duration: 1.2, ease: "power2.inOut" },
            "-=0.6"
          );

          cleanup = () => tl.kill();
        } catch {
          const section = sectionRef.current;
          if (!section) return;
          section
            .querySelectorAll(
              "[data-h-badge],[data-h-line],[data-h-ticker],[data-h-sub],[data-h-bar]"
            )
            .forEach((el) => {
              (el as HTMLElement).style.opacity = "1";
              (el as HTMLElement).style.transform = "none";
            });
          section.querySelectorAll("[data-h-ctas] > *").forEach((el) => {
            (el as HTMLElement).style.opacity = "1";
            (el as HTMLElement).style.transform = "none";
          });
          section.querySelectorAll("[data-cine-top],[data-cine-bottom]").forEach((el) => {
            (el as HTMLElement).style.height = "0";
          });
        }
      })();
    }

    // Sync with loader exit for seamless handoff
    window.addEventListener("loader-exit", startAnimation, { once: true });
    // Fallback if loader-exit never fires
    const fallback = setTimeout(startAnimation, 4000);

    return () => {
      cleanup?.();
      window.removeEventListener("loader-exit", startAnimation);
      clearTimeout(fallback);
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative flex min-h-[100svh] flex-col overflow-hidden"
    >
      {/* ── Cinematic letterbox bars ── */}
      <div
        data-cine-top
        className="absolute top-0 left-0 right-0 z-30 pointer-events-none"
        style={{ height: "13vh", background: "#020617" }}
      />
      <div
        data-cine-bottom
        className="absolute bottom-0 left-0 right-0 z-30 pointer-events-none"
        style={{ height: "13vh", background: "#020617" }}
      />

      {/* ── Light sweep beam ── */}
      <div
        data-cine-sweep
        className="absolute top-0 bottom-0 z-[15] pointer-events-none"
        style={{
          width: "28%",
          background:
            "linear-gradient(105deg, transparent 10%, rgba(255,255,255,0.05) 40%, rgba(167,139,250,0.04) 50%, rgba(6,182,212,0.03) 60%, transparent 90%)",
          opacity: 0,
        }}
      />

      {/* ── Vignette overlay ── */}
      <div
        data-cine-vignette
        className="absolute inset-0 z-[5] pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse 75% 65% at 50% 45%, transparent 35%, rgba(2,6,23,0.4) 100%)",
          opacity: 0,
        }}
      />

      {/* Background layers */}
      <ParticleCanvas />
      <div className="ai-grid" />
      <div className="aurora" />
      <div className="ai-scanline" />

      {/* ── Cinematic content wrapper (scales in) ── */}
      <div
        data-cine-content
        className="relative z-10 flex flex-1 flex-col"
        style={{ transformOrigin: "center 40%" }}
      >
        {/* Centered main content */}
        <div className="flex flex-1 flex-col items-center justify-center px-4 sm:px-6 lg:px-8 pt-24 pb-44 sm:pt-28 sm:pb-28 text-center w-full max-w-6xl mx-auto">

          {/* Live status badge */}
          <div data-h-badge style={{ opacity: 0 }}>
            <span className="inline-flex items-center gap-2 rounded-full border border-border bg-surface/70 px-3 py-1.5 sm:px-4 sm:py-2 text-[11px] sm:text-xs font-medium text-muted backdrop-blur-sm">
              <span className="relative flex h-2 w-2 shrink-0">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-green-400 opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-green-500" />
              </span>
              <span className="text-subtle">Active</span>
              <span className="h-3 w-px bg-border" />
              <span className="gradient-text-static font-semibold">50+ enterprise clients</span>
              <span className="hidden xs:block h-3 w-px bg-border" />
              <span className="hidden sm:block text-subtle">AI-First · Pune</span>
            </span>
          </div>

          {/* Giant headline */}
          <h1 className="mt-6 sm:mt-10 w-full">
            <span
              data-h-line
              style={{ opacity: 0 }}
              className="block font-mono text-[10px] sm:text-sm font-medium uppercase tracking-[0.15em] sm:tracking-[0.3em] text-subtle md:text-base"
            >
              ERPNext&nbsp;·&nbsp;Agentic AI&nbsp;·&nbsp;Cloud&nbsp;·&nbsp;Web
            </span>
            <span
              data-h-line
              style={{ opacity: 0, fontSize: "clamp(2.2rem, 11vw, 7rem)" }}
              className="mt-3 sm:mt-5 block font-black leading-[0.9] tracking-tight text-text"
            >
              Move fast.
            </span>
            <span
              data-h-line
              style={{ opacity: 0, fontSize: "clamp(2.2rem, 11vw, 7rem)" }}
              className="block font-black leading-[0.9] tracking-tight"
            >
              <span className="gradient-text">Break nothing.</span>
            </span>
          </h1>

          {/* Capability ticker */}
          <div
            data-h-ticker
            style={{ opacity: 0 }}
            className="mt-6 sm:mt-12 w-full overflow-hidden"
          >
            <Marquee speed={24} pauseOnHover={false}>
              {aiTools.map((tool) => (
                <span
                  key={tool.name}
                  className="flex shrink-0 items-center gap-1.5 sm:gap-2 px-3 sm:px-6 font-mono text-[9px] sm:text-[11px] uppercase tracking-wide text-subtle"
                >
                  {tool.logo}
                  <span className="hidden sm:inline">{tool.name}</span>
                </span>
              ))}
            </Marquee>
          </div>

          {/* Subtext */}
          <p
            data-h-sub
            style={{ opacity: 0 }}
            className="mt-5 sm:mt-9 max-w-xs sm:max-w-lg text-sm sm:text-base leading-relaxed text-muted md:text-lg"
          >
            ERPNext. AI agents. RAG pipelines. Cloud infrastructure.
            Built in Pune, shipped across India, UK, US and UAE.
          </p>

          {/* CTAs */}
          <div
            data-h-ctas
            className="mt-6 sm:mt-10 flex flex-col xs:flex-row flex-wrap items-stretch xs:items-center justify-center gap-3 sm:gap-4 w-full max-w-sm xs:max-w-none"
          >
            <Link
              href="/contact"
              className="btn-shimmer glow-border inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-blue via-violet to-cyan px-6 sm:px-8 py-3.5 sm:py-4 text-sm sm:text-base font-semibold text-white shadow-lg transition-all duration-200 hover:scale-[1.03]"
            >
              Start a Conversation
              <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              href="/work"
              className="inline-flex items-center justify-center gap-2 rounded-xl border border-border bg-surface/60 px-6 sm:px-8 py-3.5 sm:py-4 text-sm sm:text-base font-semibold text-text backdrop-blur-sm transition-all duration-200 hover:border-border-interactive hover:bg-surface"
            >
              See Our Work
            </Link>
          </div>
        </div>

        {/* Bottom HUD bar — stats strip */}
        <div
          data-h-bar
          style={{ opacity: 0 }}
          className="absolute bottom-0 left-0 right-0 z-10 border-t border-border/50 bg-surface/60 backdrop-blur-xl"
        >
          <div className="grid grid-cols-2 sm:grid-cols-4 w-full">
            {stats.map((stat, i) => (
              <div
                key={stat.label}
                className={[
                  "flex flex-col items-center justify-center gap-0.5 px-3 py-3 sm:py-4 md:py-5 border-border/20",
                  i % 2 === 0 ? "border-r" : "",
                  i < 2 ? "border-b sm:border-b-0" : "",
                  i === 1 ? "sm:border-r" : "",
                ].join(" ")}
              >
                <span className="font-mono text-lg sm:text-xl font-black leading-none gradient-text-static md:text-2xl">
                  <Counter value={stat.value} duration={2} />
                </span>
                <span className="text-[9px] sm:text-[10px] font-medium uppercase tracking-widest text-subtle text-center leading-tight">
                  {stat.label}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-24 left-1/2 -translate-x-1/2 z-[31] hidden flex-col items-center gap-2 opacity-30 lg:flex">
        <span className="text-[9px] font-medium uppercase tracking-[0.2em] text-subtle">
          Scroll
        </span>
        <div className="h-8 w-px overflow-hidden bg-border">
          <div
            className="h-full w-full"
            style={{
              background:
                "linear-gradient(to bottom, transparent, var(--color-cyan), transparent)",
              animation: "scan-sweep 2s ease-in-out infinite",
            }}
          />
        </div>
      </div>
    </section>
  );
}
