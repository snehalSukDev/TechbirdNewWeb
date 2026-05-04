"use client";

import { useEffect, useRef } from "react";

type TextRevealProps = {
  children: string;
  as?: "h1" | "h2" | "h3" | "p" | "span";
  className?: string;
  delay?: number;
  stagger?: number;
  splitBy?: "chars" | "words" | "lines";
};

export function TextReveal({
  children,
  as: Tag = "h1",
  className = "",
  delay = 0,
  stagger = 0.03,
  splitBy = "chars",
}: TextRevealProps) {
  const containerRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      el.style.opacity = "1";
      return;
    }

    let cleanup: (() => void) | undefined;

    async function animate() {
      try {
        const { gsap } = await import("gsap");
        const { ScrollTrigger } = await import("gsap/ScrollTrigger");
        gsap.registerPlugin(ScrollTrigger);

        const text = el!.textContent || "";
        let units: string[];

        if (splitBy === "chars") {
          units = text.split("");
        } else if (splitBy === "words") {
          units = text.split(/(\s+)/);
        } else {
          units = [text];
        }

        el!.innerHTML = units
          .map((unit) => {
            if (unit === " " || /^\s+$/.test(unit)) {
              return `<span class="inline-block">&nbsp;</span>`;
            }
            if (splitBy === "chars") {
              return `<span class="inline-block translate-y-[110%] opacity-0" style="will-change:transform,opacity">${unit}</span>`;
            }
            return `<span class="inline-block translate-y-[40px] opacity-0" style="will-change:transform,opacity">${unit}</span>`;
          })
          .join("");

        el!.style.opacity = "1";

        const spans = el!.querySelectorAll(
          "span:not(:has(> *))"
        ) as NodeListOf<HTMLElement>;
        const animatable = Array.from(spans).filter(
          (s) => s.textContent?.trim() !== ""
        );

        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: el,
            start: "top 85%",
            once: true,
          },
        });

        tl.to(animatable, {
          y: 0,
          opacity: 1,
          duration: 0.6,
          stagger: stagger,
          delay: delay,
          ease: "power3.out",
        });

        cleanup = () => {
          tl.kill();
          ScrollTrigger.getAll().forEach((st) => {
            if (st.trigger === el) st.kill();
          });
        };
      } catch {
        if (el) {
          el.style.opacity = "1";
          el.innerHTML = children;
        }
      }
    }

    animate();
    return () => cleanup?.();
  }, [children, delay, stagger, splitBy]);

  return (
    <Tag
      ref={containerRef as React.RefObject<HTMLHeadingElement>}
      className={`overflow-hidden ${className}`}
      style={{ opacity: 0 }}
    >
      {children}
    </Tag>
  );
}
