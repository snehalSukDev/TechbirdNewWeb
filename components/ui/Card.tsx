type CardProps = {
  children: React.ReactNode;
  className?: string;
  hover?: boolean;
};

export function Card({ children, className = "", hover = false }: CardProps) {
  return (
    <div
      className={`rounded-xl border border-border bg-surface p-6 ${
        hover
          ? "transition-all duration-300 hover:border-border-interactive hover:shadow-sm"
          : ""
      } ${className}`}
    >
      {children}
    </div>
  );
}
