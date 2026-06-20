import type { Metadata } from "next";
import PageHeader from "@/components/PageHeader";
import EducationTimeline from "@/components/EducationTimeline";
import { education, profile } from "@/data/portfolio";

export const metadata: Metadata = {
  title: "Education",
  description: `Education background of ${profile.name} — MCA and BCA from Silver Oak University.`,
};

export default function EducationPage() {
  return (
    <div className="container-main py-12 sm:py-16 lg:py-20">
      <PageHeader
        title="Education"
        description="My academic journey in computer applications and software engineering."
      />
      <EducationTimeline items={education} />
    </div>
  );
}
