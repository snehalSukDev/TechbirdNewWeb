"use client";

import { Counter } from "@/components/ui/Counter";
import { TextReveal } from "@/components/ui/TextReveal";
import { ScrollReveal } from "@/components/ui/ScrollReveal";

const stats = [
  {
    value: "150+",
    label: "Projects Delivered",
    detail:
      "ERPNext rollouts, RAG-powered AI systems, cloud migrations, and React/Next.js platforms — shipped across manufacturing, legal, finance, and retail sectors.",
    accent: "#2563EB",
    accentEnd: "#06B6D4",
  },
  {
    value: "10+",
    label: "Countries Served",
    detail:
      "Enterprise clients across India, the United Kingdom, the United States, and the UAE — from Pune and Mumbai to London and Dubai.",
    accent: "#7C3AED",
    accentEnd: "#06B6D4",
  },
  {
    value: "50+",
    label: "Referral Partners",
    detail:
      "A network of Frappe-certified consultants, cloud specialists, and technology firms that refer us their most complex work — because we deliver.",
    accent: "#F59E0B",
    accentEnd: "#2563EB",
  },
];

export function OutcomeEvidence() {
  return (
    <section className="relative py-24 overflow-hidden">
      <div className="container-wide">
        {/* Header — split layout */}
        <div className="flex flex-col gap-6 border-b border-border pb-12 md:flex-row md:items-end md:justify-between">
          <div>
            <ScrollReveal>
              <p className="text-sm font-medium uppercase tracking-widest text-subtle">
                Proof of work
              </p>
            </ScrollReveal>
            <TextReveal
              as="h2"
              className="mt-3 text-3xl font-bold tracking-tight text-text md:text-4xl lg:text-5xl"
              splitBy="words"
              stagger={0.06}
            >
              What we&apos;ve actually delivered
            </TextReveal>
          </div>
          <ScrollReveal delay={0.2} direction="right">
            <p className="max-w-xs text-base leading-relaxed text-muted md:text-right">
              Real outcomes from shipped projects.
              <br />
              Not proposals. Not projections.
            </p>
          </ScrollReveal>
        </div>

        {/* Stats grid */}
        <div className="grid grid-cols-1 divide-y divide-border md:grid-cols-3 md:divide-x md:divide-y-0">
          {stats.map((stat, i) => (
            <ScrollReveal key={stat.label} delay={i * 0.12}>
              <div className="relative overflow-hidden px-8 py-14">
                {/* Accent glow */}
                <div
                  className="pointer-events-none absolute -top-8 -left-8 h-40 w-40 rounded-full opacity-10 blur-3xl"
                  style={{ background: stat.accent }}
                />
                <p
                  className="font-mono text-6xl font-black leading-none tracking-tight lg:text-7xl"
                  style={{
                    background: `linear-gradient(135deg, ${stat.accent}, ${stat.accentEnd})`,
                    WebkitBackgroundClip: "text",
                    WebkitTextFillColor: "transparent",
                    backgroundClip: "text",
                  }}
                >
                  <Counter value={stat.value} duration={1.8} />
                </p>
                <p className="mt-4 text-lg font-semibold text-text">{stat.label}</p>
                <p className="mt-2 text-sm leading-relaxed text-muted">{stat.detail}</p>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
