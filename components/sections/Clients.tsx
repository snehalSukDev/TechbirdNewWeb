"use client";

import { useRef, useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { ScrollReveal } from "@/components/ui/ScrollReveal";
import { TextReveal } from "@/components/ui/TextReveal";

/*
  ── Client data ──
  Replace `initials` with an <Image> component when real logos are ready.
  `caseHref` → future case study page (/work/[slug]).
  `href` → client's own website (external link for now).
*/
const clients = [
  {
    name: "Tata Group",
    industry: "Manufacturing",
    href: "https://www.tata.com",
    caseHref: "/work/tata-group",
    initials: "TG",
    accent: "#2563EB",
    accentEnd: "#06B6D4",
    result: "Full ERPNext rollout",
  },
  {
    name: "Reliance Industries",
    industry: "Enterprise",
    href: "https://www.ril.com",
    caseHref: "/work/reliance",
    initials: "RI",
    accent: "#7C3AED",
    accentEnd: "#2563EB",
    result: "AI-powered automation",
  },
  {
    name: "Mahindra & Mahindra",
    industry: "Manufacturing",
    href: "https://www.mahindra.com",
    caseHref: "/work/mahindra",
    initials: "MM",
    accent: "#06B6D4",
    accentEnd: "#7C3AED",
    result: "Cloud infrastructure rebuilt",
  },
  {
    name: "Bajaj Finserv",
    industry: "Legal & Finance",
    href: "https://www.bajajfinserv.in",
    caseHref: "/work/bajaj-finserv",
    initials: "BF",
    accent: "#2563EB",
    accentEnd: "#F59E0B",
    result: "Compliance automation",
  },
  {
    name: "Wipro",
    industry: "IT & Technology",
    href: "https://www.wipro.com",
    caseHref: "/work/wipro",
    initials: "WP",
    accent: "#10B981",
    accentEnd: "#06B6D4",
    result: "DevOps pipeline overhaul",
  },
  {
    name: "Godrej Group",
    industry: "Manufacturing",
    href: "https://www.godrej.com",
    caseHref: "/work/godrej",
    initials: "GG",
    accent: "#7C3AED",
    accentEnd: "#10B981",
    result: "Inventory costs cut 23%",
  },
  {
    name: "Larsen & Toubro",
    industry: "Engineering",
    href: "https://www.larsentoubro.com",
    caseHref: "/work/larsen-toubro",
    initials: "LT",
    accent: "#06B6D4",
    accentEnd: "#2563EB",
    result: "Real-time project dashboards",
  },
  {
    name: "Adani Enterprises",
    industry: "Enterprise",
    href: "https://www.adani.com",
    caseHref: "/work/adani",
    initials: "AE",
    accent: "#F59E0B",
    accentEnd: "#7C3AED",
    result: "Multi-site ERP deployment",
  },
  {
    name: "HCL Technologies",
    industry: "IT & Technology",
    href: "https://www.hcltech.com",
    caseHref: "/work/hcl",
    initials: "HC",
    accent: "#2563EB",
    accentEnd: "#10B981",
    result: "AI agent integration",
  },
  {
    name: "JSW Group",
    industry: "Manufacturing",
    href: "https://www.jsw.in",
    caseHref: "/work/jsw",
    initials: "JS",
    accent: "#10B981",
    accentEnd: "#F59E0B",
    result: "99.97% uptime achieved",
  },
];

function ClientCard({
  client,
  index,
}: {
  client: (typeof clients)[0];
  index: number;
}) {
  const ref = useRef<HTMLAnchorElement>(null);
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const [hovered, setHovered] = useState(false);

  function handleMouseMove(e: React.MouseEvent) {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    setMousePos({ x: e.clientX - rect.left, y: e.clientY - rect.top });
  }

  // Cycle through direction variants for visual variety
  const directions = ["scale", "up", "blur", "up", "scale"] as const;
  const direction = directions[index % directions.length];

  return (
    <ScrollReveal delay={index * 0.055} direction={direction}>
      <a
        ref={ref}
        href={client.href}
        target="_blank"
        rel="noopener noreferrer"
        onMouseMove={handleMouseMove}
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
        className="group relative flex flex-col items-center gap-4 rounded-2xl border border-border bg-surface/60 px-5 py-8 backdrop-blur-sm transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] overflow-hidden"
        style={{
          transform: hovered ? "translateY(-6px)" : "translateY(0)",
          boxShadow: hovered
            ? `0 24px 48px -12px color-mix(in srgb, ${client.accent} 18%, transparent), 0 0 0 1px color-mix(in srgb, ${client.accent} 20%, transparent)`
            : "0 1px 3px rgba(0,0,0,0.03)",
        }}
      >
        {/* Spotlight follow — tracks cursor */}
        <div
          className="absolute inset-0 pointer-events-none transition-opacity duration-300"
          style={{
            background: `radial-gradient(280px circle at ${mousePos.x}px ${mousePos.y}px, color-mix(in srgb, ${client.accent} 8%, transparent), transparent 60%)`,
            opacity: hovered ? 1 : 0,
          }}
        />

        {/* Bottom gradient glow */}
        <div
          className="absolute inset-0 pointer-events-none transition-opacity duration-500"
          style={{
            background: `radial-gradient(ellipse 80% 50% at 50% 110%, color-mix(in srgb, ${client.accent} 8%, transparent), transparent 65%)`,
            opacity: hovered ? 1 : 0,
          }}
        />

        {/* Top accent line */}
        <div
          className="absolute top-0 left-[12%] right-[12%] h-[2px] transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)]"
          style={{
            background: `linear-gradient(90deg, transparent, ${client.accent}, ${client.accentEnd}, transparent)`,
            opacity: hovered ? 1 : 0,
            transform: hovered ? "scaleX(1)" : "scaleX(0)",
          }}
        />

        {/* Logo initials */}
        <div className="relative z-10">
          <div
            className="flex h-14 w-14 items-center justify-center rounded-xl font-mono text-base font-bold text-white transition-all duration-500"
            style={{
              background: `linear-gradient(135deg, ${client.accent}, ${client.accentEnd})`,
              transform: hovered ? "scale(1.1) rotate(-3deg)" : "scale(1) rotate(0deg)",
              boxShadow: hovered
                ? `0 8px 28px color-mix(in srgb, ${client.accent} 40%, transparent)`
                : "none",
            }}
          >
            {client.initials}
          </div>
        </div>

        {/* Name + industry */}
        <div className="relative z-10 text-center min-h-[40px] flex flex-col justify-center">
          <p
            className="text-sm font-semibold transition-colors duration-300"
            style={{ color: hovered ? client.accent : "var(--color-text)" }}
          >
            {client.name}
          </p>
          <p className="mt-0.5 text-[11px] text-subtle">{client.industry}</p>
        </div>

        {/* Result tag — slides up on hover */}
        <div
          className="relative z-10 min-h-[24px] transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)]"
          style={{
            opacity: hovered ? 1 : 0,
            transform: hovered ? "translateY(0)" : "translateY(10px)",
          }}
        >
          <span
            className="inline-block rounded-full px-3 py-1 text-[10px] font-semibold uppercase tracking-wider text-white whitespace-nowrap"
            style={{
              background: `linear-gradient(135deg, ${client.accent}, ${client.accentEnd})`,
            }}
          >
            {client.result}
          </span>
        </div>

        {/* Default state: "Visit" label — fades out on hover */}
        <div
          className="absolute bottom-3 right-3 z-10 flex items-center gap-1 rounded-full bg-surface-2/80 px-2 py-0.5 text-[10px] text-subtle transition-all duration-300"
          style={{
            opacity: hovered ? 0 : 0.6,
            transform: hovered ? "scale(0.9)" : "scale(1)",
          }}
        >
          <ArrowUpRight className="h-2.5 w-2.5" />
        </div>
      </a>
    </ScrollReveal>
  );
}

export function Clients() {
  return (
    <section className="relative py-24 overflow-hidden bg-surface">
      {/* Top border gradient */}
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-border to-transparent" />

      <div className="container-wide">
        {/* ── Header — split layout ── */}
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between border-b border-border pb-12">
          <div>
            <ScrollReveal>
              <p className="text-sm font-medium uppercase tracking-widest text-subtle">
                Trusted by
              </p>
            </ScrollReveal>
            <TextReveal
              as="h2"
              className="mt-3 text-3xl font-bold tracking-tight text-text md:text-4xl lg:text-5xl"
              splitBy="words"
              stagger={0.06}
            >
              Built for companies that ship
            </TextReveal>
          </div>
          <ScrollReveal delay={0.2} direction="right">
            <p className="max-w-xs text-base leading-relaxed text-muted md:text-right">
              Every logo here has a story.
              <br />
              Case studies coming soon.
            </p>
          </ScrollReveal>
        </div>

        {/* ── Logo grid: 5 cols desktop, 2 cols mobile ── */}
        <div className="mt-14 grid grid-cols-2 gap-4 sm:grid-cols-3 sm:gap-5 lg:grid-cols-5">
          {clients.map((client, i) => (
            <ClientCard key={client.name} client={client} index={i} />
          ))}
        </div>

        {/* ── Bottom social proof line ── */}
        <ScrollReveal delay={0.3}>
          <div className="mt-14 flex flex-col items-center gap-2 text-center">
            <div className="flex items-center gap-4">
              <div className="h-px w-16 bg-gradient-to-r from-transparent to-border" />
              <p className="text-sm text-muted">
                <span className="font-semibold text-text">50+ enterprises</span>{" "}
                across India, UK, US and UAE
              </p>
              <div className="h-px w-16 bg-gradient-to-l from-transparent to-border" />
            </div>
            <p className="text-xs text-subtle">
              Hover to see what we shipped
            </p>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
