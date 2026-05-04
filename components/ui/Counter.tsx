"use client";

import { useEffect, useRef, useState } from "react";

type CounterProps = {
  value: string; // e.g. "200+", "99.9%", "8"
  className?: string;
  duration?: number;
};

function parseValue(val: string): { num: number; prefix: string; suffix: string; decimals: number } {
  const match = val.match(/^([^\d]*)([\d.]+)(.*)$/);
  if (!match) return { num: 0, prefix: "", suffix: val, decimals: 0 };
  const numStr = match[2];
  const decimals = numStr.includes(".") ? numStr.split(".")[1].length : 0;
  return {
    prefix: match[1],
    num: parseFloat(numStr),
    suffix: match[3],
    decimals,
  };
}

export function Counter({ value, className = "", duration = 2 }: CounterProps) {
  const ref = useRef<HTMLSpanElement>(null);
  const [display, setDisplay] = useState("0");
  const { num, prefix, suffix, decimals } = parseValue(value);
  const hasStarted = useRef(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setDisplay(value);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting && !hasStarted.current) {
          hasStarted.current = true;
          animateCount();
          observer.disconnect();
        }
      },
      { threshold: 0.3 }
    );
    observer.observe(el);

    function animateCount() {
      const start = performance.now();
      const durationMs = duration * 1000;

      function tick(now: number) {
        const elapsed = now - start;
        const progress = Math.min(elapsed / durationMs, 1);
        // Ease out cubic
        const eased = 1 - Math.pow(1 - progress, 3);
        const current = eased * num;
        setDisplay(`${prefix}${current.toFixed(decimals)}${suffix}`);
        if (progress < 1) requestAnimationFrame(tick);
      }

      requestAnimationFrame(tick);
    }

    return () => observer.disconnect();
  }, [value, num, prefix, suffix, decimals, duration]);

  return (
    <span ref={ref} className={className}>
      {display}
    </span>
  );
}
