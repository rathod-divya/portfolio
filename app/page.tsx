import Hero from "@/components/Hero";
import ScrollReveal from "@/components/ScrollReveal";
import StaggerReveal, { StaggerItem } from "@/components/StaggerReveal";
import Link from "next/link";
import { ArrowRight, Code2, Cloud, Headphones } from "lucide-react";

export default function HomePage() {
  const quickLinks = [
    {
      icon: Code2,
      title: "Projects",
      description: "Flutter apps, SaaS modules, and AI-powered solutions.",
      href: "/projects",
    },
    {
      icon: Cloud,
      title: "Skills",
      description: "Flutter, AWS, Linux, REST APIs, and networking fundamentals.",
      href: "/skills",
    },
    {
      icon: Headphones,
      title: "Experience",
      description: "Flutter development and HMS software support roles.",
      href: "/experience",
    },
  ];

  return (
    <>
      <Hero />

      <section className="border-t border-border bg-surface/30 py-12 sm:py-16 lg:py-20">
        <div className="container-main">
          <ScrollReveal className="mb-10 text-center">
            <h2 className="font-[family-name:var(--font-plus-jakarta)] text-2xl font-bold text-foreground sm:text-3xl">
              Explore My Work
            </h2>
            <p className="mt-3 text-muted">
              Dive deeper into my projects, skills, and professional journey.
            </p>
          </ScrollReveal>

          <StaggerReveal className="grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
            {quickLinks.map(({ icon: Icon, title, description, href }) => (
              <StaggerItem key={href}>
                <Link
                  href={href}
                  className="card-surface group flex h-full flex-col p-6 sm:p-8"
                >
                  <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl border border-accent/20 bg-accent-muted">
                    <Icon size={22} className="text-accent" />
                  </div>
                  <h3 className="font-[family-name:var(--font-plus-jakarta)] text-lg font-bold text-foreground transition-colors group-hover:text-accent">
                    {title}
                  </h3>
                  <p className="mt-2 flex-1 text-sm leading-relaxed text-muted">
                    {description}
                  </p>
                  <span className="mt-4 inline-flex items-center gap-1 text-sm font-medium text-accent">
                    Learn more
                    <ArrowRight
                      size={16}
                      className="transition-transform group-hover:translate-x-1"
                    />
                  </span>
                </Link>
              </StaggerItem>
            ))}
          </StaggerReveal>
        </div>
      </section>
    </>
  );
}
