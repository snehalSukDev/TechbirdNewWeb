"use client";

import { useEffect, useRef, useState } from "react";

const MEMBERS = [
  { name: "Snehal Sukhadeve", role: "Developer", initials: "SS", color: "#3B82F6", colorEnd: "#06B6D4" },
  { name: "Rahul Patil", role: "CTO", initials: "RP", color: "#7C3AED", colorEnd: "#3B82F6" },
  { name: "Priya Sharma", role: "Head of ERP Practice", initials: "PS", color: "#10B981", colorEnd: "#0891B2" },
  { name: "Amit Desai", role: "Head of AI Solutions", initials: "AD", color: "#F59E0B", colorEnd: "#EF4444" },
  { name: "Neha Joshi", role: "Senior Developer", initials: "NJ", color: "#EC4899", colorEnd: "#8B5CF6" },
  { name: "Vikram Singh", role: "Cloud Architect", initials: "VS", color: "#0891B2", colorEnd: "#3B82F6" },
  { name: "Ananya Rao", role: "UI/UX Designer", initials: "AR", color: "#D97706", colorEnd: "#F59E0B" },
  { name: "Rohan Mehta", role: "AI Engineer", initials: "RM", color: "#6366F1", colorEnd: "#7C3AED" },
];

const CONNECTIONS = [[0, 2], [0, 5], [1, 3], [1, 6], [2, 7], [3, 4], [4, 6], [5, 7], [0, 4], [1, 5]];

const SIZE = 560;
const CX = SIZE / 2;
const R = 200;
const N = MEMBERS.length;

function getXY(i: number, deg: number) {
  const angle = (i / N) * 2 * Math.PI - Math.PI / 2 + (deg * Math.PI / 180);
  return { x: CX + R * Math.cos(angle), y: CX + R * Math.sin(angle) };
}

export function TeamOrbit() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const [deg, setDeg] = useState(0);

  useEffect(() => {
    const onScroll = () => {
      if (!sectionRef.current) return;
      const { top, height } = sectionRef.current.getBoundingClientRect();
      const progress = (-top + window.innerHeight) / (height + window.innerHeight);
      setDeg(Math.max(0, Math.min(1, progress)) * 720);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const pts = MEMBERS.map((_, i) => getXY(i, deg));

  return (
    <div ref={sectionRef} className="relative mx-auto select-none" style={{ width: SIZE, height: SIZE, maxWidth: "100%" }}>
      {/* Constellation lines */}
      <svg
        className="absolute inset-0 pointer-events-none"
        width={SIZE}
        height={SIZE}
        style={{ maxWidth: "100%" }}
      >
        {CONNECTIONS.map(([a, b], i) => (
          <line
            key={i}
            x1={pts[a].x} y1={pts[a].y}
            x2={pts[b].x} y2={pts[b].y}
            stroke="rgba(100,116,139,0.22)"
            strokeWidth={1}
          />
        ))}
      </svg>

      {/* Member avatars + labels */}
      {MEMBERS.map((m, i) => {
        const { x, y } = pts[i];
        return (
          <div
            key={m.name}
            className="absolute group"
            style={{ left: x, top: y, transform: "translate(-50%, -50%)" }}
          >
            {/* Avatar */}
            <div
              className="flex h-[68px] w-[68px] items-center justify-center rounded-full text-white font-bold text-sm shadow-lg ring-2 ring-white/20 transition-transform duration-200 group-hover:scale-110 cursor-default"
              style={{ background: `linear-gradient(135deg, ${m.color}, ${m.colorEnd})` }}
            >
              {m.initials}
            </div>

            {/* Name + role label */}
            <div className="absolute left-1/2 -translate-x-1/2 whitespace-nowrap text-center pointer-events-none"
              style={{ top: "calc(100% + 6px)" }}
            >
              <p className="text-[11px] font-semibold leading-tight" style={{ color: "var(--color-text)" }}>
                {m.name}
              </p>
              <p className="text-[10px] leading-tight mt-0.5" style={{ color: "var(--color-subtle)" }}>
                {m.role}
              </p>
            </div>
          </div>
        );
      })}

      {/* Center node */}
      <div
        className="absolute rounded-full shadow-md"
        style={{
          width: 18, height: 18,
          left: CX - 9, top: CX - 9,
          background: "linear-gradient(135deg, #3B82F6, #7C3AED)",
        }}
      />
    </div>
  );
}
