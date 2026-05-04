"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { TextReveal } from "@/components/ui/TextReveal";
import { ScrollReveal } from "@/components/ui/ScrollReveal";

const industries = [
  {
    num: "01",
    name: "Manufacturing",
    href: "/industries/manufacturing",
    stack: ["ERPNext", "MRP", "Inventory", "Quality Control"],
    accent: "#2563EB",
  },
  {
    num: "02",
    name: "Retail & E-commerce",
    href: "/industries/retail-ecommerce",
    stack: ["Storefronts", "Omnichannel", "Logistics", "POS"],
    accent: "#06B6D4",
  },
  {
    num: "03",
    name: "Legal & Finance",
    href: "/industries/legal-finance",
    stack: ["HRMS", "Practice Mgmt", "Compliance", "DMS"],
    accent: "#7C3AED",
  },
  {
    num: "04",
    name: "BPO & Call Centres",
    href: "/industries/bpo",
    stack: ["CRM", "Workforce Mgmt", "Automation", "Dashboards"],
    accent: "#F59E0B",
  },
  {
    num: "05",
    name: "IT & Technology",
    href: "/industries/it-technology",
    stack: ["SaaS Dev", "Cloud Infra", "AI Integration", "DevOps"],
    accent: "#10B981",
  },
];

function IndustryRow({
  industry,
  index,
}: {
  industry: (typeof industries)[0];
  index: number;
}) {
  const [hovered, setHovered] = useState(false);

  return (
    <ScrollReveal delay={index * 0.07}>
      <Link
        href={industry.href}
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
        className="group relative flex items-center border-b border-border py-6 md:py-8 overflow-hidden"
      >
        {/* Background sweep */}
        <div
          className="absolute inset-0 transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] origin-left"
          style={{
            background: `linear-gradient(90deg, color-mix(in srgb, ${industry.accent} 10%, transparent), transparent)`,
            transform: hovered ? "scaleX(1)" : "scaleX(0)",
          }}
        />

        {/* Left accent line */}
        <div
          className="absolute left-0 top-0 h-full w-[3px] transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] origin-top"
          style={{
            background: `linear-gradient(to bottom, transparent, ${industry.accent}, transparent)`,
            transform: hovered ? "scaleY(1)" : "scaleY(0)",
          }}
        />

        <div className="relative z-10 flex w-full items-center gap-6 md:gap-10">
          {/* Number */}
          <span
            className="w-8 shrink-0 font-mono text-xs font-medium transition-colors duration-300"
            style={{ color: hovered ? industry.accent : "var(--color-subtle)" }}
          >
            {industry.num}
          </span>

          {/* Industry name — big */}
          <h3
            className="flex-1 text-2xl font-bold tracking-tight text-text transition-all duration-300 md:text-3xl lg:text-4xl xl:text-5xl"
            style={{
              color: hovered ? industry.accent : "var(--color-text)",
              transform: hovered ? "translateX(8px)" : "translateX(0)",
            }}
          >
            {industry.name}
          </h3>

          {/* Tech stack — slides in on hover */}
          <div
            className="hidden items-center gap-2 md:flex"
            style={{
              opacity: hovered ? 1 : 0,
              transform: hovered ? "translateX(0)" : "translateX(16px)",
              transition: "opacity 0.35s, transform 0.35s cubic-bezier(0.16,1,0.3,1)",
            }}
          >
            {industry.stack.map((t) => (
              <span
                key={t}
                className="rounded-full border px-3 py-1 text-[11px] font-medium"
                style={{ borderColor: industry.accent, color: industry.accent }}
              >
                {t}
              </span>
            ))}
          </div>

          {/* Arrow */}
          <div
            className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-border transition-all duration-300"
            style={{
              borderColor: hovered ? industry.accent : undefined,
              background: hovered ? industry.accent : undefined,
            }}
          >
            <ArrowUpRight
              className="h-4 w-4 transition-all duration-300"
              style={{
                color: hovered ? "#fff" : "var(--color-subtle)",
                transform: hovered ? "translate(2px,-2px)" : "none",
              }}
            />
          </div>
        </div>
      </Link>
    </ScrollReveal>
  );
}

export function IndustriesTicker() {
  return (
    <section className="py-24 overflow-hidden bg-surface-2">
      <div className="container-wide">
        {/* Header */}
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between border-b border-border pb-12">
          <div>
            <ScrollReveal>
              <p className="text-sm font-medium uppercase tracking-widest text-subtle">
                Where we work
              </p>
            </ScrollReveal>
            <TextReveal
              as="h2"
              className="mt-3 text-3xl font-bold tracking-tight text-text md:text-4xl lg:text-5xl"
              splitBy="words"
              stagger={0.06}
            >
              Industries we know deeply
            </TextReveal>
          </div>
          <ScrollReveal delay={0.2} direction="right">
            <p className="max-w-xs text-base leading-relaxed text-muted md:text-right">
              Hover to see the tech stack
              <br className="hidden md:block" /> we&apos;ve shipped in each sector.
            </p>
          </ScrollReveal>
        </div>

        {/* Industry rows */}
        <div>
          {industries.map((industry, i) => (
            <IndustryRow key={industry.num} industry={industry} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
