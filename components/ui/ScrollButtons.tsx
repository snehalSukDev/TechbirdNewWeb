"use client";

import React, { useState, useEffect } from "react";
import { ChevronUp, ChevronDown } from "lucide-react";

export function ScrollButtons() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 200);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const scrollUp = () => window.scrollTo({ top: 0, behavior: "smooth" });
  const scrollDown = () =>
    window.scrollTo({ top: document.body.scrollHeight, behavior: "smooth" });

  const btnStyle: React.CSSProperties = {
    background: "var(--color-surface)",
    border: "1px solid var(--color-border-interactive)",
    color: "var(--color-muted)",
    boxShadow: "0 2px 8px rgba(0,0,0,0.12)",
  };

  return (
    <div
      className="fixed bottom-6 left-6 z-[9995] flex flex-col gap-2 transition-all duration-300"
      style={{ opacity: visible ? 1 : 0, pointerEvents: visible ? "auto" : "none" }}
    >
      <button
        onClick={scrollUp}
        aria-label="Scroll to top"
        className="flex h-10 w-10 items-center justify-center rounded-full backdrop-blur-md transition-all duration-200 hover:scale-110"
        style={btnStyle}
      >
        <ChevronUp className="h-4 w-4" />
      </button>
      <button
        onClick={scrollDown}
        aria-label="Scroll to bottom"
        className="flex h-10 w-10 items-center justify-center rounded-full backdrop-blur-md transition-all duration-200 hover:scale-110"
        style={btnStyle}
      >
        <ChevronDown className="h-4 w-4" />
      </button>
    </div>
  );
}
