import ScrollReveal from "@/components/ScrollReveal";
import type { SkillCategory } from "@/data/portfolio";

interface SkillGroupProps {
  category: SkillCategory;
  delay?: number;
}

export default function SkillGroup({ category, delay = 0 }: SkillGroupProps) {
  return (
    <ScrollReveal delay={delay}>
      <div className="card-surface h-full p-6 sm:p-8">
        <h3 className="font-[family-name:var(--font-plus-jakarta)] text-lg font-bold text-foreground">
          {category.title}
        </h3>
        <div className="mt-4 flex flex-wrap gap-2">
          {category.skills.map((skill) => (
            <span
              key={skill}
              className="rounded-lg border border-border bg-background px-3 py-1.5 font-mono text-sm text-muted transition-colors hover:border-accent/50 hover:text-accent"
            >
              {skill}
            </span>
          ))}
        </div>
      </div>
    </ScrollReveal>
  );
}
