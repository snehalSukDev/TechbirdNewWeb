"use client";

import { useEffect, useState } from "react";
import { TextReveal } from "@/components/ui/TextReveal";
import { ScrollReveal } from "@/components/ui/ScrollReveal";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

const bigStats = [
  { value: "100%", label: "Named project lead on every engagement" },
  { value: "0",    label: "Intermediaries between you and the engineer" },
  { value: "3",    label: "Timezones covered without an extra office" },
];

const trustLines = [
  "Direct Slack or Teams access from day one.",
  "No account managers. No ticket queues.",
  "UK overlap: 9 am–1 pm IST. UAE overlap: 12 pm–5 pm IST.",
  "We work in sprints with fortnightly demos, so you always know what's built.",
];

export function TeamTrust() {
  return (
    <section
      className="relative overflow-hidden py-28"
      style={{ background: "var(--feature-bg)", color: "var(--feature-text)" }}
    >
      {/* Dot grid */}
      <div
        className="absolute inset-0 opacity-[0.18] pointer-events-none"
        style={{
          backgroundImage: "radial-gradient(var(--feature-dot-color) 0.5px, transparent 0.5px)",
          backgroundSize: "28px 28px",
        }}
      />
      {/* Top / bottom edge lines */}
      <div
        className="absolute top-0 left-0 right-0 h-px"
        style={{ background: "linear-gradient(to right, transparent, var(--feature-border), transparent)" }}
      />
      <div
        className="absolute bottom-0 left-0 right-0 h-px"
        style={{ background: "linear-gradient(to right, transparent, var(--feature-border), transparent)" }}
      />

      <div className="container-wide relative z-10">

        {/* Heading */}
        <div className="max-w-3xl">
          <ScrollReveal>
            <p
              className="text-sm font-medium uppercase tracking-widest"
              style={{ color: "var(--feature-text-dim)" }}
            >
              The team
            </p>
          </ScrollReveal>
          <div style={{ color: "var(--feature-text)" }}>
            <TextReveal
              as="h2"
              className="mt-4 text-3xl font-bold tracking-tight md:text-4xl lg:text-5xl"
              splitBy="words"
              stagger={0.05}
            >
              Built in Pune. No black box.
            </TextReveal>
          </div>
          <ScrollReveal delay={0.2} direction="blur">
            <p
              className="mt-6 max-w-xl text-base leading-relaxed md:text-lg"
              style={{ color: "var(--feature-text-muted)" }}
            >
              Every project has a named lead who writes the code, attends the calls, and answers your messages, not a coordinator who relays them.
            </p>
          </ScrollReveal>
        </div>

        {/* 2-col: stats + trust lines */}
        <div className="mt-20 grid gap-16 lg:grid-cols-2">

          {/* Stats */}
          <div className="space-y-10">
            {bigStats.map((stat, i) => (
              <ScrollReveal key={stat.value} delay={i * 0.1}>
                <div
                  className="flex items-baseline gap-6 pb-8"
                  style={{ borderBottom: `1px solid var(--feature-border)` }}
                >
                  <span
                    className="font-mono text-6xl font-black leading-none lg:text-7xl"
                    style={{
                      background: "linear-gradient(135deg, var(--feature-text) 40%, var(--feature-text-dim))",
                      WebkitBackgroundClip: "text",
                      WebkitTextFillColor: "transparent",
                      backgroundClip: "text",
                    }}
                  >
                    {stat.value}
                  </span>
                  <p
                    className="text-sm leading-snug md:text-base"
                    style={{ color: "var(--feature-text-muted)" }}
                  >
                    {stat.label}
                  </p>
                </div>
              </ScrollReveal>
            ))}
          </div>

          {/* Trust lines + CTA */}
          <div className="flex flex-col justify-between gap-12">
            <div className="space-y-4">
              {trustLines.map((line, i) => (
                <ScrollReveal key={i} delay={0.15 + i * 0.07}>
                  <div className="flex items-start gap-3">
                    <span
                      className="mt-2 h-1 w-4 shrink-0 rounded-full"
                      style={{ background: "var(--feature-border)" }}
                    />
                    <p
                      className="text-sm leading-relaxed"
                      style={{ color: "var(--feature-text-muted)" }}
                    >
                      {line}
                    </p>
                  </div>
                </ScrollReveal>
              ))}
            </div>

            <ScrollReveal delay={0.4}>
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 text-sm font-semibold transition-all duration-300 hover:gap-3"
                style={{ color: "var(--feature-text-muted)" }}
                onMouseEnter={e => (e.currentTarget.style.color = "var(--feature-text)")}
                onMouseLeave={e => (e.currentTarget.style.color = "var(--feature-text-muted)")}
              >
                Meet the team on a 30-min call
                <ArrowRight className="h-4 w-4" />
              </Link>
            </ScrollReveal>
          </div>
        </div>
      </div>
    </section>
  );
}
