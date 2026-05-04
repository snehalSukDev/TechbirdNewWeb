import { ScrollReveal } from "@/components/ui/ScrollReveal";
import { Counter } from "@/components/ui/Counter";

const stats = [
  { value: "200+", label: "Projects Delivered" },
  { value: "8", label: "Industries Served" },
  { value: "50+", label: "Active Clients" },
  { value: "99.9%", label: "Uptime SLA" },
];

export function StatsStrip() {
  return (
    <section className="relative border-y border-border bg-surface py-16 overflow-hidden">
      {/* Data flow line at top */}
      <div className="absolute top-0 left-0 right-0 h-px data-flow-border" />

      <div className="container-wide relative z-10">
        <div className="grid grid-cols-2 gap-8 md:grid-cols-4">
          {stats.map((stat, i) => (
            <ScrollReveal key={stat.label} delay={i * 0.1}>
              <div className="text-center group">
                <p className="font-mono text-3xl font-bold md:text-5xl">
                  <span className="gradient-text-static">
                    <Counter value={stat.value} duration={2.2} />
                  </span>
                </p>
                <div className="mx-auto mt-3 h-px w-12 bg-gradient-to-r from-transparent via-violet to-transparent opacity-40 transition-all duration-500 group-hover:opacity-100 group-hover:w-16" />
                <p className="mt-2 text-sm text-muted">{stat.label}</p>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>

      {/* Data flow line at bottom */}
      <div className="absolute bottom-0 left-0 right-0 h-px data-flow-border" />
    </section>
  );
}
