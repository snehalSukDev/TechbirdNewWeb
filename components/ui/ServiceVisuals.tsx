"use client";

import { useState, useEffect } from "react";

/* Shared wrapper for all visuals */
function VisualShell({
  accent,
  children,
  visible,
}: {
  accent: string;
  children: React.ReactNode;
  visible: boolean;
}) {
  return (
    <div className="relative flex h-full min-h-[340px] items-center justify-center overflow-hidden rounded-2xl border border-border bg-surface p-6">
      <div
        className="absolute inset-0 transition-opacity duration-700"
        style={{
          background: `radial-gradient(ellipse 80% 70% at 50% 50%, ${accent}, transparent 70%)`,
          opacity: visible ? 0.06 : 0,
        }}
      />
      <div
        className="absolute inset-0 transition-opacity duration-700"
        style={{
          backgroundImage: `radial-gradient(${accent} 0.5px, transparent 0.5px)`,
          backgroundSize: "24px 24px",
          maskImage: "radial-gradient(ellipse 60% 50% at 50% 50%, black, transparent 80%)",
          WebkitMaskImage: "radial-gradient(ellipse 60% 50% at 50% 50%, black, transparent 80%)",
          opacity: visible ? 0.25 : 0,
        }}
      />
      <div className="relative w-full max-w-[360px]">{children}</div>
    </div>
  );
}

/* ═══════════════════════════════════════
   01 — AI Solutions: RAG Pipeline
   Query → Embed → Vector DB → LLM → Response
   with live data flowing through stages
   ═══════════════════════════════════════ */
export function AIVisual({ animKey }: { animKey: number }) {
  const [v, setV] = useState(false);
  useEffect(() => {
    setV(false);
    const r = requestAnimationFrame(() => requestAnimationFrame(() => setV(true)));
    return () => cancelAnimationFrame(r);
  }, [animKey]);

  /* Pipeline stages positioned vertically */
  const stages = [
    { label: "User Query", icon: "?", y: 18, color: "var(--color-blue)" },
    { label: "Embedding", icon: "{ }", y: 62, color: "var(--color-violet)" },
    { label: "Vector Search", icon: "⬡", y: 106, color: "var(--color-cyan)" },
    { label: "LLM Reasoning", icon: "◈", y: 150, color: "var(--color-violet)" },
    { label: "Response", icon: "✓", y: 194, color: "var(--color-green)" },
  ];

  return (
    <VisualShell accent="var(--color-violet)" visible={v}>
      <svg viewBox="0 0 380 220" className="w-full" fill="none">

        {/* ── Left column: Pipeline stages ── */}
        {/* Vertical connecting line */}
        <line x1="44" y1="34" x2="44" y2="200" stroke="var(--color-border)" strokeWidth="1" strokeDasharray="3 3"
          style={{ opacity: v ? 0.4 : 0, transition: "opacity 400ms 100ms" }} />

        {/* Data pulses flowing down the pipeline */}
        {v && [0, 1].map((i) => (
          <circle key={`flow-${i}`} r="3" fill="var(--color-cyan)" opacity="0.8">
            <animateMotion dur={`${3 + i * 0.5}s`} repeatCount="indefinite" begin={`${i * 1.5}s`}
              path="M44,28 L44,200" />
            <animate attributeName="opacity" values="0;0.9;0.9;0" dur={`${3 + i * 0.5}s`} repeatCount="indefinite" begin={`${i * 1.5}s`} />
          </circle>
        ))}

        {/* Stage nodes + labels */}
        {stages.map((s, i) => (
          <g key={s.label}>
            {/* Node circle */}
            <circle cx="44" cy={s.y + 6} r="12" fill="var(--color-surface)" stroke={s.color} strokeWidth="1.5"
              style={{
                opacity: v ? 1 : 0,
                transform: v ? "scale(1)" : "scale(0)",
                transformOrigin: `44px ${s.y + 6}px`,
                transition: `all 400ms cubic-bezier(0.34,1.56,0.64,1) ${150 + i * 130}ms`,
              }} />
            {/* Icon */}
            <text x="44" y={s.y + 10} textAnchor="middle" fill={s.color} fontSize="9" fontFamily="var(--font-mono)"
              style={{ opacity: v ? 1 : 0, transition: `opacity 300ms ${300 + i * 130}ms` }}>{s.icon}</text>
            {/* Label */}
            <text x="68" y={s.y + 10} fill="var(--color-text)" fontSize="9" fontFamily="var(--font-mono)" fontWeight="600"
              style={{ opacity: v ? 1 : 0, transform: v ? "translateX(0)" : "translateX(-6px)",
                transition: `all 350ms ${250 + i * 130}ms` }}>{s.label}</text>
          </g>
        ))}

        {/* ── Right side: Contextual visuals ── */}

        {/* Embedding vector space (stage 2) */}
        <g style={{ opacity: v ? 1 : 0, transition: "opacity 500ms 500ms" }}>
          <rect x="190" y="38" width="170" height="54" rx="8" fill="var(--color-surface-2)" stroke="var(--color-border)" strokeWidth="0.8" />
          <text x="200" y="52" fill="var(--color-subtle)" fontSize="7" fontFamily="var(--font-mono)">vector space</text>
          {/* Scattered embedding dots */}
          {[[210,62],[225,72],[240,58],[255,68],[270,60],[285,75],[300,64],[315,70],[330,56],[220,80],[248,78],[290,82],[335,66],[205,70],[260,82]].map(([cx,cy], i) => (
            <circle key={`emb-${i}`} cx={cx} cy={cy} r="2.5"
              fill={i < 5 ? "var(--color-violet)" : i < 10 ? "var(--color-cyan)" : "var(--color-blue)"}
              style={{
                opacity: v ? 0.7 : 0,
                transform: v ? "scale(1)" : "scale(0)",
                transformOrigin: `${cx}px ${cy}px`,
                transition: `all 300ms cubic-bezier(0.34,1.56,0.64,1) ${600 + i * 40}ms`,
              }}>
              {v && <animate attributeName="opacity" values="0.4;0.9;0.4" dur={`${1.5 + (i % 3) * 0.3}s`} repeatCount="indefinite" begin={`${0.8 + i * 0.05}s`} />}
            </circle>
          ))}
          {/* Similarity search highlight circle */}
          {v && (
            <circle cx="250" cy="68" r="0" fill="none" stroke="var(--color-cyan)" strokeWidth="0.8" opacity="0.5">
              <animate attributeName="r" values="0;22;22" dur="1.5s" begin="1s" fill="freeze" />
              <animate attributeName="opacity" values="0;0.5;0.3" dur="1.5s" begin="1s" fill="freeze" />
            </circle>
          )}
        </g>

        {/* LLM reasoning block (stage 4) */}
        <g style={{ opacity: v ? 1 : 0, transition: "opacity 500ms 800ms" }}>
          <rect x="190" y="106" width="170" height="54" rx="8" fill="var(--color-surface-2)" stroke="var(--color-border)" strokeWidth="0.8" />
          <text x="200" y="120" fill="var(--color-subtle)" fontSize="7" fontFamily="var(--font-mono)">llm context window</text>
          {/* Context chunks loading in */}
          {[0, 1, 2].map((i) => (
            <rect key={`ctx-${i}`} x="200" y={126 + i * 10} width="0" height="6" rx="2"
              fill={["var(--color-violet)", "var(--color-cyan)", "var(--color-blue)"][i]}>
              {v && <animate attributeName="width" from="0" to={`${[100, 130, 80][i]}`} dur="0.6s" begin={`${1 + i * 0.2}s`} fill="freeze" />}
            </rect>
          ))}
          {/* Thinking dots */}
          {v && [0, 1, 2].map((i) => (
            <circle key={`think-${i}`} cx={344 + i * 8} cy="152" r="2" fill="var(--color-violet)">
              <animate attributeName="opacity" values="0.2;1;0.2" dur="1.2s" repeatCount="indefinite" begin={`${1.5 + i * 0.2}s`} />
            </circle>
          ))}
        </g>

        {/* Response output (stage 5) */}
        <g style={{ opacity: v ? 1 : 0, transition: "opacity 500ms 1100ms" }}>
          <rect x="190" y="170" width="170" height="40" rx="8" fill="var(--color-surface-2)" stroke="var(--color-green)" strokeWidth="0.8" strokeDasharray="4 2" />
          <text x="200" y="184" fill="var(--color-subtle)" fontSize="7" fontFamily="var(--font-mono)">generated response</text>
          {/* Typing text lines */}
          <rect x="200" y="190" width="0" height="4" rx="1" fill="var(--color-green)">
            {v && <animate attributeName="width" from="0" to="140" dur="0.8s" begin="1.5s" fill="freeze" />}
          </rect>
          <rect x="200" y="198" width="0" height="4" rx="1" fill="var(--color-green)" opacity="0.5">
            {v && <animate attributeName="width" from="0" to="90" dur="0.6s" begin="1.8s" fill="freeze" />}
          </rect>
        </g>

        {/* Connecting arrows from pipeline to right panels */}
        {[{y1: 68, y2: 65}, {y1: 156, y2: 133}, {y1: 200, y2: 190}].map((a, i) => (
          <line key={`arrow-${i}`} x1="56" y1={a.y1} x2="188" y2={a.y2}
            stroke="var(--color-border)" strokeWidth="0.6" strokeDasharray="3 2"
            style={{ opacity: v ? 0.3 : 0, transition: `opacity 400ms ${500 + i * 300}ms` }} />
        ))}

      </svg>
    </VisualShell>
  );
}

/* ═══════════════════════════════════════
   02 — ERP: Connected module blocks
   with data syncing between them
   ═══════════════════════════════════════ */
export function ERPVisual({ animKey }: { animKey: number }) {
  const [v, setV] = useState(false);
  useEffect(() => {
    setV(false);
    const r = requestAnimationFrame(() => requestAnimationFrame(() => setV(true)));
    return () => cancelAnimationFrame(r);
  }, [animKey]);

  const modules = [
    { label: "Inventory", x: 60, y: 40, color: "var(--color-blue)" },
    { label: "HR", x: 220, y: 40, color: "var(--color-cyan)" },
    { label: "Finance", x: 60, y: 140, color: "var(--color-green)" },
    { label: "Sales", x: 220, y: 140, color: "var(--color-amber)" },
  ];

  const connections = [
    [0, 1], [0, 2], [0, 3], [1, 2], [1, 3], [2, 3],
  ];

  return (
    <VisualShell accent="var(--color-blue)" visible={v}>
      <svg viewBox="0 0 340 220" className="w-full" fill="none">
        {/* Central hub */}
        <circle
          cx="170" cy="110" r="20"
          fill="var(--color-surface)"
          stroke="var(--color-blue)"
          strokeWidth="1.5"
          strokeDasharray="4 2"
          style={{
            opacity: v ? 1 : 0,
            transform: v ? "scale(1)" : "scale(0)",
            transformOrigin: "170px 110px",
            transition: "all 500ms cubic-bezier(0.34,1.56,0.64,1) 100ms",
          }}
        />
        <text x="170" y="114" textAnchor="middle" fill="var(--color-blue)" fontSize="8" fontFamily="var(--font-mono)"
          style={{ opacity: v ? 1 : 0, transition: "opacity 300ms 400ms" }}>
          ERP
        </text>

        {/* Connections to hub */}
        {modules.map((m, i) => (
          <line
            key={`hub-${i}`}
            x1={m.x + 40} y1={m.y + 20} x2="170" y2="110"
            stroke={m.color} strokeWidth="1" strokeDasharray="4 3"
            style={{ opacity: v ? 0.3 : 0, transition: `opacity 400ms ${200 + i * 100}ms` }}
          />
        ))}

        {/* Data sync pulses along connections */}
        {v && modules.map((m, i) => (
          <circle key={`sync-${i}`} r="2.5" fill={m.color} opacity="0.9">
            <animateMotion
              dur={`${1.8 + i * 0.3}s`}
              repeatCount="indefinite"
              begin={`${i * 0.4}s`}
              path={`M${m.x + 40},${m.y + 20} L170,110`}
            />
          </circle>
        ))}

        {/* Module blocks */}
        {modules.map((m, i) => (
          <g key={m.label}>
            <rect
              x={m.x} y={m.y} width="80" height="40" rx="8"
              fill="var(--color-surface)"
              stroke={m.color}
              strokeWidth="1.5"
              style={{
                opacity: v ? 1 : 0,
                transform: v ? "translateY(0)" : "translateY(10px)",
                transition: `all 400ms cubic-bezier(0.16,1,0.3,1) ${150 + i * 120}ms`,
              }}
            />
            {/* Color accent bar */}
            <rect
              x={m.x} y={m.y} width="80" height="3" rx="1.5"
              fill={m.color}
              style={{ opacity: v ? 0.8 : 0, transition: `opacity 300ms ${350 + i * 120}ms` }}
            />
            <text
              x={m.x + 40} y={m.y + 26}
              textAnchor="middle" fill="var(--color-text)" fontSize="10" fontFamily="var(--font-mono)"
              style={{ opacity: v ? 1 : 0, transition: `opacity 300ms ${400 + i * 120}ms` }}
            >
              {m.label}
            </text>
          </g>
        ))}

        {/* Status bar at bottom */}
        <rect x="60" y="196" width="220" height="4" rx="2" fill="var(--color-border)"
          style={{ opacity: v ? 1 : 0, transition: "opacity 300ms 700ms" }} />
        <rect x="60" y="196" width="220" height="4" rx="2" fill="var(--color-blue)"
          style={{ opacity: v ? 0.6 : 0, transition: "opacity 300ms 700ms" }}>
          {v && <animate attributeName="width" from="0" to="220" dur="2s" begin="0.8s" fill="freeze" />}
        </rect>
        <text x="170" y="215" textAnchor="middle" fill="var(--color-subtle)" fontSize="8" fontFamily="var(--font-mono)"
          style={{ opacity: v ? 1 : 0, transition: "opacity 300ms 800ms" }}>
          All modules synced
        </text>
      </svg>
    </VisualShell>
  );
}

/* ═══════════════════════════════════════
   03 — Web Dev: Browser with components
   assembling into a page
   ═══════════════════════════════════════ */
export function WebDevVisual({ animKey }: { animKey: number }) {
  const [v, setV] = useState(false);
  useEffect(() => {
    setV(false);
    const r = requestAnimationFrame(() => requestAnimationFrame(() => setV(true)));
    return () => cancelAnimationFrame(r);
  }, [animKey]);

  return (
    <VisualShell accent="var(--color-cyan)" visible={v}>
      <svg viewBox="0 0 340 230" className="w-full" fill="none">
        {/* Browser chrome */}
        <rect x="20" y="10" width="300" height="210" rx="10" fill="var(--color-surface-2)" stroke="var(--color-border)" strokeWidth="1"
          style={{ opacity: v ? 1 : 0, transition: "opacity 300ms" }} />
        {/* Title bar */}
        <rect x="20" y="10" width="300" height="24" rx="10" fill="var(--color-border)" opacity={v ? 0.5 : 0}
          style={{ transition: "opacity 300ms" }} />
        {/* Traffic lights */}
        <circle cx="36" cy="22" r="4" fill="var(--color-red)" style={{ opacity: v ? 0.7 : 0, transition: "opacity 200ms 100ms" }} />
        <circle cx="50" cy="22" r="4" fill="var(--color-amber)" style={{ opacity: v ? 0.7 : 0, transition: "opacity 200ms 150ms" }} />
        <circle cx="64" cy="22" r="4" fill="var(--color-green)" style={{ opacity: v ? 0.7 : 0, transition: "opacity 200ms 200ms" }} />
        {/* URL bar */}
        <rect x="84" y="16" width="160" height="12" rx="3" fill="var(--color-surface)" stroke="var(--color-border)" strokeWidth="0.5"
          style={{ opacity: v ? 1 : 0, transition: "opacity 200ms 200ms" }} />
        <text x="164" y="25" textAnchor="middle" fill="var(--color-subtle)" fontSize="6" fontFamily="var(--font-mono)"
          style={{ opacity: v ? 1 : 0, transition: "opacity 200ms 300ms" }}>techbird.co</text>

        {/* Navbar component */}
        <rect x="30" y="42" width="280" height="16" rx="3" fill="var(--color-cyan)"
          style={{
            opacity: v ? 0.15 : 0,
            transform: v ? "translateY(0)" : "translateY(-8px)",
            transition: "all 350ms cubic-bezier(0.16,1,0.3,1) 300ms",
          }} />
        <rect x="36" y="47" width="40" height="6" rx="2" fill="var(--color-cyan)"
          style={{ opacity: v ? 0.5 : 0, transition: "opacity 300ms 400ms" }} />

        {/* Hero section */}
        <rect x="30" y="66" width="280" height="60" rx="4" fill="var(--color-cyan)"
          style={{
            opacity: v ? 0.08 : 0,
            transform: v ? "scaleY(1)" : "scaleY(0)",
            transformOrigin: "170px 66px",
            transition: "all 400ms cubic-bezier(0.16,1,0.3,1) 400ms",
          }} />
        {/* Hero text lines */}
        <rect x="44" y="78" width="120" height="8" rx="2" fill="var(--color-text)"
          style={{ opacity: v ? 0.15 : 0, transition: "opacity 300ms 550ms" }} />
        <rect x="44" y="92" width="180" height="5" rx="1.5" fill="var(--color-muted)"
          style={{ opacity: v ? 0.1 : 0, transition: "opacity 300ms 600ms" }} />
        <rect x="44" y="102" width="60" height="14" rx="4" fill="var(--color-cyan)"
          style={{ opacity: v ? 0.4 : 0, transition: "opacity 300ms 650ms" }} />

        {/* Card grid — 3 cards */}
        {[0, 1, 2].map((i) => (
          <g key={`card-${i}`}>
            <rect
              x={36 + i * 92} y="138" width="82" height="68" rx="4"
              fill="var(--color-surface)" stroke="var(--color-border)" strokeWidth="0.8"
              style={{
                opacity: v ? 1 : 0,
                transform: v ? "translateY(0) scale(1)" : "translateY(16px) scale(0.9)",
                transformOrigin: `${36 + i * 92 + 41}px 172px`,
                transition: `all 400ms cubic-bezier(0.34,1.56,0.64,1) ${700 + i * 120}ms`,
              }}
            />
            {/* Card accent top */}
            <rect
              x={36 + i * 92} y="138" width="82" height="2.5" rx="1"
              fill={["var(--color-cyan)", "var(--color-violet)", "var(--color-blue)"][i]}
              style={{ opacity: v ? 0.7 : 0, transition: `opacity 300ms ${800 + i * 120}ms` }}
            />
            {/* Card content lines */}
            <rect x={44 + i * 92} y="150" width="50" height="4" rx="1" fill="var(--color-text)"
              style={{ opacity: v ? 0.12 : 0, transition: `opacity 300ms ${850 + i * 120}ms` }} />
            <rect x={44 + i * 92} y="160" width="66" height="3" rx="1" fill="var(--color-muted)"
              style={{ opacity: v ? 0.08 : 0, transition: `opacity 300ms ${900 + i * 120}ms` }} />
          </g>
        ))}

        {/* Performance score */}
        {v && (
          <g style={{ opacity: v ? 1 : 0 }}>
            <circle cx="300" cy="22" r="6" fill="none" stroke="var(--color-green)" strokeWidth="1.5"
              strokeDasharray="37.7" strokeDashoffset="37.7">
              <animate attributeName="stroke-dashoffset" from="37.7" to="3.77" dur="1s" begin="1.2s" fill="freeze" />
            </circle>
          </g>
        )}
      </svg>
    </VisualShell>
  );
}

/* ═══════════════════════════════════════
   04 — Cloud & DevOps: Server rack with
   deployment pipeline & monitoring
   ═══════════════════════════════════════ */
export function CloudVisual({ animKey }: { animKey: number }) {
  const [v, setV] = useState(false);
  useEffect(() => {
    setV(false);
    const r = requestAnimationFrame(() => requestAnimationFrame(() => setV(true)));
    return () => cancelAnimationFrame(r);
  }, [animKey]);

  const stages = [
    { label: "Code", x: 20, color: "var(--color-blue)" },
    { label: "Build", x: 100, color: "var(--color-amber)" },
    { label: "Test", x: 180, color: "var(--color-cyan)" },
    { label: "Deploy", x: 260, color: "var(--color-green)" },
  ];

  return (
    <VisualShell accent="var(--color-blue)" visible={v}>
      <svg viewBox="0 0 340 230" className="w-full" fill="none">
        {/* Pipeline track */}
        <line x1="50" y1="40" x2="290" y2="40" stroke="var(--color-border)" strokeWidth="2"
          style={{ opacity: v ? 1 : 0, transition: "opacity 300ms 100ms" }} />

        {/* Progress fill */}
        {v && (
          <line x1="50" y1="40" x2="290" y2="40" stroke="var(--color-green)" strokeWidth="2">
            <animate attributeName="x2" from="50" to="290" dur="1.5s" begin="0.5s" fill="freeze" />
          </line>
        )}

        {/* Pipeline stages */}
        {stages.map((s, i) => (
          <g key={s.label}>
            <circle
              cx={s.x + 30} cy="40" r="14" fill="var(--color-surface)" stroke={s.color} strokeWidth="1.5"
              style={{
                opacity: v ? 1 : 0,
                transform: v ? "scale(1)" : "scale(0)",
                transformOrigin: `${s.x + 30}px 40px`,
                transition: `all 400ms cubic-bezier(0.34,1.56,0.64,1) ${200 + i * 200}ms`,
              }}
            />
            {/* Check mark that appears after pipeline reaches it */}
            {v && (
              <text x={s.x + 30} y="44" textAnchor="middle" fill={s.color} fontSize="12" fontFamily="sans-serif">
                <animate attributeName="opacity" from="0" to="1" dur="0.3s" begin={`${0.5 + i * 0.35}s`} fill="freeze" />
                ✓
              </text>
            )}
            <text
              x={s.x + 30} y="68" textAnchor="middle" fill="var(--color-subtle)" fontSize="9" fontFamily="var(--font-mono)"
              style={{ opacity: v ? 1 : 0, transition: `opacity 300ms ${300 + i * 200}ms` }}
            >
              {s.label}
            </text>
          </g>
        ))}

        {/* Server boxes */}
        {[0, 1, 2].map((i) => (
          <g key={`srv-${i}`}>
            <rect
              x={50 + i * 90} y="95" width="70" height="45" rx="6"
              fill="var(--color-surface)" stroke="var(--color-border)" strokeWidth="1"
              style={{
                opacity: v ? 1 : 0,
                transform: v ? "translateY(0)" : "translateY(12px)",
                transition: `all 400ms cubic-bezier(0.16,1,0.3,1) ${600 + i * 150}ms`,
              }}
            />
            {/* Status LED */}
            <circle
              cx={60 + i * 90} cy="108" r="3" fill="var(--color-green)"
              style={{ opacity: v ? 1 : 0, transition: `opacity 300ms ${800 + i * 150}ms` }}
            >
              {v && <animate attributeName="opacity" values="1;0.4;1" dur="2s" repeatCount="indefinite" begin={`${1 + i * 0.3}s`} />}
            </circle>
            {/* Server label */}
            <text
              x={85 + i * 90} y="122" textAnchor="middle" fill="var(--color-subtle)" fontSize="8" fontFamily="var(--font-mono)"
              style={{ opacity: v ? 1 : 0, transition: `opacity 300ms ${850 + i * 150}ms` }}
            >
              {["us-east", "eu-west", "ap-south"][i]}
            </text>
            {/* Load bar */}
            <rect x={56 + i * 90} y="128" width="58" height="3" rx="1.5" fill="var(--color-border)"
              style={{ opacity: v ? 1 : 0, transition: `opacity 300ms ${850 + i * 150}ms` }} />
            {v && (
              <rect x={56 + i * 90} y="128" height="3" rx="1.5" fill="var(--color-green)">
                <animate attributeName="width" from="0" to={`${[40, 30, 25][i]}`} dur="1s" begin={`${1 + i * 0.2}s`} fill="freeze" />
              </rect>
            )}
          </g>
        ))}

        {/* Monitoring graph */}
        <rect x="50" y="160" width="240" height="60" rx="6" fill="var(--color-surface)" stroke="var(--color-border)" strokeWidth="0.8"
          style={{ opacity: v ? 1 : 0, transition: "opacity 300ms 900ms" }} />
        <text x="62" y="176" fill="var(--color-subtle)" fontSize="7" fontFamily="var(--font-mono)"
          style={{ opacity: v ? 1 : 0, transition: "opacity 300ms 950ms" }}>
          Uptime Monitor
        </text>
        {v && (
          <polyline
            points="60,205 85,195 110,198 135,188 160,192 185,185 210,190 235,182 260,186 280,180"
            stroke="var(--color-green)" strokeWidth="1.5" fill="none"
            strokeDasharray="300" strokeDashoffset="300"
          >
            <animate attributeName="stroke-dashoffset" from="300" to="0" dur="1.5s" begin="1s" fill="freeze" />
          </polyline>
        )}
        <text x="274" y="176" fill="var(--color-green)" fontSize="8" fontFamily="var(--font-mono)" fontWeight="bold"
          style={{ opacity: v ? 1 : 0, transition: "opacity 300ms 1200ms" }}>
          99.9%
        </text>
      </svg>
    </VisualShell>
  );
}

/* ═══════════════════════════════════════
   05 — 2D & 3D Animation: 3D viewport with
   character, layer panel, and timeline
   ═══════════════════════════════════════ */
export function AnimationVisual({ animKey }: { animKey: number }) {
  const [v, setV] = useState(false);
  useEffect(() => {
    setV(false);
    const r = requestAnimationFrame(() => requestAnimationFrame(() => setV(true)));
    return () => cancelAnimationFrame(r);
  }, [animKey]);

  return (
    <VisualShell accent="var(--color-amber)" visible={v}>
      <svg viewBox="0 0 380 230" className="w-full" fill="none">

        {/* ── 3D Viewport area ── */}
        <rect x="10" y="8" width="240" height="150" rx="8" fill="var(--color-surface-2)" stroke="var(--color-border)" strokeWidth="0.8"
          style={{ opacity: v ? 1 : 0, transition: "opacity 300ms" }} />
        {/* Viewport label */}
        <text x="20" y="22" fill="var(--color-subtle)" fontSize="7" fontFamily="var(--font-mono)"
          style={{ opacity: v ? 0.6 : 0, transition: "opacity 300ms 150ms" }}>3D Viewport - Perspective</text>

        {/* Grid floor (perspective lines) */}
        {[0,1,2,3,4,5,6].map(i => (
          <line key={`grid-h-${i}`} x1="30" y1={60 + i * 14} x2="230" y2={80 + i * 10}
            stroke="var(--color-border)" strokeWidth="0.4"
            style={{ opacity: v ? 0.3 : 0, transition: `opacity 300ms ${200 + i * 30}ms` }} />
        ))}
        {[0,1,2,3,4,5].map(i => (
          <line key={`grid-v-${i}`} x1={50 + i * 36} y1="55" x2={70 + i * 30} y2="148"
            stroke="var(--color-border)" strokeWidth="0.4"
            style={{ opacity: v ? 0.3 : 0, transition: `opacity 300ms ${200 + i * 30}ms` }} />
        ))}

        {/* ── Stick figure character with rigging joints ── */}
        <g style={{ opacity: v ? 1 : 0, transition: "opacity 400ms 400ms" }}>
          {/* Body skeleton lines */}
          {/* Spine */}
          <line x1="130" y1="50" x2="130" y2="100" stroke="var(--color-amber)" strokeWidth="1.5" opacity="0.6" />
          {/* Arms */}
          <line x1="130" y1="65" x2="105" y2="85" stroke="var(--color-amber)" strokeWidth="1.5" opacity="0.6" />
          <line x1="130" y1="65" x2="155" y2="85" stroke="var(--color-amber)" strokeWidth="1.5" opacity="0.6" />
          {/* Legs */}
          <line x1="130" y1="100" x2="115" y2="130" stroke="var(--color-amber)" strokeWidth="1.5" opacity="0.6" />
          <line x1="130" y1="100" x2="145" y2="130" stroke="var(--color-amber)" strokeWidth="1.5" opacity="0.6" />

          {/* Head */}
          <circle cx="130" cy="43" r="9" fill="none" stroke="var(--color-amber)" strokeWidth="1.5" />

          {/* Rig joints — animated */}
          {[
            [130, 43], [130, 65], [130, 100], /* spine */
            [105, 85], [155, 85],              /* hands */
            [115, 130], [145, 130],            /* feet */
          ].map(([cx, cy], i) => (
            <g key={`joint-${i}`}>
              <circle cx={cx} cy={cy} r="3.5" fill="var(--color-violet)" opacity="0.8"
                style={{
                  transform: v ? "scale(1)" : "scale(0)",
                  transformOrigin: `${cx}px ${cy}px`,
                  transition: `transform 300ms cubic-bezier(0.34,1.56,0.64,1) ${500 + i * 60}ms`,
                }} />
              {/* Joint glow pulse */}
              {v && (
                <circle cx={cx} cy={cy} r="3.5" fill="none" stroke="var(--color-violet)" strokeWidth="0.8">
                  <animate attributeName="r" values="3.5;7;3.5" dur={`${2 + (i % 3) * 0.3}s`} repeatCount="indefinite" begin={`${0.8 + i * 0.1}s`} />
                  <animate attributeName="opacity" values="0.6;0;0.6" dur={`${2 + (i % 3) * 0.3}s`} repeatCount="indefinite" begin={`${0.8 + i * 0.1}s`} />
                </circle>
              )}
            </g>
          ))}

          {/* Arm wave animation */}
          {v && (
            <line x1="155" y1="85" x2="155" y2="85" stroke="var(--color-cyan)" strokeWidth="1.2" strokeDasharray="2 2" opacity="0.5">
              <animate attributeName="x2" values="155;170;155" dur="2s" repeatCount="indefinite" />
              <animate attributeName="y2" values="85;60;85" dur="2s" repeatCount="indefinite" />
            </line>
          )}
        </g>

        {/* Motion path arc (ghost trail of arm movement) */}
        {v && (
          <path d="M155,85 Q175,60 155,50" fill="none" stroke="var(--color-cyan)" strokeWidth="0.8" strokeDasharray="3 2" opacity="0.4">
            <animate attributeName="opacity" values="0;0.4;0.2;0.4" dur="2s" repeatCount="indefinite" />
          </path>
        )}

        {/* Onion skin ghost (previous frame) */}
        <g style={{ opacity: v ? 0.15 : 0, transition: "opacity 500ms 600ms" }}>
          <line x1="126" y1="50" x2="126" y2="100" stroke="var(--color-amber)" strokeWidth="1" />
          <line x1="126" y1="65" x2="100" y2="82" stroke="var(--color-amber)" strokeWidth="1" />
          <line x1="126" y1="65" x2="148" y2="90" stroke="var(--color-amber)" strokeWidth="1" />
          <circle cx="126" cy="43" r="9" fill="none" stroke="var(--color-amber)" strokeWidth="1" />
        </g>

        {/* ── Right panel: Layer stack ── */}
        <rect x="260" y="8" width="110" height="150" rx="8" fill="var(--color-surface)" stroke="var(--color-border)" strokeWidth="0.8"
          style={{ opacity: v ? 1 : 0, transform: v ? "translateX(0)" : "translateX(10px)",
            transition: "all 400ms 300ms" }} />
        <text x="270" y="24" fill="var(--color-subtle)" fontSize="7" fontFamily="var(--font-mono)"
          style={{ opacity: v ? 0.6 : 0, transition: "opacity 300ms 400ms" }}>Layers</text>

        {/* Layer items */}
        {[
          { name: "Camera", color: "var(--color-subtle)", icon: "◎" },
          { name: "Character", color: "var(--color-amber)", icon: "◆" },
          { name: "Rig", color: "var(--color-violet)", icon: "⬡" },
          { name: "Environment", color: "var(--color-cyan)", icon: "▤" },
          { name: "Lighting", color: "var(--color-amber)", icon: "☀" },
          { name: "VFX Particles", color: "var(--color-green)", icon: "✦" },
        ].map((layer, i) => (
          <g key={layer.name}>
            <rect x="266" y={32 + i * 20} width="98" height="16" rx="3"
              fill={i === 1 ? "var(--color-amber)" : "transparent"}
              style={{
                opacity: v ? (i === 1 ? 0.1 : 0) : 0,
                transition: `opacity 300ms ${450 + i * 60}ms`,
              }} />
            {/* Visibility eye */}
            <circle cx="274" cy={40 + i * 20} r="2.5" fill="none" stroke={layer.color} strokeWidth="0.8"
              style={{ opacity: v ? 0.5 : 0, transition: `opacity 300ms ${450 + i * 60}ms` }} />
            <circle cx="274" cy={40 + i * 20} r="1" fill={layer.color}
              style={{ opacity: v ? 0.5 : 0, transition: `opacity 300ms ${450 + i * 60}ms` }} />
            {/* Icon */}
            <text x="286" y={43 + i * 20} fill={layer.color} fontSize="8"
              style={{ opacity: v ? 0.7 : 0, transition: `opacity 300ms ${480 + i * 60}ms` }}>{layer.icon}</text>
            {/* Name */}
            <text x="296" y={43 + i * 20} fill="var(--color-muted)" fontSize="7.5" fontFamily="var(--font-mono)"
              style={{
                opacity: v ? 1 : 0,
                transform: v ? "translateX(0)" : "translateX(-4px)",
                transition: `all 300ms ${500 + i * 60}ms`,
              }}>{layer.name}</text>
          </g>
        ))}

        {/* ── Bottom: Timeline with keyframes ── */}
        <rect x="10" y="168" width="360" height="54" rx="6" fill="var(--color-surface)" stroke="var(--color-border)" strokeWidth="0.8"
          style={{ opacity: v ? 1 : 0, transition: "opacity 300ms 200ms" }} />

        {/* Frame numbers */}
        {[0, 15, 30, 45, 60, 75, 90].map((f, i) => (
          <text key={`f-${f}`} x={28 + i * 48} y="180" fill="var(--color-subtle)" fontSize="6" fontFamily="var(--font-mono)" textAnchor="middle"
            style={{ opacity: v ? 0.5 : 0, transition: `opacity 200ms ${300 + i * 30}ms` }}>{f}</text>
        ))}

        {/* Timeline tracks */}
        {[
          { label: "Position", color: "var(--color-cyan)", keys: [28, 124, 220, 316] },
          { label: "Rotation", color: "var(--color-violet)", keys: [28, 76, 172, 268, 316] },
          { label: "Scale", color: "var(--color-amber)", keys: [28, 172, 316] },
        ].map((track, ti) => (
          <g key={track.label}>
            {/* Track bg */}
            <rect x="20" y={185 + ti * 11} width="348" height="8" rx="2" fill="var(--color-border)"
              style={{ opacity: v ? 0.25 : 0, transition: `opacity 300ms ${350 + ti * 60}ms` }} />
            {/* Track label */}
            <text x="18" y={191 + ti * 11} fill={track.color} fontSize="5" fontFamily="var(--font-mono)" textAnchor="end"
              style={{ opacity: v ? 0.6 : 0, transition: `opacity 300ms ${400 + ti * 60}ms` }}></text>
            {/* Curve between keyframes */}
            {track.keys.length > 1 && (
              <line x1={track.keys[0]} y1={189 + ti * 11} x2={track.keys[track.keys.length - 1]} y2={189 + ti * 11}
                stroke={track.color} strokeWidth="1.5" opacity="0.3"
                style={{ opacity: v ? 0.3 : 0, transition: `opacity 300ms ${400 + ti * 60}ms` }} />
            )}
            {/* Keyframe diamonds */}
            {track.keys.map((kx, ki) => (
              <rect key={`k-${ti}-${ki}`} x={kx - 3} y={186 + ti * 11} width="6" height="6" rx="1"
                fill={track.color}
                style={{
                  opacity: v ? 0.9 : 0,
                  transform: v ? "rotate(45deg) scale(1)" : "rotate(45deg) scale(0)",
                  transformOrigin: `${kx}px ${189 + ti * 11}px`,
                  transition: `all 300ms cubic-bezier(0.34,1.56,0.64,1) ${500 + ti * 60 + ki * 50}ms`,
                }} />
            ))}
          </g>
        ))}

        {/* Playhead — sweeps across timeline */}
        {v && (
          <g>
            {/* Playhead line */}
            <line x1="28" y1="176" x2="28" y2="218" stroke="var(--color-amber)" strokeWidth="1.5">
              <animate attributeName="x1" from="28" to="340" dur="4s" repeatCount="indefinite" />
              <animate attributeName="x2" from="28" to="340" dur="4s" repeatCount="indefinite" />
            </line>
            {/* Playhead triangle top */}
            <polygon points="25,175 31,175 28,178" fill="var(--color-amber)">
              <animateMotion dur="4s" repeatCount="indefinite" path="M0,0 L312,0" />
            </polygon>
          </g>
        )}

        {/* Frame counter */}
        <text x="354" y="180" fill="var(--color-amber)" fontSize="7" fontFamily="var(--font-mono)" fontWeight="bold"
          style={{ opacity: v ? 1 : 0, transition: "opacity 300ms 500ms" }}>
          {v && (
            <>
              <animate attributeName="textContent" values="00;15;30;45;60;75;90" dur="4s" repeatCount="indefinite" />
              F
            </>
          )}
        </text>

        {/* Render progress indicator */}
        <rect x="260" y="158" width="110" height="3" rx="1.5" fill="var(--color-border)"
          style={{ opacity: v ? 0.4 : 0, transition: "opacity 300ms 700ms" }} />
        {v && (
          <rect x="260" y="158" height="3" rx="1.5" fill="var(--color-green)">
            <animate attributeName="width" from="0" to="110" dur="3s" begin="0.8s" repeatCount="indefinite" />
          </rect>
        )}
        <text x="315" y="167" textAnchor="middle" fill="var(--color-green)" fontSize="6" fontFamily="var(--font-mono)"
          style={{ opacity: v ? 0.7 : 0, transition: "opacity 300ms 800ms" }}>Rendering...</text>

      </svg>
    </VisualShell>
  );
}

/* ═══════════════════════════════════════
   06 — Digital Marketing: Funnel with
   traffic flowing, charts, search bar
   ═══════════════════════════════════════ */
export function MarketingVisual({ animKey }: { animKey: number }) {
  const [v, setV] = useState(false);
  useEffect(() => {
    setV(false);
    const r = requestAnimationFrame(() => requestAnimationFrame(() => setV(true)));
    return () => cancelAnimationFrame(r);
  }, [animKey]);

  return (
    <VisualShell accent="var(--color-green)" visible={v}>
      <svg viewBox="0 0 340 230" className="w-full" fill="none">
        {/* Search bar */}
        <rect x="70" y="12" width="200" height="28" rx="14" fill="var(--color-surface)" stroke="var(--color-border)" strokeWidth="1"
          style={{ opacity: v ? 1 : 0, transform: v ? "scaleX(1)" : "scaleX(0.5)", transformOrigin: "170px 26px", transition: "all 400ms cubic-bezier(0.16,1,0.3,1)" }} />
        <circle cx="88" cy="26" r="7" fill="none" stroke="var(--color-subtle)" strokeWidth="1.2"
          style={{ opacity: v ? 0.6 : 0, transition: "opacity 300ms 200ms" }} />
        <line x1="93" y1="31" x2="97" y2="35" stroke="var(--color-subtle)" strokeWidth="1.2"
          style={{ opacity: v ? 0.6 : 0, transition: "opacity 300ms 200ms" }} />
        {/* Typing text */}
        <rect x="104" y="22" width="0" height="8" rx="2" fill="var(--color-green)">
          {v && <animate attributeName="width" from="0" to="100" dur="1s" begin="0.3s" fill="freeze" />}
        </rect>

        {/* Funnel */}
        <polygon
          points="80,60 260,60 220,180 120,180"
          fill="none" stroke="var(--color-green)" strokeWidth="1.2"
          style={{
            opacity: v ? 0.3 : 0,
            transform: v ? "scaleY(1)" : "scaleY(0)",
            transformOrigin: "170px 60px",
            transition: "all 500ms cubic-bezier(0.16,1,0.3,1) 300ms",
          }}
        />

        {/* Funnel stage labels */}
        {["Awareness", "Interest", "Decision", "Convert"].map((label, i) => (
          <text
            key={label}
            x="170" y={78 + i * 30}
            textAnchor="middle" fill="var(--color-subtle)" fontSize="8" fontFamily="var(--font-mono)"
            style={{ opacity: v ? 0.7 : 0, transition: `opacity 300ms ${500 + i * 120}ms` }}
          >
            {label}
          </text>
        ))}

        {/* Funnel divider lines */}
        {[0, 1, 2].map((i) => {
          const y = 90 + i * 30;
          const halfW = 90 - i * 12;
          return (
            <line key={`div-${i}`}
              x1={170 - halfW} y1={y} x2={170 + halfW} y2={y}
              stroke="var(--color-green)" strokeWidth="0.5" strokeDasharray="4 3"
              style={{ opacity: v ? 0.3 : 0, transition: `opacity 300ms ${500 + i * 120}ms` }}
            />
          );
        })}

        {/* Traffic dots flowing down the funnel */}
        {v && [0, 1, 2, 3, 4].map((i) => (
          <circle key={`dot-${i}`} r="3"
            fill={["var(--color-green)", "var(--color-blue)", "var(--color-cyan)", "var(--color-green)", "var(--color-blue)"][i]}
            opacity="0.7"
          >
            <animateMotion
              dur={`${2 + i * 0.3}s`}
              repeatCount="indefinite"
              begin={`${0.5 + i * 0.4}s`}
              path={`M${150 + i * 8},60 Q${160 + i * 4},120 ${155 + i * 3},180`}
            />
            <animate attributeName="opacity" values="0.8;0.3;0" dur={`${2 + i * 0.3}s`} repeatCount="indefinite" begin={`${0.5 + i * 0.4}s`} />
          </circle>
        ))}

        {/* Mini bar chart on the right */}
        {[0, 1, 2, 3, 4].map((i) => (
          <rect
            key={`bar-${i}`}
            x={280 + i * 0} y={180} width="8" height="0" rx="1"
            fill="var(--color-green)"
            style={{ opacity: v ? 0.6 : 0 }}
          >
            {v && (
              <animate
                attributeName="height" from="0" to={`${[30, 50, 40, 65, 55][i]}`}
                attributeType="XML" dur="0.6s" begin={`${0.8 + i * 0.12}s`} fill="freeze"
              />
            )}
            {v && (
              <animate
                attributeName="y" from="180" to={`${180 - [30, 50, 40, 65, 55][i]}`}
                attributeType="XML" dur="0.6s" begin={`${0.8 + i * 0.12}s`} fill="freeze"
              />
            )}
          </rect>
        ))}

        {/* Conversion output */}
        <rect x="120" y="190" width="100" height="28" rx="14" fill="var(--color-green)"
          style={{
            opacity: v ? 0.15 : 0,
            transform: v ? "scale(1)" : "scale(0.8)",
            transformOrigin: "170px 204px",
            transition: "all 400ms cubic-bezier(0.34,1.56,0.64,1) 900ms",
          }}
        />
        <text x="170" y="208" textAnchor="middle" fill="var(--color-green)" fontSize="9" fontWeight="bold" fontFamily="var(--font-mono)"
          style={{ opacity: v ? 1 : 0, transition: "opacity 300ms 1000ms" }}>
          +47% Leads
        </text>
      </svg>
    </VisualShell>
  );
}
