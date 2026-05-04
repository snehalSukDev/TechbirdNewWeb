import Link from "next/link";
import { ChevronRight } from "lucide-react";

type Breadcrumb = {
  name: string;
  href: string;
};

export function BreadcrumbNav({ items }: { items: Breadcrumb[] }) {
  return (
    <nav aria-label="Breadcrumb" className="container-wide py-4">
      <ol className="flex items-center gap-1 text-sm">
        {items.map((item, i) => (
          <li key={item.href} className="flex items-center gap-1">
            {i > 0 && <ChevronRight className="h-3.5 w-3.5 text-subtle" />}
            {i === items.length - 1 ? (
              <span className="text-muted">{item.name}</span>
            ) : (
              <Link href={item.href} className="text-subtle hover:text-muted transition-colors">
                {item.name}
              </Link>
            )}
          </li>
        ))}
      </ol>
    </nav>
  );
}
