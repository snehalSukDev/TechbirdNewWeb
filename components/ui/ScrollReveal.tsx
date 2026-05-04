"use client";

import { useEffect, useRef } from "react";

type Direction = "up" | "down" | "left" | "right" | "scale" | "blur";

type ScrollRevealProps = {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  direction?: Direction;
  duration?: number;
};

const initialStates: Record<Direction, Record<string, number | string>> = {
  up: { opacity: 0, y: 40 },
  down: { opacity: 0, y: -40 },
  left: { opacity: 0, x: -48 },
  right: { opacity: 0, x: 48 },
  scale: { opacity: 0, scale: 0.88 },
  blur: { opacity: 0, filter: "blur(10px)" },
};

const targetStates: Record<Direction, Record<string, number | string>> = {
  up: { opacity: 1, y: 0 },
  down: { opacity: 1, y: 0 },
  left: { opacity: 1, x: 0 },
  right: { opacity: 1, x: 0 },
  scale: { opacity: 1, scale: 1 },
  blur: { opacity: 1, filter: "blur(0px)" },
};

export function ScrollReveal({
  children,
  className = "",
  delay = 0,
  direction = "up",
  duration = 0.8,
}: ScrollRevealProps) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      el.style.opacity = "1";
      el.style.transform = "none";
      el.style.filter = "none";
      return;
    }

    let gsapInstance: typeof import("gsap") | null = null;

    async function animate() {
      try {
        gsapInstance = await import("gsap");
        const { ScrollTrigger } = await import("gsap/ScrollTrigger");
        gsapInstance.gsap.registerPlugin(ScrollTrigger);

        gsapInstance.gsap.fromTo(el, initialStates[direction], {
          ...targetStates[direction],
          duration,
          delay,
          ease:
            direction === "scale"
              ? "back.out(1.4)"
              : direction === "blur"
                ? "power2.out"
                : "power3.out",
          scrollTrigger: {
            trigger: el,
            start: "top 88%",
            once: true,
          },
        });
      } catch {
        if (el) {
          el.style.opacity = "1";
          el.style.transform = "none";
          el.style.filter = "none";
        }
      }
    }

    animate();
  }, [delay, direction, duration]);

  return (
    <div ref={ref} className={className} style={{ opacity: 0 }}>
      {children}
    </div>
  );
}
