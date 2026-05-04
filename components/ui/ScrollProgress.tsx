"use client";

import { useEffect, useRef } from "react";

export function ScrollProgress() {
  const barRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let ticking = false;

    function onScroll() {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(() => {
        const el = barRef.current;
        if (!el) return;
        const docHeight = document.documentElement.scrollHeight - window.innerHeight;
        const progress = docHeight > 0 ? Math.min(window.scrollY / docHeight, 1) : 0;
        el.style.transform = `scaleX(${progress})`;
        el.style.opacity = progress > 0.005 ? "1" : "0";
        ticking = false;
      });
    }

    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div
      ref={barRef}
      className="fixed top-0 left-0 z-[100] h-[2px] w-full origin-left pointer-events-none"
      style={{
        transform: "scaleX(0)",
        opacity: 0,
        background:
          "linear-gradient(90deg, var(--color-blue), var(--color-violet), var(--color-cyan))",
        boxShadow: "0 0 8px var(--color-violet-dim), 0 0 2px var(--color-cyan-dim)",
        willChange: "transform",
      }}
    />
  );
}
