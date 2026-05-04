"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";

/* ─── Ring geometry ─── */
const RING_R = 92;                        // SVG circle radius
const CIRCUMFERENCE = 2 * Math.PI * RING_R; // ≈ 578

export function Loader() {
  const [visible, setVisible]   = useState(false);
  const [progress, setProgress] = useState(0);
  const [leaving, setLeaving]   = useState(false);
  const [gone, setGone]         = useState(false);

  /* Show on every page load */
  useEffect(() => {
    setVisible(true);
  }, []);

  /* Lock body scroll while active */
  useEffect(() => {
    if (!visible || gone) return;
    document.body.style.overflow = "hidden";
    return () => { document.body.style.overflow = ""; };
  }, [visible, gone]);

  /* Progress counter — irregular timing feels organic */
  useEffect(() => {
    if (!visible) return;
    let val = 0;
    const tick = () => {
      val = Math.min(val + (Math.random() > 0.55 ? 3 : 1), 100);
      setProgress(val);
      if (val >= 100) {
        setTimeout(() => {
          setLeaving(true);
          window.dispatchEvent(new Event("loader-exit"));
          setTimeout(() => setGone(true), 720);
        }, 450);
        return;
      }
      setTimeout(tick, 14 + Math.random() * 24);
    };
    const id = setTimeout(tick, 300);
    return () => clearTimeout(id);
  }, [visible]);

  if (gone || !visible) return null;

  const dashOffset = CIRCUMFERENCE - (progress / 100) * CIRCUMFERENCE;

  return (
    <div
      className="fixed inset-0 z-[9999] flex flex-col items-center justify-center select-none"
      style={{
        background: "#020617",
        opacity:   leaving ? 0 : 1,
        transform: leaving ? "scale(1.06)" : "scale(1)",
        transition:
          "opacity 0.72s cubic-bezier(0.16,1,0.3,1), transform 0.72s cubic-bezier(0.16,1,0.3,1)",
        pointerEvents: leaving ? "none" : "all",
      }}
    >
      {/* ── Ambient backdrop glow ── */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse 50% 40% at 50% 50%, rgba(37,99,235,0.1) 0%, rgba(124,58,237,0.06) 40%, transparent 70%)",
        }}
      />

      {/* ── Logo + ring assembly ── */}
      <div className="relative flex items-center justify-center" style={{ width: 220, height: 220 }}>

        {/* Rotating halo behind ring — spins slowly */}
        <div
          className="absolute inset-0 rounded-full pointer-events-none"
          style={{
            background:
              "conic-gradient(from 0deg, transparent 0%, rgba(37,99,235,0.18) 25%, rgba(124,58,237,0.22) 50%, rgba(6,182,212,0.18) 75%, transparent 100%)",
            filter: "blur(16px)",
            animation: "spin-slow 5s linear infinite",
          }}
        />

        {/* SVG progress ring */}
        <svg
          className="absolute inset-0"
          viewBox="0 0 200 200"
          width={220}
          height={220}
          style={{ transform: "rotate(-90deg)" }}
        >
          <defs>
            <linearGradient id="ringGrad" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%"   stopColor="#2563EB" />
              <stop offset="45%"  stopColor="#7C3AED" />
              <stop offset="100%" stopColor="#06B6D4" />
            </linearGradient>
            {/* Glow filter for ring */}
            <filter id="ringGlow" x="-20%" y="-20%" width="140%" height="140%">
              <feGaussianBlur in="SourceGraphic" stdDeviation="2.5" result="blur" />
              <feMerge>
                <feMergeNode in="blur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
          </defs>

          {/* Track */}
          <circle
            cx="100" cy="100" r={RING_R}
            fill="none"
            stroke="rgba(255,255,255,0.05)"
            strokeWidth="1.5"
          />

          {/* Filled arc */}
          <circle
            cx="100" cy="100" r={RING_R}
            fill="none"
            stroke="url(#ringGrad)"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeDasharray={CIRCUMFERENCE}
            strokeDashoffset={dashOffset}
            filter="url(#ringGlow)"
            style={{ transition: "stroke-dashoffset 0.1s linear" }}
          />

          {/* Leading dot — moves along the arc */}
          {progress > 2 && progress < 100 && (() => {
            const angle = (progress / 100) * 2 * Math.PI - Math.PI / 2;
            const dx = 100 + RING_R * Math.cos(angle);
            const dy = 100 + RING_R * Math.sin(angle);
            return (
              <circle
                cx={dx} cy={dy} r="4"
                fill="#A78BFA"
                filter="url(#ringGlow)"
              />
            );
          })()}
        </svg>

        {/* Pulsing glow blob behind logo */}
        <div
          className="absolute rounded-full pointer-events-none"
          style={{
            width: 130, height: 130,
            background:
              "radial-gradient(ellipse at center, rgba(37,99,235,0.35) 0%, rgba(124,58,237,0.2) 50%, transparent 75%)",
            filter: "blur(18px)",
            animation: "glow-pulse-logo 2.4s ease-in-out infinite",
          }}
        />

        {/* Logo — 3D rocking + float */}
        <div
          className="relative z-10"
          style={{
            width: 110, height: 110,
            animation: "logo-rock 3.6s ease-in-out infinite, logo-float 2.8s ease-in-out infinite",
            filter: "drop-shadow(0 8px 32px rgba(37,99,235,0.5)) drop-shadow(0 0 12px rgba(124,58,237,0.4))",
            transformStyle: "preserve-3d",
            perspective: "600px",
          }}
        >
          <Image
            src="/logo-icon.png"
            alt="TechBird"
            width={110}
            height={110}
            priority
            style={{ width: "100%", height: "100%", objectFit: "contain" }}
          />
        </div>
      </div>

      {/* ── Counter + brand label ── */}
      <div className="mt-10 flex flex-col items-center gap-2">
        <div className="flex items-end gap-1 leading-none">
          <span
            className="font-mono font-black"
            style={{
              fontSize: "clamp(3rem,8vw,4.5rem)",
              letterSpacing: "-0.05em",
              background: "linear-gradient(135deg, #60A5FA 0%, #A78BFA 50%, #22D3EE 100%)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              backgroundClip: "text",
            }}
          >
            {String(progress).padStart(2, "0")}
          </span>
          <span
            className="mb-2 font-mono font-bold"
            style={{
              fontSize: "1.4rem",
              background: "linear-gradient(135deg, #A78BFA, #22D3EE)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              backgroundClip: "text",
            }}
          >
            %
          </span>
        </div>

        <span
          className="font-mono text-[10px] uppercase tracking-[0.4em]"
          style={{ color: "rgba(255,255,255,0.18)" }}
        >
          TechBird
        </span>
      </div>

      {/* ── Bottom progress bar ── */}
      <div
        className="absolute bottom-0 left-0 right-0"
        style={{ height: "2px", background: "rgba(255,255,255,0.04)" }}
      >
        <div
          style={{
            height: "100%",
            width: `${progress}%`,
            background: "linear-gradient(90deg, #2563EB, #7C3AED 55%, #06B6D4)",
            transition: "width 0.08s linear",
            boxShadow: "0 0 12px rgba(124,58,237,0.8), 0 0 4px rgba(6,182,212,0.6)",
          }}
        />
      </div>

      {/* ── Keyframe styles ── */}
      <style>{`
        @keyframes spin-slow {
          from { transform: rotate(0deg); }
          to   { transform: rotate(360deg); }
        }
        @keyframes glow-pulse-logo {
          0%, 100% { opacity: 0.6; transform: scale(1); }
          50%       { opacity: 1;   transform: scale(1.15); }
        }
        @keyframes logo-rock {
          0%   { transform: perspective(600px) rotateY(-12deg) rotateX(4deg); }
          50%  { transform: perspective(600px) rotateY(12deg)  rotateX(-4deg); }
          100% { transform: perspective(600px) rotateY(-12deg) rotateX(4deg); }
        }
        @keyframes logo-float {
          0%, 100% { transform: perspective(600px) translateY(0px); }
          50%       { transform: perspective(600px) translateY(-8px); }
        }
      `}</style>
    </div>
  );
}
