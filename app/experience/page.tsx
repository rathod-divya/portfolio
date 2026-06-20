import type { Metadata } from "next";
import PageHeader from "@/components/PageHeader";
import ExperienceTimeline from "@/components/ExperienceTimeline";
import { experience, profile } from "@/data/portfolio";

export const metadata: Metadata = {
  title: "Experience",
  description: `Professional experience of ${profile.name} — Flutter development and software support.`,
};

export default function ExperiencePage() {
  return (
    <div className="container-main py-12 sm:py-16 lg:py-20">
      <PageHeader
        title="Work Experience"
        description="My professional journey in software development and technical support."
      />
      <ExperienceTimeline items={experience} />
    </div>
  );
}
