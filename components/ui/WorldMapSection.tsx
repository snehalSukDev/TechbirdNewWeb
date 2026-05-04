"use client";

import { useEffect, useRef, useState } from "react";
import { ScrollReveal } from "@/components/ui/ScrollReveal";
import { TextReveal } from "@/components/ui/TextReveal";

const LOCATIONS = [
  {
    id: "india",
    name: "Pune, India",
    label: "Headquarters",
    flag: "🇮🇳",
    x: 652,
    y: 220,
    accent: "#3B82F6",
    isHQ: true,
    desc: "Engineering, product and global delivery operations.",
  },
  {
    id: "uk",
    name: "London, UK",
    label: "Europe",
    flag: "🇬🇧",
    x: 462,
    y: 118,
    accent: "#7C3AED",
    desc: "Financial services, retail and professional services clients.",
  },
  {
    id: "usa",
    name: "New York, USA",
    label: "Americas",
    flag: "🇺🇸",
    x: 178,
    y: 168,
    accent: "#10B981",
    desc: "Technology, SaaS and healthcare clients across the East Coast.",
  },
  {
    id: "uae",
    name: "Dubai, UAE",
    label: "Middle East",
    flag: "🇦🇪",
    x: 576,
    y: 210,
    accent: "#F59E0B",
    desc: "Manufacturing, logistics and financial institutions in the Gulf.",
  },
];

/* Simplified continent paths — Mercator-like 1000×460 viewBox */
const CONTINENTS = [
  /* North America */
  "M55,75 L108,65 L168,72 L230,78 L280,92 L300,120 L304,158 L286,195 L263,235 L240,274 L205,300 L168,310 L136,290 L100,260 L76,224 L60,184 L54,142 Z",
  /* South America */
  "M174,280 L254,266 L305,284 L320,320 L304,375 L276,426 L240,455 L196,444 L165,404 L150,360 L155,313 Z",
  /* Europe */
  "M418,82 L500,78 L533,97 L540,122 L520,150 L491,168 L460,173 L435,160 L415,143 L408,122 Z",
  /* Africa */
  "M422,180 L544,173 L574,200 L582,252 L564,316 L536,370 L505,415 L467,430 L430,420 L402,375 L393,320 L402,260 L410,215 Z",
  /* Asia */
  "M520,70 L650,57 L764,62 L865,73 L915,98 L922,145 L902,193 L864,230 L820,260 L770,278 L718,283 L667,272 L620,252 L580,237 L553,210 L532,180 L524,150 L518,112 Z",
  /* Australia */
  "M726,318 L828,308 L880,328 L890,370 L872,412 L836,437 L784,444 L738,430 L710,400 L708,360 Z",
];

export function WorldMapSection() {
  const [visible, setVisible] = useState(false);
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([e]) => { if (e.isIntersecting) setVisible(true); },
      { threshold: 0.25 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  const hq = LOCATIONS[0];

  return (
    <section ref={ref} className="relative py-28 overflow-hidden" style={{ background: "#020617" }}>
      {/* Dot grid bg */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          backgroundImage: "radial-gradient(rgba(255,255,255,0.55) 0.5px, transparent 0.5px)",
          backgroundSize: "24px 24px",
          opacity: 0.035,
        }}
      />

      {/* Top border glow */}
      <div
        className="absolute inset-x-0 top-0 h-px"
        style={{ background: "linear-gradient(90deg, transparent, rgba(37,99,235,0.55), rgba(124,58,237,0.45), transparent)" }}
      />

      {/* Ambient glow */}
      <div
        className="absolute pointer-events-none"
        style={{
          top: 0, left: "50%", transform: "translateX(-50%)",
          width: 900, height: 500,
          background: "radial-gradient(ellipse at 50% 0%, rgba(37,99,235,0.07) 0%, rgba(124,58,237,0.04) 40%, transparent 70%)",
        }}
      />

      <div className="container-wide relative z-10">

        {/* Header */}
        <div className="mb-14 max-w-3xl">
          <ScrollReveal direction="up">
            <p className="text-[11px] font-semibold uppercase tracking-[0.2em] mb-5" style={{ color: "rgba(255,255,255,0.28)" }}>
              Global Presence
            </p>
          </ScrollReveal>
          <TextReveal
            as="h2"
            className="text-4xl md:text-5xl lg:text-[3.5rem] font-bold text-white leading-tight mb-5"
            splitBy="words"
          >
            Where we work.
          </TextReveal>
          <ScrollReveal direction="up" delay={0.1}>
            <p className="text-base leading-relaxed max-w-lg" style={{ color: "rgba(255,255,255,0.38)" }}>
              Headquartered in Pune, delivering enterprise software and consulting across four global markets.
            </p>
          </ScrollReveal>
        </div>

        {/* ── World Map ── */}
        <div className="relative w-full mx-auto mb-14" style={{ maxWidth: 1000 }}>
          <svg viewBox="0 0 1000 460" className="w-full" style={{ overflow: "visible" }}>
            <defs>
              {/* Dot texture pattern */}
              <pattern id="land-dots" x="0" y="0" width="5" height="5" patternUnits="userSpaceOnUse">
                <circle cx="1.5" cy="1.5" r="0.85" fill="rgba(255,255,255,0.30)" />
              </pattern>

              {/* Continent clip for dot fill */}
              <clipPath id="land-clip">
                {CONTINENTS.map((d, i) => <path key={i} d={d} />)}
              </clipPath>

              {/* Glow filter */}
              <filter id="dot-glow" x="-80%" y="-80%" width="260%" height="260%">
                <feGaussianBlur in="SourceGraphic" stdDeviation="4" result="blur" />
                <feMerge>
                  <feMergeNode in="blur" />
                  <feMergeNode in="SourceGraphic" />
                </feMerge>
              </filter>
            </defs>

            {/* Continent dot texture */}
            <rect x="0" y="0" width="1000" height="460" fill="url(#land-dots)" clipPath="url(#land-clip)" />

            {/* Continent borders */}
            {CONTINENTS.map((d, i) => (
              <path key={i} d={d} fill="none" stroke="rgba(255,255,255,0.07)" strokeWidth="0.6" />
            ))}

            {/* Connection lines: HQ → markets */}
            {LOCATIONS.filter(l => !l.isHQ).map((loc, i) => (
              <line
                key={loc.id}
                x1={hq.x} y1={hq.y}
                x2={loc.x} y2={loc.y}
                stroke={loc.accent}
                strokeWidth="0.9"
                strokeDasharray="5 5"
                opacity={visible ? 0.4 : 0}
                style={{ transition: `opacity 0.8s ease ${0.3 + i * 0.15}s` }}
              />
            ))}

            {/* Location markers */}
            {LOCATIONS.map((loc, i) => (
              <g key={loc.id} filter="url(#dot-glow)">
                {/* Outer pulse ring */}
                <circle
                  cx={loc.x} cy={loc.y}
                  r={loc.isHQ ? 16 : 11}
                  fill="none"
                  stroke={loc.accent}
                  strokeWidth="0.7"
                  opacity={visible ? 0.25 : 0}
                  style={{ transition: `opacity 0.6s ease ${0.5 + i * 0.1}s` }}
                />
                {/* Mid ring */}
                <circle
                  cx={loc.x} cy={loc.y}
                  r={loc.isHQ ? 9 : 6}
                  fill="none"
                  stroke={loc.accent}
                  strokeWidth="1"
                  opacity={visible ? 0.55 : 0}
                  style={{ transition: `opacity 0.5s ease ${0.6 + i * 0.1}s` }}
                />
                {/* Core */}
                <circle
                  cx={loc.x} cy={loc.y}
                  r={loc.isHQ ? 4.5 : 3}
                  fill={loc.accent}
                  opacity={visible ? 1 : 0}
                  style={{ transition: `opacity 0.4s ease ${0.7 + i * 0.1}s` }}
                />

                {/* City name label */}
                <text
                  x={loc.x + (loc.x > 550 && !loc.isHQ ? -14 : 14)}
                  y={loc.y - 15}
                  fontSize="9.5"
                  fill="rgba(255,255,255,0.75)"
                  textAnchor={loc.x > 550 && !loc.isHQ ? "end" : "start"}
                  fontFamily="inherit"
                  opacity={visible ? 1 : 0}
                  style={{ transition: `opacity 0.6s ease ${0.8 + i * 0.1}s` }}
                >
                  {loc.name}
                </text>

                {/* HQ label */}
                {loc.isHQ && (
                  <text
                    x={loc.x + 14} y={loc.y + 20}
                    fontSize="8"
                    fill={loc.accent}
                    textAnchor="start"
                    fontFamily="inherit"
                    fontWeight="600"
                    opacity={visible ? 1 : 0}
                    style={{ transition: `opacity 0.6s ease 1s` }}
                  >
                    HQ
                  </text>
                )}
              </g>
            ))}
          </svg>
        </div>

        {/* ── Location cards ── */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {LOCATIONS.map((loc, i) => (
            <ScrollReveal key={loc.id} direction="up" delay={i * 0.07}>
              <div
                className="relative rounded-2xl p-5 transition-all duration-300 hover:-translate-y-0.5 group overflow-hidden"
                style={{
                  background: "rgba(255,255,255,0.03)",
                  border: "1px solid rgba(255,255,255,0.07)",
                }}
              >
                {/* Top accent */}
                <div
                  className="absolute inset-x-0 top-0 h-[1.5px] rounded-t-2xl"
                  style={{ background: `linear-gradient(90deg, transparent, ${loc.accent}80, transparent)` }}
                />

                <div className="flex items-center justify-between mb-4">
                  <span className="text-2xl">{loc.flag}</span>
                  <span
                    className="text-[10px] font-semibold uppercase tracking-wider rounded-full px-2.5 py-0.5"
                    style={{ background: `${loc.accent}18`, color: loc.accent }}
                  >
                    {loc.label}
                  </span>
                </div>

                <p className="text-sm font-bold text-white mb-0.5">{loc.name}</p>
                <div className="h-px my-3" style={{ background: "rgba(255,255,255,0.06)" }} />
                <p className="text-xs leading-relaxed" style={{ color: "rgba(255,255,255,0.38)" }}>
                  {loc.desc}
                </p>
              </div>
            </ScrollReveal>
          ))}
        </div>

        {/* Bottom contact */}
        <ScrollReveal direction="up" delay={0.25}>
          <div className="mt-14 flex items-center justify-center gap-4">
            <span className="h-px w-12" style={{ background: "rgba(255,255,255,0.08)" }} />
            <a
              href="mailto:info@techbirdit.in"
              className="text-sm hover:text-white/80 transition-colors"
              style={{ color: "rgba(255,255,255,0.28)" }}
            >
              info@techbirdit.in
            </a>
            <span className="h-px w-12" style={{ background: "rgba(255,255,255,0.08)" }} />
          </div>
        </ScrollReveal>

      </div>
    </section>
  );
}
