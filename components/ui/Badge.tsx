type BadgeProps = {
  children: React.ReactNode;
  variant?: "blue" | "cyan" | "amber" | "green" | "violet" | "ai" | "default";
  className?: string;
};

const variants = {
  blue: "bg-blue-dim text-blue",
  cyan: "bg-cyan-dim text-cyan",
  amber: "bg-amber-dim text-amber",
  green: "bg-green-dim text-green",
  violet: "bg-violet-dim text-violet",
  ai: "bg-gradient-to-r from-blue-dim via-violet-dim to-cyan-dim text-violet border border-violet/20",
  default: "bg-surface-2 text-muted",
};

export function Badge({ children, variant = "default", className = "" }: BadgeProps) {
  return (
    <span
      className={`inline-flex items-center rounded-md px-2.5 py-1 text-xs font-medium font-mono tracking-wide ${variants[variant]} ${className}`}
    >
      {children}
    </span>
  );
}
