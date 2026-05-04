"use client";

import { useRef, useState } from "react";
import { ScrollReveal } from "@/components/ui/ScrollReveal";
import { TextReveal } from "@/components/ui/TextReveal";
import { Cpu, Globe, ArrowRightLeft, Zap } from "lucide-react";
import type { LucideIcon } from "lucide-react";

const differentiators = [
  {
    icon: Cpu,
    number: "01",
    title: "AI-Native Engineering",
    description:
      "We don\u2019t bolt AI onto existing systems. We architect solutions where AI is a first-class citizen  - RAG pipelines, agentic workflows, and LLM integrations built from the ground up.",
    metric: "RAG + Agents",
    metricLabel: "Core Stack",
    accent: "var(--color-blue)",
    accentEnd: "var(--color-violet)",
  },
  {
    icon: Globe,
    number: "02",
    title: "Global Delivery, Local Depth",
    description:
      "Headquartered in Pune, delivering to enterprises in the UK, US, UAE and India. We understand regulatory nuances across markets  - GDPR, VAT, GST, SOC 2.",
    metric: "4",
    metricLabel: "Countries",
    accent: "var(--color-cyan)",
    accentEnd: "var(--color-blue)",
  },
  {
    icon: ArrowRightLeft,
    number: "03",
    title: "End-to-End Ownership",
    description:
      "From discovery through deployment to long-term support. No handoff gaps. One team owns the outcome  - strategy, code, infrastructure and growth.",
    metric: "1 Team",
    metricLabel: "Full Stack",
    accent: "var(--color-violet)",
    accentEnd: "var(--color-cyan)",
  },
  {
    icon: Zap,
    number: "04",
    title: "Enterprise-Grade, Startup Speed",
    description:
      "CI/CD, automated testing, 99.9% uptime SLAs, security audits  - but we ship with the velocity of a startup. No committee-driven delays.",
    metric: "99.9%",
    metricLabel: "Uptime SLA",
    accent: "var(--color-amber)",
    accentEnd: "var(--color-blue)",
  },
];

function AccordionItem({
  item,
  index,
  isActive,
  onActivate,
}: {
  item: (typeof differentiators)[0];
  index: number;
  isActive: boolean;
  onActivate: () => void;
}) {
  const Icon: LucideIcon = item.icon;
  const contentRef = useRef<HTMLDivElement>(null);

  return (
    <ScrollReveal delay={index * 0.1}>
      <div
        onClick={onActivate}
        className="group relative cursor-pointer"
      >
        {/* Animated left accent bar */}
        <div
          className="absolute left-0 top-0 bottom-0 w-[3px] rounded-full transition-all duration-500"
          style={{
            background: isActive
              ? `linear-gradient(to bottom, ${item.accent}, ${item.accentEnd})`
              : "var(--color-border)",
            opacity: isActive ? 1 : 0.5,
            boxShadow: isActive
              ? `0 0 12px ${item.accent}`
              : "none",
          }}
        />

        <div className="pl-8 py-6">
          {/* Header row */}
          <div className="flex items-center gap-4">
            {/* Number */}
            <span
              className="font-mono text-xs font-semibold tracking-wider transition-colors duration-300"
              style={{ color: isActive ? item.accent : "var(--color-subtle)" }}
            >
              {item.number}
            </span>

            {/* Icon */}
            <div
              className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg transition-all duration-300"
              style={{
                background: isActive
                  ? `linear-gradient(135deg, ${item.accent}, ${item.accentEnd})`
                  : "var(--color-surface-2)",
              }}
            >
              <Icon
                className="h-[18px] w-[18px] transition-colors duration-300"
                style={{ color: isActive ? "#fff" : "var(--color-subtle)" }}
              />
            </div>

            {/* Title */}
            <h3
              className="text-lg font-semibold transition-colors duration-300 md:text-xl"
              style={{ color: isActive ? "var(--color-text)" : "var(--color-muted)" }}
            >
              {item.title}
            </h3>

            {/* Expand indicator */}
            <div className="ml-auto">
              <svg
                className="h-5 w-5 transition-transform duration-300"
                style={{
                  transform: isActive ? "rotate(180deg)" : "rotate(0deg)",
                  color: isActive ? item.accent : "var(--color-subtle)",
                }}
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={2}
              >
                <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
              </svg>
            </div>
          </div>

          {/* Expandable content */}
          <div
            className="accordion-content"
            data-open={isActive}
          >
            <div className="accordion-inner" ref={contentRef}>
              <div className="pt-5 pb-2">
                <div className="flex flex-col gap-5 md:flex-row md:items-start md:gap-10">
                  {/* Description */}
                  <p className="text-sm leading-relaxed text-muted md:max-w-lg md:text-base">
                    {item.description}
                  </p>

                  {/* Metric card */}
                  <div
                    className="relative flex shrink-0 flex-col items-center justify-center rounded-xl border border-border px-8 py-5 md:min-w-[140px]"
                    style={{
                      background: `linear-gradient(135deg, color-mix(in srgb, ${item.accent} 6%, var(--color-surface)), var(--color-surface))`,
                    }}
                  >
                    {/* Subtle glow */}
                    <div
                      className="absolute inset-0 rounded-xl opacity-20 blur-xl"
                      style={{
                        background: `radial-gradient(circle, ${item.accent}, transparent 70%)`,
                      }}
                    />
                    <p
                      className="relative font-mono text-2xl font-bold md:text-3xl"
                      style={{ color: item.accent }}
                    >
                      {item.metric}
                    </p>
                    <p className="relative mt-1 text-[11px] font-medium uppercase tracking-widest text-subtle">
                      {item.metricLabel}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom divider */}
        <div className="ml-8 h-px bg-border" />
      </div>
    </ScrollReveal>
  );
}

export function WhyTechBird() {
  const [activeIndex, setActiveIndex] = useState(0);

  return (
    <section className="relative py-24 overflow-hidden bg-surface-2">
      {/* Background grid */}
      <div className="ai-grid" />

      <div className="container-wide relative z-10">
        {/* Header */}
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div>
            <ScrollReveal>
              <p className="text-sm font-medium uppercase tracking-widest text-subtle">
                Why TechBird
              </p>
            </ScrollReveal>
            <TextReveal
              as="h2"
              className="mt-3 text-3xl font-bold tracking-tight text-text md:text-4xl lg:text-5xl"
              splitBy="words"
              stagger={0.06}
            >
              What Sets Us Apart
            </TextReveal>
          </div>
          <ScrollReveal delay={0.2}>
            <p className="max-w-md text-base text-muted">
              Four principles that shape how we work and what we deliver.
            </p>
          </ScrollReveal>
        </div>

        {/* Accordion layout */}
        <div className="mt-14 rounded-2xl border border-border bg-surface p-2 md:p-4">
          {differentiators.map((item, i) => (
            <AccordionItem
              key={item.number}
              item={item}
              index={i}
              isActive={activeIndex === i}
              onActivate={() => setActiveIndex(activeIndex === i ? -1 : i)}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
