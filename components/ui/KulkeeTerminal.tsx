"use client";

import { useEffect, useRef, useState } from "react";

const DEMO_LINES = [
  { role: "user", text: "What is the HSN code for packaged software?" },
  {
    role: "kulkee",
    text: "Under GST, packaged software is classified under HSN 8523 and attracts 18% GST. However, if it's downloadable/electronic, it falls under SAC 997331. Ref: Notification 1/2017-CT(Rate), S.No. 452.",
    cite: "CBIC Circular 78/52/2018",
  },
  { role: "user", text: "Is there a GST exemption for software exported as a service?" },
  {
    role: "kulkee",
    text: "Yes. Export of IT services is zero-rated under Section 16 of IGST Act, 2017, provided payment is received in convertible foreign exchange and it qualifies as 'export of service' under the Place of Supply rules.",
    cite: "IGST Act, Section 16(1)(a)",
  },
];

export function KulkeeTerminal() {
  const [lines, setLines] = useState<typeof DEMO_LINES>([]);
  const [typing, setTyping] = useState(false);
  const [currentText, setCurrentText] = useState("");
  const [phase, setPhase] = useState(0); // which line we're on
  const [charIdx, setCharIdx] = useState(0);
  const containerRef = useRef<HTMLDivElement>(null);
  const hasStarted = useRef(false);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !hasStarted.current) {
          hasStarted.current = true;
          observer.disconnect();
          // Start with a delay
          setTimeout(() => setTyping(true), 600);
        }
      },
      { threshold: 0.4 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!typing) return;
    if (phase >= DEMO_LINES.length) {
      setTyping(false);
      return;
    }

    const line = DEMO_LINES[phase];
    const fullText = line.text;

    if (charIdx < fullText.length) {
      const speed = line.role === "kulkee" ? 14 : 28;
      const t = setTimeout(() => {
        setCurrentText(fullText.slice(0, charIdx + 1));
        setCharIdx((c) => c + 1);
      }, speed);
      return () => clearTimeout(t);
    } else {
      // Line complete — push to lines array, wait, then move to next
      const t = setTimeout(() => {
        setLines((prev) => [...prev, line]);
        setCurrentText("");
        setCharIdx(0);
        setPhase((p) => p + 1);
      }, line.role === "kulkee" ? 900 : 400);
      return () => clearTimeout(t);
    }
  }, [typing, phase, charIdx]);

  return (
    <div
      ref={containerRef}
      className="relative overflow-hidden rounded-2xl border border-border bg-[#0a0f1a] p-0 shadow-2xl"
      style={{ fontFamily: "var(--font-mono), monospace" }}
    >
      {/* Terminal top bar */}
      <div className="flex items-center gap-1.5 border-b border-white/10 px-4 py-3">
        <span className="h-3 w-3 rounded-full bg-red-500/70" />
        <span className="h-3 w-3 rounded-full bg-amber-500/70" />
        <span className="h-3 w-3 rounded-full bg-green-500/70" />
        <span className="ml-3 text-[11px] text-white/30">kulkee · Legal AI Terminal</span>
      </div>

      <div className="space-y-5 p-6 min-h-[420px]">
        {lines.map((line, i) => (
          <div key={i}>
            {line.role === "user" ? (
              <div className="flex items-start gap-2">
                <span className="text-[11px] text-cyan-400 mt-0.5 shrink-0">You &gt;</span>
                <p className="text-[13px] text-white/70 leading-relaxed">{line.text}</p>
              </div>
            ) : (
              <div className="rounded-lg border border-violet-500/20 bg-violet-500/5 p-3">
                <div className="flex items-center gap-2 mb-2">
                  <div className="h-1.5 w-1.5 rounded-full bg-violet-400 animate-pulse" />
                  <span className="text-[10px] font-semibold text-violet-400 tracking-widest uppercase">Kulkee</span>
                </div>
                <p className="text-[13px] text-white/80 leading-relaxed">{line.text}</p>
                {line.cite && (
                  <div className="mt-2 flex items-center gap-1.5">
                    <span className="text-[10px] text-cyan-400/60">⊕ Cited:</span>
                    <span className="text-[10px] text-cyan-400">{line.cite}</span>
                  </div>
                )}
              </div>
            )}
          </div>
        ))}

        {/* Currently typing line */}
        {typing && phase < DEMO_LINES.length && (
          <div>
            {DEMO_LINES[phase].role === "user" ? (
              <div className="flex items-start gap-2">
                <span className="text-[11px] text-cyan-400 mt-0.5 shrink-0">You &gt;</span>
                <p className="text-[13px] text-white/70 leading-relaxed">
                  {currentText}
                  <span className="ml-0.5 inline-block h-3 w-0.5 bg-cyan-400 animate-pulse" />
                </p>
              </div>
            ) : (
              <div className="rounded-lg border border-violet-500/20 bg-violet-500/5 p-3">
                <div className="flex items-center gap-2 mb-2">
                  <div className="h-1.5 w-1.5 rounded-full bg-violet-400 animate-pulse" />
                  <span className="text-[10px] font-semibold text-violet-400 tracking-widest uppercase">Kulkee</span>
                </div>
                <p className="text-[13px] text-white/80 leading-relaxed">
                  {currentText}
                  <span className="ml-0.5 inline-block h-3 w-0.5 bg-violet-400 animate-pulse" />
                </p>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
