"use client";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { ArrowUpRight, Cpu, Globe2, Cloud, Film, Megaphone } from "lucide-react";
import { ScrollReveal } from "@/components/ui/ScrollReveal";
import { TextReveal } from "@/components/ui/TextReveal";
import {
  AIVisual,
  WebDevVisual,
  CloudVisual,
  AnimationVisual,
  MarketingVisual,
} from "@/components/ui/ServiceVisuals";

const services = [
  {
    number: "01",
    name: "AI Solutions",
    tags: ["Custom Models", "Consulting", "Integration"],
    techStack: ["Python", "LangChain", "OpenAI", "FastAPI", "Pinecone"],
    href: "/services/ai-solutions",
    headline: "Manual workflows that don't scale",
    description:
      "Designing and deploying bespoke AI models to solve your most complex challenges and unlock data-driven insights.",
    icon: Cpu,
    accent: "#7c3aed",
    accentEnd: "#2563eb",
    Visual: AIVisual,
  },
  {
    number: "02",
    name: "Martech",
    tags: ["CRM", "ERP", "ADTech", "Dashboards"],
    techStack: ["HubSpot", "Salesforce", "Segment", "Mixpanel", "Looker"],
    href: "/services/martech",
    headline: "Disconnected marketing and sales data",
    description:
      "Optimizing MarTech stacks, spanning CRM, analytics, automation and customer data platforms.",
    icon: Megaphone,
    accent: "#16a34a",
    accentEnd: "#2563eb",
    Visual: MarketingVisual,
  },
  {
    number: "03",
    name: "Software Development",
    tags: ["ERP", "WebApp", "APIs", "SaaS", "PaaS"],
    techStack: ["Next.js", "Node.js", "PostgreSQL", "Docker", "GraphQL"],
    href: "/services/software-development",
    headline: "Slow, heavy web systems",
    description:
      "Building software solutions for your unique business needs, from web apps to enterprise systems.",
    icon: Globe2,
    accent: "#0891b2",
    accentEnd: "#7c3aed",
    Visual: WebDevVisual,
  },
  {
    number: "04",
    name: "Cloud & DevOps",
    tags: ["Infrastructure", "Automation", "Scalability"],
    techStack: ["AWS", "Terraform", "Kubernetes", "GitHub Actions", "Prometheus"],
    href: "/services/cloud-devops",
    headline: "Infrastructure that breaks under load",
    description:
      "Designing and managing robust cloud environments to ensure seamless operations, and secure digital growth.",
    icon: Cloud,
    accent: "#2563eb",
    accentEnd: "#d97706",
    Visual: CloudVisual,
  },
  {
    number: "05",
    name: "Marketing Strategy",
    tags: ["GTM", "DMM", "SMM", "SEO", "SEM"],
    techStack: ["Google Ads", "Meta Ads", "SEMrush", "Hotjar", "Klaviyo"],
    href: "/services/marketing-strategy",
    headline: "Marketing that generates traffic, not leads",
    description:
      "Crafting marketing strategies that align with business goals and drive sustainable growth.",
    icon: Megaphone,
    accent: "#16a34a",
    accentEnd: "#0891b2",
    Visual: MarketingVisual,
  },
  {
    number: "06",
    name: "2D & 3D Animation",
    tags: ["CGI", "VFX", "SFX", "AR", "VR"],
    techStack: ["Blender", "After Effects", "Cinema 4D", "Unity", "Unreal"],
    href: "/services/animation",
    headline: "Brand stories without the visuals",
    description:
      "Immersive visual storytelling through 2D/3D animation, modelling, CGI, VFX, SFX, AR, & VR experiences for global brands.",
    icon: Film,
    accent: "#d97706",
    accentEnd: "#7c3aed",
    Visual: AnimationVisual,
  },
];

/* ─── Left nav row ─── */
function ServiceRow({
  service,
  isActive,
  onActivate,
  index,
}: {
  service: (typeof services)[0];
  isActive: boolean;
  onActivate: () => void;
  index: number;
}) {
  const Icon = service.icon;
  return (
    <div
      onMouseEnter={onActivate}
      onClick={onActivate}
      className="group relative cursor-pointer"
      style={{ animationDelay: `${index * 60}ms` }}
    >
      {/* Active left bar */}
      <div
        className="absolute left-0 top-0 bottom-0 w-[3px] rounded-full transition-all duration-300"
        style={{
          background: isActive ? `linear-gradient(180deg, ${service.accent}, ${service.accentEnd})` : "transparent",
          opacity: isActive ? 1 : 0,
        }}
      />

      <div
        className="flex items-center gap-4 px-5 py-4 rounded-xl transition-all duration-300"
        style={{
          background: isActive ? `${service.accent}10` : "transparent",
        }}
      >
        {/* Icon */}
        <div
          className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl transition-all duration-300"
          style={{
            background: isActive
              ? `linear-gradient(135deg, ${service.accent}30, ${service.accentEnd}20)`
              : "var(--color-surface-2)",
            border: `1px solid ${isActive ? service.accent + "40" : "var(--color-border)"}`,
          }}
        >
          <Icon
            className="h-4 w-4 transition-colors duration-300"
            style={{ color: isActive ? service.accent : "var(--color-subtle)" }}
          />
        </div>

        {/* Text */}
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2">
            <span
              className="font-mono text-[10px] font-medium transition-colors duration-300"
              style={{ color: isActive ? service.accent : "var(--color-subtle)" }}
            >
              {service.number}
            </span>
          </div>
          <p
            className="text-sm font-semibold leading-snug transition-colors duration-300 md:text-base"
            style={{ color: isActive ? "var(--color-text)" : "var(--color-muted)" }}
          >
            {service.name}
          </p>
        </div>

        {/* Arrow */}
        <ArrowUpRight
          className="h-4 w-4 shrink-0 transition-all duration-300"
          style={{
            color: isActive ? service.accent : "transparent",
            transform: isActive ? "translate(0,0)" : "translate(-4px, 4px)",
          }}
        />
      </div>

      {/* Divider */}
      {/* Only show between items, not after last */}
      <div className="mx-5 h-px bg-border opacity-50" />
    </div>
  );
}

/* ─── Right preview panel ─── */
function PreviewPanel({ service, animKey }: { service: (typeof services)[0]; animKey: number }) {
  const [visible, setVisible] = useState(false);
  const Visual = service.Visual;

  useEffect(() => {
    setVisible(false);
    const raf = requestAnimationFrame(() => requestAnimationFrame(() => setVisible(true)));
    return () => cancelAnimationFrame(raf);
  }, [animKey]);

  return (
    <div
      className="relative flex h-full flex-col overflow-hidden rounded-2xl"
      style={{
        background: "var(--color-surface)",
        border: `1px solid ${service.accent}25`,
        boxShadow: `0 0 60px ${service.accent}10, inset 0 1px 0 ${service.accent}15`,
        transition: "border-color 400ms, box-shadow 400ms",
      }}
    >
      {/* Top glow */}
      <div
        className="absolute inset-x-0 top-0 h-[2px] rounded-t-2xl transition-all duration-500"
        style={{ background: `linear-gradient(90deg, transparent, ${service.accent}, ${service.accentEnd}, transparent)` }}
      />

      {/* Visual area */}
      <div className="relative flex-1 min-h-0 overflow-hidden">
        <Visual animKey={animKey} />

        {/* Floating tech stack chips */}
        <div
          className="absolute bottom-4 left-4 right-4 flex flex-wrap gap-2"
          style={{
            opacity: visible ? 1 : 0,
            transform: visible ? "translateY(0)" : "translateY(8px)",
            transition: "opacity 400ms 300ms, transform 400ms 300ms",
          }}
        >
          {service.techStack.map((tech, i) => (
            <span
              key={tech}
              className="rounded-full px-3 py-1 text-[11px] font-semibold backdrop-blur-md"
              style={{
                background: `${service.accent}20`,
                border: `1px solid ${service.accent}40`,
                color: service.accent,
                animationDelay: `${i * 50}ms`,
                opacity: visible ? 1 : 0,
                transform: visible ? "translateY(0) scale(1)" : "translateY(6px) scale(0.95)",
                transition: `opacity 300ms ${300 + i * 60}ms, transform 300ms ${300 + i * 60}ms`,
              }}
            >
              {tech}
            </span>
          ))}
        </div>
      </div>

      {/* Bottom info strip */}
      <div
        className="border-t p-5"
        style={{
          borderColor: `${service.accent}20`,
          background: `linear-gradient(180deg, transparent, ${service.accent}08)`,
          opacity: visible ? 1 : 0,
          transform: visible ? "translateY(0)" : "translateY(10px)",
          transition: "opacity 450ms 150ms, transform 450ms cubic-bezier(0.16,1,0.3,1) 150ms",
        }}
      >
        <p
          className="text-lg font-bold tracking-tight text-text leading-snug lg:text-xl"
        >
          {service.headline}
        </p>
        <p className="mt-1.5 text-sm leading-relaxed text-muted">
          {service.description}
        </p>

        <div className="mt-4 flex flex-wrap items-center gap-2">
          {service.tags.map((tag) => (
            <span
              key={tag}
              className="rounded-full border border-border px-3 py-1 text-[11px] font-medium text-subtle"
            >
              {tag}
            </span>
          ))}
          <Link
            href={service.href}
            className="ml-auto inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-xs font-semibold text-white transition-all duration-200 hover:scale-105 hover:shadow-lg"
            style={{
              background: `linear-gradient(135deg, ${service.accent}, ${service.accentEnd})`,
              boxShadow: `0 4px 14px ${service.accent}40`,
            }}
          >
            Explore
            <ArrowUpRight className="h-3.5 w-3.5" />
          </Link>
        </div>
      </div>
    </div>
  );
}

/* ─── Main Section ─── */
export function ServicesList() {
  const [activeIndex, setActiveIndex] = useState(0);
  const activeService = services[activeIndex];
  const hoverTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const handleHover = (i: number) => {
    if (hoverTimerRef.current) clearTimeout(hoverTimerRef.current);
    hoverTimerRef.current = setTimeout(() => setActiveIndex(i), 60);
  };

  return (
    <section className="relative py-24 overflow-hidden">
      <div className="container-wide">
        {/* Header */}
        <ScrollReveal>
          <p className="text-sm font-medium uppercase tracking-widest text-subtle">
            What we build
          </p>
        </ScrollReveal>
        <TextReveal
          as="h2"
          className="mt-3 text-4xl font-bold tracking-tight text-text md:text-5xl lg:text-6xl"
          splitBy="words"
          stagger={0.06}
        >
          Six problems. Six teams. One partner.
        </TextReveal>
        <ScrollReveal delay={0.15} direction="blur">
          <p className="mt-4 max-w-2xl text-base text-muted md:text-lg">
            Every service below solves a specific operational failure. Pick the one that&apos;s costing you the most right now.
          </p>
        </ScrollReveal>

        {/* Split layout */}
        <div className="mt-14 grid grid-cols-1 lg:grid-cols-[340px_1fr] lg:gap-6 gap-8 items-stretch">
          {/* Left: Service list */}
          <ScrollReveal direction="left" delay={0.1}>
            <div
              className="rounded-2xl overflow-hidden py-2"
              style={{
                background: "var(--color-surface)",
                border: "1px solid var(--color-border)",
              }}
            >
              {services.map((service, i) => (
                <ServiceRow
                  key={service.number}
                  service={service}
                  isActive={activeIndex === i}
                  onActivate={() => handleHover(i)}
                  index={i}
                />
              ))}
            </div>
          </ScrollReveal>

          {/* Right: Dynamic preview */}
          <ScrollReveal direction="right" delay={0.15}>
            <div className="min-h-[540px] h-full">
              <PreviewPanel service={activeService} animKey={activeIndex} />
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
