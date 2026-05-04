"use client";

type MarqueeProps = {
  children: React.ReactNode;
  speed?: number; // seconds for one loop
  direction?: "left" | "right";
  pauseOnHover?: boolean;
  className?: string;
};

export function Marquee({
  children,
  speed = 30,
  direction = "left",
  pauseOnHover = true,
  className = "",
}: MarqueeProps) {
  const animDir = direction === "left" ? "marquee-left" : "marquee-right";

  return (
    <div
      className={`group flex overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_10%,black_90%,transparent)] ${className}`}
    >
      {[0, 1].map((i) => (
        <div
          key={i}
          className={`flex shrink-0 items-center gap-4 ${
            pauseOnHover ? "group-hover:[animation-play-state:paused]" : ""
          }`}
          style={{
            animation: `${animDir} ${speed}s linear infinite`,
          }}
          aria-hidden={i === 1 ? "true" : undefined}
        >
          {children}
        </div>
      ))}
    </div>
  );
}
