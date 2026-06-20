import type { Metadata } from "next";
import Image from "next/image";
import PageHeader from "@/components/PageHeader";
import ScrollReveal from "@/components/ScrollReveal";
import { aboutFocus, introduction, profile } from "@/data/portfolio";
import { MapPin, Mail, Phone } from "lucide-react";

export const metadata: Metadata = {
  title: "About",
  description: `Learn more about ${profile.name} — Flutter developer and cloud enthusiast based in Ahmedabad.`,
};

export default function AboutPage() {
  return (
    <div className="container-main py-12 sm:py-16 lg:py-20">
      <PageHeader
        title="About Me"
        description="Get to know my background, skills, and career aspirations."
      />

      <div className="grid gap-8 lg:grid-cols-5 lg:gap-12">
        <div className="lg:col-span-2">
          <ScrollReveal delay={0.1}>
            <div className="card-surface mx-auto max-w-sm overflow-hidden p-6 text-center sm:p-8 lg:mx-0">
              <div className="mx-auto flex h-36 w-36 items-center justify-center rounded-full border-2 border-accent/30 bg-background sm:h-40 sm:w-40">
                {profile.photo ? (
                  <Image
                    src={profile.photo}
                    alt={profile.name}
                    width={160}
                    height={160}
                    className="h-full w-full rounded-full object-cover"
                  />
                ) : (
                  <span className="font-[family-name:var(--font-plus-jakarta)] text-4xl font-bold gradient-text sm:text-5xl">
                    {profile.initials}
                  </span>
                )}
              </div>
              <h2 className="mt-6 font-[family-name:var(--font-plus-jakarta)] text-xl font-bold text-foreground">
                {profile.name}
              </h2>
              <p className="mt-1 text-accent">{profile.tagline}</p>

              <ul className="mt-6 space-y-3 text-left text-sm text-muted">
                <li className="flex items-center gap-3">
                  <MapPin size={16} className="shrink-0 text-accent" />
                  {profile.location}
                </li>
                <li className="flex items-center gap-3">
                  <Mail size={16} className="shrink-0 text-accent" />
                  <a
                    href={`mailto:${profile.email}`}
                    className="break-all transition-colors hover:text-accent"
                  >
                    {profile.email}
                  </a>
                </li>
                <li className="flex items-center gap-3">
                  <Phone size={16} className="shrink-0 text-accent" />
                  <a
                    href={`tel:${profile.phone.replace(/\s/g, "")}`}
                    className="transition-colors hover:text-accent"
                  >
                    {profile.phone}
                  </a>
                </li>
              </ul>
            </div>
          </ScrollReveal>
        </div>

        <div className="lg:col-span-3">
          <ScrollReveal delay={0.15}>
            <div className="card-surface p-6 sm:p-8">
              <h2 className="font-[family-name:var(--font-plus-jakarta)] text-xl font-bold text-foreground">
                Introduction
              </h2>
              <p className="mt-4 text-base leading-relaxed text-muted">
                {introduction}
              </p>
            </div>
          </ScrollReveal>

          <ScrollReveal delay={0.2}>
            <div className="card-surface mt-6 p-6 sm:p-8">
              <h2 className="font-[family-name:var(--font-plus-jakarta)] text-xl font-bold text-foreground">
                Career Focus
              </h2>
              <ul className="mt-4 space-y-3">
                {aboutFocus.map((item) => (
                  <li
                    key={item}
                    className="flex gap-3 text-sm leading-relaxed text-muted sm:text-base"
                  >
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </ScrollReveal>
        </div>
      </div>
    </div>
  );
}
