"use client";

import { useState, useRef, useEffect } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { MagneticWrap } from "@/components/ui/MagneticWrap";
import { ScrollReveal } from "@/components/ui/ScrollReveal";

/* ── CSS var shortcuts used throughout ProductVisual ── */
const tv = {
  bg: "var(--feature-card-bg)",
  surface: "var(--feature-card-surface)",
  border: "var(--feature-border)",
  text: "var(--feature-text)",
  muted: "var(--feature-text-muted)",
  dim: "var(--feature-text-dim)",
  vdim: "var(--feature-text-very-dim)",
  tagBg: "var(--feature-tag-bg)",
};

/* ── Product data ── */
const products = [

  {
    id: "hrms", name: "HRMS", tag: "Human Resources", href: "/products/hrms",
    accent: "#3B82F6", accentEnd: "#10B981",
    description: "End-to-end human resources management.",
    features: ["Automated payroll", "Leave & attendance", "Performance tracking"],
    demo: {
      type: "dashboard" as const, metrics: [
        { label: "Active Employees", value: "342" }, { label: "Attendance Today", value: "96.2%" },
        { label: "Leaves Pending", value: "12" }, { label: "Payroll Processed", value: "Apr 2026" },
      ]
    },
  },
  {
    id: "lead-sales-automation", name: "Lead & Sales Automation", tag: "CRM", href: "/products/lead-sales-automation",
    accent: "#10B981", accentEnd: "#3B82F6",
    description: "Pipeline management, lead scoring, & conversion optimization.",
    features: ["Lead scoring", "Nurture sequences", "Pipeline analytics"],
    demo: {
      type: "pipeline" as const, stages: [
        { name: "New", count: 28 }, { name: "Qualified", count: 14 },
        { name: "Proposal", count: 8 }, { name: "Negotiation", count: 5 }, { name: "Won", count: 3 },
      ]
    },
  },
  {
    id: "travel-expense", name: "Travel & Expense Management", tag: "Finance Ops", href: "/products/travel-expense",
    accent: "#3B82F6", accentEnd: "#F59E0B",
    description: "Automated approvals, policy compliance, real-time tracking.",
    features: ["OCR scanning", "Policy auto-check", "Multi-level approvals"],
    demo: {
      type: "expense" as const, items: [
        { desc: "Mumbai-Pune cab", amount: "2,400", status: "approved" },
        { desc: "Hotel - 2 nights", amount: "8,600", status: "pending" },
        { desc: "Client dinner", amount: "3,200", status: "approved" },
      ]
    },
  },
  {
    id: "visitor-management", name: "Visitor Management System", tag: "Facility Ops", href: "/products/visitor-management",
    accent: "#06B6D4", accentEnd: "#3B82F6",
    description: "Secure, touchless visitor registration and tracking.",
    features: ["QR check-in", "Host notifications", "Audit trail"],
    demo: { type: "checkin" as const, visitor: { name: "Priya Deshmukh", company: "Tata Consulting", host: "Arjun Mehta", time: "10:32 AM", badge: "V-0847" } },
  },
  {
    id: "erp", name: "Custom ERP", tag: "Enterprise", href: "/products/erp",
    accent: "#F59E0B", accentEnd: "#EF4444",
    description: "Modular enterprise resource planning tailored to your workflows.",
    features: ["Custom modules", "Workflow automation", "Real-time reporting"],
    demo: {
      type: "dashboard" as const, metrics: [
        { label: "Active Modules", value: "12" }, { label: "Automations", value: "48" },
        { label: "Users Online", value: "127" }, { label: "Data Synced", value: "Live" },
      ]
    },
  },
  {
    id: "dms", name: "Document Management (DMS)", tag: "Enterprise DMS", href: "/products/dms",
    accent: "#10B981", accentEnd: "#06B6D4",
    description: "Centralized document storage, versioning, and access control.",
    features: ["Version control", "Role-based access", "Full-text search"],
    demo: {
      type: "files" as const, files: [
        { name: "GST_Return_Q4.pdf", tag: "Finance", size: "2.4 MB" },
        { name: "Employee_Handbook_v3.docx", tag: "HR", size: "890 KB" },
        { name: "Client_NDA_Apex.pdf", tag: "Legal", size: "340 KB" },
      ]
    },
  },
  {
    id: "financial-market", name: "Financial Market Products", tag: "FinTech", href: "/products/financial-market",
    accent: "#E8552D", accentEnd: "#FF7A50",
    description: "Trading platforms, portfolio dashboards & compliance reporting.",
    features: ["Real-time feeds", "Portfolio analytics", "Risk dashboards"],
    demo: {
      type: "chart" as const, tickers: [
        { symbol: "NIFTY 50", value: "22,147.50", change: "+1.2%" },
        { symbol: "SENSEX", value: "73,088.33", change: "+0.9%" },
        { symbol: "BANK NIFTY", value: "47,620.10", change: "-0.3%" },
      ]
    },
  },
  {
    id: "litigation-management", name: "Litigation Management", tag: "Legal Tech", href: "/products/litigation-management",
    accent: "#7C3AED", accentEnd: "#F59E0B",
    description: "Case tracking, deadline management, and document assembly.",
    features: ["Case timelines", "Hearing calendar", "Court-wise MIS"],
    demo: {
      type: "timeline" as const, events: [
        { date: "Apr 18", event: "Hearing - High Court", status: "complete" },
        { date: "Apr 25", event: "Filing deadline - NCLT", status: "upcoming" },
        { date: "May 02", event: "Client review meeting", status: "scheduled" },
      ]
    },
  },
  {
    id: "practice-management", name: "Practice Management", tag: "Professional Services", href: "/products/practice-management",
    accent: "#F59E0B", accentEnd: "#7C3AED",
    description: "Workflow automation for professional services firms.",
    features: ["Client matters", "Timesheet & billing", "Compliance calendar"],
    demo: {
      type: "table" as const, rows: [
        { client: "Sharma & Co.", matter: "GST Audit FY26", status: "In Progress", due: "May 15" },
        { client: "Apex Industries", matter: "IT Return", status: "Review", due: "Apr 30" },
        { client: "NovaBPO Ltd.", matter: "TDS Filing Q4", status: "Complete", due: "Apr 25" },
      ]
    },
  },
  {
    id: "ecommerce", name: "E-commerce Platforms", tag: "Digital Commerce", href: "/products/ecommerce",
    accent: "#06B6D4", accentEnd: "#7C3AED",
    description: "Scalable storefronts with integrated payments, logistics & analytics.",
    features: ["Inventory sync", "Payment gateway", "Multi-channel"],
    demo: {
      type: "store" as const, products: [
        { name: "Industrial Valve Set", price: "12,499", stock: 84 },
        { name: "Precision Bearing Kit", price: "4,299", stock: 210 },
        { name: "Control Panel Module", price: "28,750", stock: 12 },
      ]
    },
  },
];

/* ── Product visual card ── */
function ProductVisual({ product }: { product: (typeof products)[0] }) {
  const demo = product.demo;

  return (
    <div
      className="relative h-full overflow-hidden rounded-2xl"
      style={{ background: tv.bg, border: `1px solid ${tv.border}` }}
    >
      {/* Top bar */}
      <div className="flex items-center gap-2 px-5 py-3" style={{ borderBottom: `1px solid ${tv.border}` }}>
        <span className="h-2 w-2 rounded-full bg-green-500" />
        <span className="text-[11px]" style={{ color: tv.dim }}>Accessed</span>
        <span
          className="rounded-full px-2.5 py-0.5 text-[11px] font-medium"
          style={{ background: tv.tagBg, color: tv.muted }}
        >
          {product.tag}
        </span>
      </div>

      <div className="p-5 lg:p-6 space-y-3">


        {/* Dashboard */}
        {demo.type === "dashboard" && (
          <div className="space-y-3">
            <div className="grid grid-cols-2 gap-2">
              {demo.metrics.map((m, i) => (
                <div key={i} className="rounded-xl p-3" style={{ border: `1px solid ${tv.border}`, background: tv.surface }}>
                  <p className="text-[9px] uppercase tracking-widest" style={{ color: tv.dim }}>{m.label}</p>
                  <p className="mt-1 text-xl font-bold font-mono" style={{ color: i === 0 ? product.accent : tv.text }}>{m.value}</p>
                </div>
              ))}
            </div>
            <div className="h-20 rounded-xl p-3 flex items-end gap-1" style={{ border: `1px solid ${tv.border}`, background: tv.surface }}>
              {Array.from({ length: 12 }).map((_, i) => (
                <div key={i} className="flex-1 rounded-t" style={{ height: `${25 + Math.random() * 75}%`, background: `linear-gradient(to top, ${product.accent}40, ${product.accent})`, opacity: i === 11 ? 1 : 0.5 }} />
              ))}
            </div>
          </div>
        )}

        {/* Table */}
        {demo.type === "table" && (
          <div className="rounded-xl overflow-hidden" style={{ border: `1px solid ${tv.border}` }}>
            <div className="grid grid-cols-4 gap-0 px-3 py-2" style={{ borderBottom: `1px solid ${tv.border}`, background: tv.surface }}>
              {["Client", "Matter", "Status", "Due"].map(h => (
                <span key={h} className="text-[9px] uppercase tracking-widest" style={{ color: tv.dim }}>{h}</span>
              ))}
            </div>
            {demo.rows.map((row, i) => (
              <div key={i} className="grid grid-cols-4 gap-0 px-3 py-2.5" style={{ borderBottom: i < demo.rows.length - 1 ? `1px solid ${tv.border}` : "none" }}>
                <span className="text-[11px] font-medium" style={{ color: tv.text }}>{row.client}</span>
                <span className="text-[11px]" style={{ color: tv.muted }}>{row.matter}</span>
                <span className="text-[10px] font-medium" style={{ color: row.status === "Complete" ? "#10B981" : row.status === "Review" ? "#F59E0B" : product.accent }}>{row.status}</span>
                <span className="text-[11px] font-mono" style={{ color: tv.dim }}>{row.due}</span>
              </div>
            ))}
          </div>
        )}

        {/* Check-in */}
        {demo.type === "checkin" && (
          <div className="flex flex-col items-center gap-4 py-2">
            <div className="flex h-14 w-14 items-center justify-center rounded-full border-2" style={{ borderColor: product.accent, background: `${product.accent}15` }}>
              <span className="text-lg font-bold" style={{ color: product.accent }}>{demo.visitor.name.split(" ").map(n => n[0]).join("")}</span>
            </div>
            <div className="text-center">
              <p className="text-base font-semibold" style={{ color: tv.text }}>{demo.visitor.name}</p>
              <p className="text-xs" style={{ color: tv.dim }}>{demo.visitor.company}</p>
            </div>
            <div className="w-full space-y-1.5 rounded-xl p-3" style={{ border: `1px solid ${tv.border}`, background: tv.surface }}>
              {[["Host", demo.visitor.host], ["Check-in", demo.visitor.time], ["Badge", demo.visitor.badge]].map(([l, v]) => (
                <div key={l} className="flex justify-between">
                  <span className="text-[10px]" style={{ color: tv.dim }}>{l}</span>
                  <span className="text-[11px] font-mono" style={{ color: tv.muted }}>{v}</span>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Files */}
        {demo.type === "files" && (
          <div className="space-y-2">
            {demo.files.map((f, i) => (
              <div key={i} className="flex items-center gap-3 rounded-xl px-3 py-2.5" style={{ border: `1px solid ${tv.border}`, background: tv.surface }}>
                <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg text-[9px] font-bold text-white" style={{ background: `${product.accent}30` }}>
                  {f.name.split(".").pop()?.toUpperCase()}
                </div>
                <div className="min-w-0 flex-1">
                  <p className="truncate text-[11px] font-medium" style={{ color: tv.text }}>{f.name}</p>
                  <p className="text-[9px]" style={{ color: tv.dim }}>{f.size}</p>
                </div>
                <span className="rounded-full border px-2 py-0.5 text-[8px] font-medium" style={{ borderColor: `${product.accent}40`, color: product.accent }}>{f.tag}</span>
              </div>
            ))}
          </div>
        )}

        {/* Timeline */}
        {demo.type === "timeline" && (
          <div className="relative space-y-0 pl-4">
            <div className="absolute left-[7px] top-2 bottom-2 w-px" style={{ background: tv.border }} />
            {demo.events.map((ev, i) => (
              <div key={i} className="relative flex items-start gap-3 py-2.5">
                <div className="absolute left-[-13px] top-[14px] h-2.5 w-2.5 rounded-full border-2" style={{ borderColor: ev.status === "complete" ? "#10B981" : product.accent, background: ev.status === "complete" ? "#10B981" : "transparent" }} />
                <div className="flex-1 pl-1">
                  <p className="text-[11px] font-medium" style={{ color: tv.text }}>{ev.event}</p>
                  <p className="text-[9px] font-mono mt-0.5" style={{ color: tv.dim }}>{ev.date}</p>
                </div>
                <span className="text-[9px] font-medium rounded-full px-2 py-0.5" style={{
                  color: ev.status === "complete" ? "#10B981" : ev.status === "upcoming" ? "#F59E0B" : tv.dim,
                  background: ev.status === "complete" ? "#10B98115" : ev.status === "upcoming" ? "#F59E0B15" : tv.surface,
                }}>{ev.status}</span>
              </div>
            ))}
          </div>
        )}

        {/* Expense */}
        {demo.type === "expense" && (
          <div className="space-y-2">
            <div className="rounded-xl p-3 text-center" style={{ border: `1px solid ${tv.border}`, background: tv.surface }}>
              <p className="text-[9px] uppercase tracking-widest" style={{ color: tv.dim }}>Total Claim</p>
              <p className="mt-1 text-2xl font-bold font-mono" style={{ color: product.accent }}>14,200</p>
            </div>
            {demo.items.map((item, i) => (
              <div key={i} className="flex items-center gap-3 rounded-xl px-3 py-2.5" style={{ border: `1px solid ${tv.border}`, background: tv.surface }}>
                <span className="flex-1 text-[11px]" style={{ color: tv.text }}>{item.desc}</span>
                <span className="font-mono text-[12px]" style={{ color: tv.muted }}>{item.amount}</span>
                <span className="text-[9px] font-medium rounded-full px-2 py-0.5" style={{ color: item.status === "approved" ? "#10B981" : "#F59E0B", background: item.status === "approved" ? "#10B98115" : "#F59E0B15" }}>{item.status}</span>
              </div>
            ))}
          </div>
        )}

        {/* Store */}
        {demo.type === "store" && (
          <div className="space-y-2">
            {demo.products.map((p, i) => (
              <div key={i} className="flex items-center gap-3 rounded-xl px-3 py-2.5" style={{ border: `1px solid ${tv.border}`, background: tv.surface }}>
                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg text-sm" style={{ background: `${product.accent}20`, color: product.accent }}>{String(i + 1).padStart(2, "0")}</div>
                <div className="flex-1 min-w-0">
                  <p className="truncate text-[11px] font-medium" style={{ color: tv.text }}>{p.name}</p>
                  <p className="text-[9px]" style={{ color: tv.dim }}>{p.stock} in stock</p>
                </div>
                <span className="font-mono text-[13px] font-semibold" style={{ color: product.accent }}>{p.price}</span>
              </div>
            ))}
          </div>
        )}

        {/* Pipeline */}
        {demo.type === "pipeline" && (
          <div className="space-y-2">
            <div className="flex gap-1 h-4">
              {demo.stages.map((_, i) => (
                <div key={i} className="flex-1 rounded" style={{ background: `linear-gradient(135deg, ${product.accent}, ${product.accentEnd})`, opacity: 0.2 + (i / demo.stages.length) * 0.8 }} />
              ))}
            </div>
            {demo.stages.map((s, i) => (
              <div key={i} className="flex items-center gap-3 rounded-xl px-3 py-2.5" style={{ border: `1px solid ${tv.border}`, background: tv.surface }}>
                <div className="h-2 w-2 rounded-full" style={{ background: product.accent, opacity: 0.3 + (i / demo.stages.length) * 0.7 }} />
                <span className="flex-1 text-[11px]" style={{ color: tv.text }}>{s.name}</span>
                <span className="font-mono text-lg font-bold" style={{ color: i === demo.stages.length - 1 ? product.accent : tv.muted }}>{s.count}</span>
              </div>
            ))}
          </div>
        )}

        {/* Chart */}
        {demo.type === "chart" && (
          <div className="space-y-3">
            {demo.tickers.map((t, i) => (
              <div key={i} className="flex items-center gap-3 rounded-xl px-3 py-3" style={{ border: `1px solid ${tv.border}`, background: tv.surface }}>
                <div>
                  <p className="text-[10px] font-mono" style={{ color: tv.dim }}>{t.symbol}</p>
                  <p className="text-lg font-bold font-mono" style={{ color: tv.text }}>{t.value}</p>
                </div>
                <span className="ml-auto font-mono text-sm font-semibold" style={{ color: t.change.startsWith("+") ? "#10B981" : "#EF4444" }}>{t.change}</span>
              </div>
            ))}
            <div className="h-16 rounded-xl p-2 flex items-end gap-0.5 overflow-hidden" style={{ border: `1px solid ${tv.border}`, background: tv.surface }}>
              {Array.from({ length: 30 }).map((_, i) => {
                const h = 15 + Math.sin(i * 0.5) * 30 + Math.random() * 25;
                return <div key={i} className="flex-1 rounded-t-sm" style={{ height: `${h}%`, background: i > 25 ? product.accent : `${product.accent}40` }} />;
              })}
            </div>
          </div>
        )}

      </div>
    </div>
  );
}

/* ══════════════════════════════════════
   Scroll-jacked sticky products section
   ══════════════════════════════════════ */
export function ProductsShowcase() {
  const [activeIndex, setActiveIndex] = useState(0);
  const outerRef = useRef<HTMLDivElement>(null);
  const listRef = useRef<HTMLDivElement>(null);
  const itemRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const active = products[activeIndex];

  useEffect(() => {
    const container = listRef.current;
    const activeItem = itemRefs.current[activeIndex];
    if (!container || !activeItem) return;
    container.scrollTo({ top: Math.max(0, activeItem.offsetTop - 16), behavior: "smooth" });
  }, [activeIndex]);

  useEffect(() => {
    const handleScroll = () => {
      const outer = outerRef.current;
      if (!outer) return;
      const sectionTop = outer.getBoundingClientRect().top + window.scrollY;
      const sectionScrollHeight = outer.offsetHeight - window.innerHeight;
      if (sectionScrollHeight <= 0) return;
      const scrolled = window.scrollY - sectionTop;
      const progress = Math.max(0, Math.min(1, scrolled / sectionScrollHeight));
      const index = Math.min(products.length - 1, Math.floor(progress * products.length));
      setActiveIndex(index);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToProduct = (i: number) => {
    const outer = outerRef.current;
    if (!outer) return;
    const sectionTop = outer.getBoundingClientRect().top + window.scrollY;
    const sectionScrollHeight = outer.offsetHeight - window.innerHeight;
    const target = sectionTop + (i / products.length) * sectionScrollHeight;
    window.scrollTo({ top: target, behavior: "smooth" });
  };

  return (
    <div ref={outerRef} style={{ height: `${(products.length + 1) * 100}vh` }}>
      <section
        className="sticky top-0 left-0 h-screen overflow-hidden relative flex flex-col"
        style={{ background: "var(--feature-bg)", color: "var(--feature-text)" }}
      >
        {/* Dot grid */}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            backgroundImage: `radial-gradient(var(--feature-dot-color) 0.5px, transparent 0.5px)`,
            backgroundSize: "32px 32px",
            opacity: 0.2,
          }}
        />
        {/* Top glow */}
        <div
          className="absolute left-0 right-0 top-0 h-[480px] pointer-events-none"
          style={{ background: "radial-gradient(ellipse 75% 55% at 50% 0%, rgba(37,99,235,0.08) 0%, rgba(124,58,237,0.03) 55%, transparent 80%)" }}
        />
        {/* Top/bottom edge lines */}
        <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-violet-500/20 to-transparent" />
        <div className="absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-violet-500/10 to-transparent" />

        {/* Corner brackets */}
        <div className="absolute top-6 left-6 w-4 h-4 border-l-[1.5px] border-t-[1.5px] pointer-events-none" style={{ borderColor: "var(--feature-border)" }} />
        <div className="absolute top-6 right-6 w-4 h-4 border-r-[1.5px] border-t-[1.5px] pointer-events-none" style={{ borderColor: "var(--feature-border)" }} />
        <div className="absolute bottom-6 left-6 w-4 h-4 border-l-[1.5px] border-b-[1.5px] pointer-events-none" style={{ borderColor: "var(--feature-border)" }} />
        <div className="absolute bottom-6 right-6 w-4 h-4 border-r-[1.5px] border-b-[1.5px] pointer-events-none" style={{ borderColor: "var(--feature-border)" }} />

        <div className="relative z-10 flex flex-col flex-1 py-16 lg:py-20 min-h-0 px-6 sm:px-8 lg:px-40">

          {/* Header */}
          <div className="mb-10 lg:mb-12 shrink-0">
            <ScrollReveal>
              <p className="text-sm font-medium uppercase tracking-widest text-subtle">
                Our Products
              </p>
            </ScrollReveal>
            <ScrollReveal delay={0.1}>
              <h2
                className="mt-3 text-4xl font-bold tracking-tight md:text-5xl lg:text-6xl"
                style={{ color: "var(--feature-text)" }}
              >
                Software we{" "}
                <span className="bg-gradient-to-r from-violet-500 to-cyan-500 bg-clip-text text-transparent">
                  build &amp; ship
                </span>
              </h2>
            </ScrollReveal>
          </div>

          {/* Two-column layout */}
          <div className="flex-1 grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 min-h-0">

            {/* Left: product list */}
            <div className="flex flex-col justify-start min-h-0 overflow-hidden">
              {(() => {
                const windowStart = Math.max(0, Math.min(activeIndex - 1, products.length - 4));
                const visible = products.slice(windowStart, windowStart + 4);
                return (
                  <div>
                    {visible.map((p, wi) => {
                      const i = windowStart + wi;
                      const isActive = i === activeIndex;
                      return (
                        <div key={p.id} className="relative flex transition-all duration-300">
                          {/* Left accent line */}
                          <div
                            className="shrink-0 w-[2px] self-stretch transition-all duration-300 rounded-full"
                            style={{ background: isActive ? p.accent : "var(--feature-border)" }}
                          />
                          <button
                            ref={(el) => { itemRefs.current[i] = el; }}
                            onClick={() => scrollToProduct(i)}
                            className="flex-1 text-left px-6 py-4 cursor-pointer"
                          >
                            <span
                              className="block text-xl font-bold tracking-tight transition-all duration-300 md:text-2xl lg:text-[26px]"
                              style={{ color: isActive ? "var(--feature-text)" : "var(--feature-text-very-dim)" }}
                            >
                              {p.name}
                            </span>

                            {isActive && (
                              <div key={`desc-${p.id}`} style={{ animation: "prod-fade-up 0.4s ease-out both" }}>
                                <p className="mt-3 text-sm leading-relaxed md:text-[15px] max-w-md" style={{ color: "var(--feature-text-muted)" }}>
                                  {p.description}
                                </p>
                                <div className="mt-3 flex flex-wrap gap-2">
                                  {p.features.map(f => (
                                    <span
                                      key={f}
                                      className="rounded-full border px-3 py-1 text-[10px] font-medium"
                                      style={{ borderColor: `${p.accent}30`, color: p.accent }}
                                    >
                                      {f}
                                    </span>
                                  ))}
                                </div>
                                <MagneticWrap strength={0.12} className="mt-4 inline-block">
                                  <Link
                                    href={p.href}
                                    className="group/link inline-flex items-center gap-2 text-sm font-semibold transition-all duration-300 hover:gap-3"
                                    style={{ color: p.accent }}
                                  >
                                    Explore {p.name}
                                    <ArrowRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover/link:translate-x-0.5" />
                                  </Link>
                                </MagneticWrap>
                              </div>
                            )}
                          </button>
                        </div>
                      );
                    })}
                  </div>
                );
              })()}
            </div>

            {/* Right: demo card */}
            <div
              key={`visual-${active.id}`}
              className="min-h-0"
              style={{ animation: "prod-card-in 0.5s cubic-bezier(0.16,1,0.3,1) both" }}
            >
              <ProductVisual product={active} />
            </div>
          </div>

          {/* Bottom: counter + dots */}
          <div className="mt-8 shrink-0 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <span className="font-mono text-2xl font-black" style={{ color: active.accent }}>
                {String(activeIndex + 1).padStart(2, "0")}
              </span>
              <span className="text-sm" style={{ color: "var(--feature-text-very-dim)" }}>/</span>
              <span className="font-mono text-sm" style={{ color: "var(--feature-text-very-dim)" }}>
                {String(products.length).padStart(2, "0")}
              </span>
            </div>
            <div className="flex gap-1.5">
              {products.map((p, i) => (
                <button
                  key={p.id}
                  onClick={() => scrollToProduct(i)}
                  className="h-1.5 rounded-full transition-all duration-500 cursor-pointer"
                  style={{
                    width: activeIndex === i ? "24px" : "6px",
                    background: activeIndex === i ? active.accent : "var(--feature-border)",
                  }}
                  aria-label={`Go to ${p.name}`}
                />
              ))}
            </div>
          </div>
        </div>

        <style>{`
          @keyframes prod-fade-up {
            from { opacity: 0; transform: translateY(12px); }
            to   { opacity: 1; transform: translateY(0); }
          }
          @keyframes prod-card-in {
            from { opacity: 0; transform: translateY(20px) scale(0.98); }
            to   { opacity: 1; transform: translateY(0) scale(1); }
          }
        `}</style>
      </section>
    </div>
  );
}
