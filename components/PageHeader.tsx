import Link from "next/link";
import { ChevronRight } from "lucide-react";
import ScrollReveal from "@/components/ScrollReveal";

interface PageHeaderProps {
  title: string;
  description: string;
  breadcrumb?: string;
}

export default function PageHeader({
  title,
  description,
  breadcrumb,
}: PageHeaderProps) {
  return (
    <ScrollReveal className="mb-12">
      <nav
        className="mb-4 flex items-center gap-1 text-sm text-muted"
        aria-label="Breadcrumb"
      >
        <Link href="/" className="transition-colors hover:text-accent">
          Home
        </Link>
        <ChevronRight size={14} />
        <span className="text-foreground">{breadcrumb ?? title}</span>
      </nav>
      <h1 className="font-[family-name:var(--font-plus-jakarta)] text-2xl font-bold tracking-tight text-foreground sm:text-3xl lg:text-4xl">
        {title}
      </h1>
      <p className="mt-3 max-w-2xl text-base leading-relaxed text-muted sm:text-lg">
        {description}
      </p>
    </ScrollReveal>
  );
}
