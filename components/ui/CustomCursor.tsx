"use client";

import { useEffect, useRef } from "react";

export function CustomCursor() {
  const dotRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);
  const mouse = useRef({ x: -100, y: -100 });
  const ring = useRef({ x: -100, y: -100 });
  const rafRef = useRef<number>(0);
  const isHovering = useRef(false);

  useEffect(() => {
    // Only on non-touch desktop
    if (!window.matchMedia("(pointer: fine)").matches) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const dot = dotRef.current;
    const ringEl = ringRef.current;
    if (!dot || !ringEl) return;

    // Show cursor elements
    dot.style.opacity = "1";
    ringEl.style.opacity = "1";

    function onMouseMove(e: MouseEvent) {
      mouse.current = { x: e.clientX, y: e.clientY };
    }

    function onMouseEnterLink() {
      isHovering.current = true;
      ringEl!.style.transform = `translate(-50%, -50%) scale(1.8)`;
      ringEl!.style.borderColor = "var(--color-cyan)";
      ringEl!.style.opacity = "0.6";
    }

    function onMouseLeaveLink() {
      isHovering.current = false;
      ringEl!.style.borderColor = "var(--color-blue)";
      ringEl!.style.opacity = "0.4";
    }

    function addLinkListeners() {
      document.querySelectorAll("a, button, [data-cursor-hover]").forEach((el) => {
        el.addEventListener("mouseenter", onMouseEnterLink);
        el.addEventListener("mouseleave", onMouseLeaveLink);
      });
    }

    function lerp(a: number, b: number, t: number) {
      return a + (b - a) * t;
    }

    function animate() {
      // Dot follows instantly
      dot!.style.left = `${mouse.current.x}px`;
      dot!.style.top = `${mouse.current.y}px`;

      // Ring follows with lag
      ring.current.x = lerp(ring.current.x, mouse.current.x, 0.12);
      ring.current.y = lerp(ring.current.y, mouse.current.y, 0.12);
      ringEl!.style.left = `${ring.current.x}px`;
      ringEl!.style.top = `${ring.current.y}px`;

      if (!isHovering.current) {
        ringEl!.style.transform = "translate(-50%, -50%) scale(1)";
      }

      rafRef.current = requestAnimationFrame(animate);
    }

    addLinkListeners();
    window.addEventListener("mousemove", onMouseMove, { passive: true });
    rafRef.current = requestAnimationFrame(animate);

    // Re-add listeners when DOM changes (e.g., dynamic content)
    const mo = new MutationObserver(() => addLinkListeners());
    mo.observe(document.body, { childList: true, subtree: true });

    return () => {
      cancelAnimationFrame(rafRef.current);
      window.removeEventListener("mousemove", onMouseMove);
      mo.disconnect();
    };
  }, []);

  return (
    <>
      {/* Dot — instant follow */}
      <div
        ref={dotRef}
        aria-hidden="true"
        className="pointer-events-none fixed z-[9999] -translate-x-1/2 -translate-y-1/2"
        style={{
          opacity: 0,
          left: -100,
          top: -100,
          width: 6,
          height: 6,
          borderRadius: "50%",
          background: "var(--color-cyan)",
          mixBlendMode: "difference",
        }}
      />
      {/* Ring — lagged follow */}
      <div
        ref={ringRef}
        aria-hidden="true"
        className="pointer-events-none fixed z-[9998] -translate-x-1/2 -translate-y-1/2 transition-[border-color,opacity] duration-300"
        style={{
          opacity: 0,
          left: -100,
          top: -100,
          width: 34,
          height: 34,
          borderRadius: "50%",
          border: "1.5px solid var(--color-blue)",
          transition: "border-color 0.3s, opacity 0.3s, transform 0.3s cubic-bezier(0.16,1,0.3,1)",
        }}
      />
    </>
  );
}
