import type { Metadata } from "next";
import PageHeader from "@/components/PageHeader";
import ProjectCard from "@/components/ProjectCard";
import { profile, projects } from "@/data/portfolio";

export const metadata: Metadata = {
  title: "Projects",
  description: `Projects by ${profile.name} — Flutter apps, SaaS platforms, and AI-based solutions.`,
};

export default function ProjectsPage() {
  return (
    <div className="container-main py-12 sm:py-16 lg:py-20">
      <PageHeader
        title="Projects"
        description="A selection of applications and platforms I've built and contributed to."
      />
      <div className="grid gap-6 md:grid-cols-2 md:gap-8 xl:grid-cols-3">
        {projects.map((project, index) => (
          <ProjectCard
            key={project.id}
            project={project}
            index={index}
            delay={index * 0.1}
          />
        ))}
      </div>
    </div>
  );
}
