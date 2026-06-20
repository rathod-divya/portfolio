import { ExternalLink } from "lucide-react";
import ScrollReveal from "@/components/ScrollReveal";
import { GitHubIcon } from "@/components/SocialIcons";
import type { Project } from "@/data/portfolio";

interface ProjectCardProps {
  project: Project;
  index: number;
  delay?: number;
}

export default function ProjectCard({
  project,
  index,
  delay = 0,
}: ProjectCardProps) {
  const gradients = [
    "from-violet-500/20 to-cyan-500/20",
    "from-cyan-500/20 to-blue-500/20",
    "from-purple-500/20 to-pink-500/20",
  ];

  return (
    <ScrollReveal delay={delay}>
      <article className="card-surface flex h-full flex-col overflow-hidden">
        <div
          className={`flex h-40 items-center justify-center bg-gradient-to-br ${gradients[index % gradients.length]}`}
        >
          <span className="font-[family-name:var(--font-plus-jakarta)] text-4xl font-bold text-foreground/20">
            0{index + 1}
          </span>
        </div>

        <div className="flex flex-1 flex-col p-6 sm:p-8">
          <h3 className="font-[family-name:var(--font-plus-jakarta)] text-xl font-bold text-foreground">
            {project.title}
          </h3>
          <p className="mt-3 flex-1 text-sm leading-relaxed text-muted sm:text-base">
            {project.description}
          </p>

          <div className="mt-4 flex flex-wrap gap-2">
            {project.tags.map((tag) => (
              <span
                key={tag}
                className="rounded-full border border-border bg-background px-3 py-1 font-mono text-xs text-muted"
              >
                {tag}
              </span>
            ))}
          </div>

          <div className="mt-6 flex flex-wrap gap-3">
            {project.liveUrl ? (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary text-sm"
              >
                Live Demo
                <ExternalLink size={16} />
              </a>
            ) : (
              <span className="inline-flex items-center gap-2 rounded-full border border-border/60 px-4 py-2 text-sm text-muted/60">
                Demo — Coming soon
              </span>
            )}
            {project.repoUrl ? (
              <a
                href={project.repoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-secondary text-sm"
              >
                <GitHubIcon size={16} />
                Source Code
              </a>
            ) : (
              <span className="inline-flex items-center gap-2 rounded-full border border-border/60 px-4 py-2 text-sm text-muted/60">
                <GitHubIcon size={16} />
                Repo — Coming soon
              </span>
            )}
          </div>
        </div>
      </article>
    </ScrollReveal>
  );
}
