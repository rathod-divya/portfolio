import { GraduationCap } from "lucide-react";
import ScrollReveal from "@/components/ScrollReveal";
import type { Education } from "@/data/portfolio";

interface EducationTimelineProps {
  items: Education[];
}

export default function EducationTimeline({ items }: EducationTimelineProps) {
  return (
    <div className="relative space-y-6">
      <div className="absolute left-[19px] top-2 hidden h-[calc(100%-1rem)] w-px bg-border md:block" />

      {items.map((item, index) => (
        <ScrollReveal key={item.id} delay={index * 0.1}>
          <article className="relative md:pl-14">
            <div className="absolute left-0 top-1 hidden h-10 w-10 items-center justify-center rounded-full border border-accent/30 bg-surface md:flex">
              <GraduationCap size={18} className="text-accent" />
            </div>

            <div className="card-surface p-6 sm:p-8">
              <div className="flex flex-col gap-2 sm:flex-row sm:items-start sm:justify-between">
                <div>
                  <h3 className="font-[family-name:var(--font-plus-jakarta)] text-xl font-bold text-foreground">
                    {item.degree}
                  </h3>
                  <p className="mt-1 text-muted">{item.institution}</p>
                </div>
                <div className="flex flex-col items-start gap-1 sm:items-end">
                  <span className="inline-flex rounded-full border border-border bg-background px-3 py-1 text-sm font-mono text-muted">
                    {item.period}
                  </span>
                  {item.detail && (
                    <span className="text-sm font-semibold text-accent">
                      {item.detail}
                    </span>
                  )}
                </div>
              </div>
            </div>
          </article>
        </ScrollReveal>
      ))}
    </div>
  );
}
