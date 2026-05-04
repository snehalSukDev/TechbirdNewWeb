"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { ScrollReveal } from "@/components/ui/ScrollReveal";
import { TextReveal } from "@/components/ui/TextReveal";
import { KulkeeTerminal } from "@/components/ui/KulkeeTerminal";
import { MagneticWrap } from "@/components/ui/MagneticWrap";

const proofStats = [
  {
    value: "70%",
    label: "GST research time eliminated",
    detail:
      "CA firms spend hours less per week on compliance research after Kulkee deployment.",
  },
  {
    value: "Zero",
    label: "Missed compliance deadlines",
    detail:
      "Q1 2026 across all active Kulkee deployments. CBIC notification tracking built in.",
  },
  {
    value: "100%",
    label: "Answers cite the exact section",
    detail:
      "Every response references the specific circular, notification or act section.",
  },
];

export function KulkeeSpotlight() {
  return (
    <section className="relative overflow-hidden bg-[#050B18] py-28 text-white">
      {/* Subtle violet dot grid */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          backgroundImage:
            "radial-gradient(rgba(167,139,250,0.35) 0.5px, transparent 0.5px)",
          backgroundSize: "32px 32px",
          opacity: 0.18,
        }}
      />

      {/* Top aurora glow — radiates DOWN from the top edge, no rounding/clipping */}
      <div
        className="absolute left-0 right-0 top-0 h-[480px] pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse 75% 55% at 50% 0%, rgba(124,58,237,0.22) 0%, rgba(37,99,235,0.09) 55%, transparent 80%)",
        }}
      />

      {/* Bottom right cyan accent */}
      <div
        className="absolute bottom-0 right-0 h-[350px] w-[500px] pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse at bottom right, rgba(6,182,212,0.08) 0%, transparent 65%)",
        }}
      />

      {/* Section border lines */}
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-violet-500/25 to-transparent" />
      <div className="absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-violet-500/15 to-transparent" />

      <div className="container-wide relative z-10">

        {/* ── Section header ── */}
        <div className="mb-14">
          <ScrollReveal>
            <div
              className="inline-flex items-center gap-2 rounded-full border border-violet-500/20 px-4 py-1.5 text-xs font-medium uppercase tracking-widest text-violet-300/70"
              style={{ background: "rgba(124,58,237,0.08)" }}
            >
              <span className="relative flex h-1.5 w-1.5">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-violet-400 opacity-75" />
                <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-violet-400" />
              </span>
              Featured product
            </div>
          </ScrollReveal>

          <TextReveal
            as="h2"
            className="mt-4 text-3xl font-bold tracking-tight text-white md:text-4xl lg:text-5xl"
            splitBy="words"
            stagger={0.06}
          >
            Meet Kulkee: Legal AI for Indian Tax Law
          </TextReveal>

          <ScrollReveal delay={0.15} direction="blur">
            <p className="mt-5 max-w-2xl text-base leading-relaxed text-white/45 md:text-lg">
              CAs and tax lawyers spend hours each week researching GST circulars,
              income tax sections and CBIC notifications. Most AI tools give generic
              answers. Kulkee gives cited, specific answers trained on Indian tax law
              and updated with every new CBIC notification.
            </p>
          </ScrollReveal>
        </div>

        {/* ── Full-width terminal ── */}
        <ScrollReveal delay={0.1} direction="scale">
          <div
            className="overflow-hidden rounded-2xl shadow-[0_0_80px_rgba(124,58,237,0.15)]"
            style={{
              border: "1px solid rgba(124,58,237,0.2)",
            }}
          >
            {/* Browser address bar above the terminal chrome */}
            <div
              className="flex items-center gap-3 border-b px-5 py-2.5"
              style={{
                borderColor: "rgba(124,58,237,0.15)",
                background: "rgba(10,6,28,0.98)",
              }}
            >
              {/* Nav arrows */}
              <div className="flex items-center gap-1.5 text-white/15">
                <svg className="h-3.5 w-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}>
                  <path d="M15 18l-6-6 6-6" />
                </svg>
                <svg className="h-3.5 w-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}>
                  <path d="M9 18l6-6-6-6" />
                </svg>
              </div>

              {/* URL bar */}
              <div
                className="flex flex-1 items-center gap-2 rounded-md px-3 py-1.5"
                style={{ background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.07)" }}
              >
                <svg className="h-3 w-3 shrink-0 text-green-400/60" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}>
                  <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
                </svg>
                <span className="font-mono text-[11px] text-white/30">
                  app.kulkee.in
                </span>
                <span className="ml-auto font-mono text-[10px] text-white/15">v2.1.0</span>
              </div>

              {/* Right actions */}
              <div className="flex items-center gap-2 text-white/15">
                <svg className="h-3.5 w-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}>
                  <circle cx="12" cy="12" r="3" />
                  <path d="M19.07 4.93A10 10 0 1 0 4.93 19.07" />
                </svg>
              </div>
            </div>

            {/* The terminal component */}
            <KulkeeTerminal />
          </div>
        </ScrollReveal>

        {/* ── Proof stats ── */}
        <div className="mt-16 grid grid-cols-1 gap-0 border-t sm:grid-cols-3" style={{ borderColor: "rgba(255,255,255,0.06)" }}>
          {proofStats.map((stat, i) => (
            <ScrollReveal key={stat.value} delay={i * 0.08}>
              <div
                className="py-10 sm:px-8"
                style={{
                  borderRight: i < proofStats.length - 1 ? "1px solid rgba(255,255,255,0.06)" : undefined,
                }}
              >
                <p
                  className="font-mono text-5xl font-black leading-none lg:text-6xl"
                  style={{
                    background: "linear-gradient(135deg, #A78BFA 0%, #22D3EE 100%)",
                    WebkitBackgroundClip: "text",
                    WebkitTextFillColor: "transparent",
                    backgroundClip: "text",
                  }}
                >
                  {stat.value}
                </p>
                <p className="mt-3 text-base font-semibold text-white/80 lg:text-lg">
                  {stat.label}
                </p>
                <p className="mt-1.5 text-sm leading-relaxed text-white/35">
                  {stat.detail}
                </p>
              </div>
            </ScrollReveal>
          ))}
        </div>

        {/* ── Description + CTAs ── */}
        <div className="mt-16 flex flex-col gap-10 lg:flex-row lg:items-end lg:justify-between">
          <ScrollReveal delay={0.1}>
            <p className="max-w-xl text-base leading-relaxed text-white/40 lg:text-lg">
              It answers legal queries in plain English, cites the exact act section, and
              flags updates relevant to your client portfolio. Not a chatbot. A specialist.
            </p>
          </ScrollReveal>

          <ScrollReveal delay={0.2}>
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
              <MagneticWrap strength={0.15}>
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2 rounded-xl px-8 py-4 text-base font-semibold text-white transition-all duration-200 hover:scale-[1.03]"
                  style={{
                    background: "linear-gradient(135deg, #7C3AED, #2563EB)",
                    boxShadow: "0 0 40px rgba(124,58,237,0.22), 0 0 0 1px rgba(124,58,237,0.2)",
                  }}
                >
                  Request a Kulkee Demo
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </MagneticWrap>
              <MagneticWrap strength={0.15}>
                <Link
                  href="/products/kulkee"
                  className="inline-flex items-center gap-2 rounded-xl px-8 py-4 text-base font-semibold text-white/50 transition-all duration-200 hover:text-white"
                  style={{
                    border: "1px solid rgba(255,255,255,0.08)",
                    background: "rgba(255,255,255,0.03)",
                  }}
                >
                  Learn More
                </Link>
              </MagneticWrap>
            </div>
          </ScrollReveal>
        </div>

        {/* Social proof footnote */}
        <ScrollReveal delay={0.3}>
          <p className="mt-6 text-sm text-white/20">
            Trusted by{" "}
            <span className="text-white/40 font-medium">12+ CA firms</span> across
            India &nbsp;·&nbsp; Updated with every new CBIC notification
          </p>
        </ScrollReveal>
      </div>
    </section>
  );
}
