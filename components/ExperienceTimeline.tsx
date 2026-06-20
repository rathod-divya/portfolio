import { Briefcase } from "lucide-react";
import ScrollReveal from "@/components/ScrollReveal";
import type { Experience } from "@/data/portfolio";

interface ExperienceTimelineProps {
  items: Experience[];
}

export default function ExperienceTimeline({ items }: ExperienceTimelineProps) {
  return (
    <div className="relative space-y-8">
      <div className="absolute left-[19px] top-2 hidden h-[calc(100%-1rem)] w-px bg-border md:block" />

      {items.map((item, index) => (
        <ScrollReveal key={item.id} delay={index * 0.1}>
          <article className="relative md:pl-14">
            <div className="absolute left-0 top-1 hidden h-10 w-10 items-center justify-center rounded-full border border-accent/30 bg-surface md:flex">
              <Briefcase size={18} className="text-accent" />
            </div>

            <div className="card-surface p-6 sm:p-8">
              <div className="flex flex-col gap-2 sm:flex-row sm:items-start sm:justify-between">
                <div>
                  <h3 className="font-[family-name:var(--font-plus-jakarta)] text-xl font-bold text-foreground">
                    {item.role}
                  </h3>
                  <p className="mt-1 text-accent">{item.company}</p>
                </div>
                <span className="inline-flex w-fit rounded-full border border-border bg-background px-3 py-1 text-sm font-mono text-muted">
                  {item.period}
                </span>
              </div>

              <ul className="mt-5 space-y-3">
                {item.highlights.map((highlight) => (
                  <li
                    key={highlight}
                    className="flex gap-3 text-sm leading-relaxed text-muted sm:text-base"
                  >
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
                    {highlight}
                  </li>
                ))}
              </ul>
            </div>
          </article>
        </ScrollReveal>
      ))}
    </div>
  );
}
