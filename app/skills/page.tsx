import type { Metadata } from "next";
import PageHeader from "@/components/PageHeader";
import SkillGroup from "@/components/SkillGroup";
import { profile, skillCategories } from "@/data/portfolio";

export const metadata: Metadata = {
  title: "Skills",
  description: `Technical skills of ${profile.name} — Flutter, AWS, Linux, REST APIs, and more.`,
};

export default function SkillsPage() {
  return (
    <div className="container-main py-12 sm:py-16 lg:py-20">
      <PageHeader
        title="Technical Skills"
        description="Technologies and tools I work with across development, cloud, and support."
      />
      <div className="grid gap-6 md:grid-cols-2">
        {skillCategories.map((category, index) => (
          <SkillGroup
            key={category.id}
            category={category}
            delay={index * 0.08}
          />
        ))}
      </div>
    </div>
  );
}
