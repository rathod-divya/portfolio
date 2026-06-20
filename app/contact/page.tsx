import type { Metadata } from "next";
import PageHeader from "@/components/PageHeader";
import ScrollReveal from "@/components/ScrollReveal";
import ContactForm from "@/components/ContactForm";
import { profile } from "@/data/portfolio";
import { Mail, Phone, MapPin } from "lucide-react";
import { GitHubIcon, LinkedInIcon } from "@/components/SocialIcons";

export const metadata: Metadata = {
  title: "Contact",
  description: `Get in touch with ${profile.name} — email, phone, and contact form.`,
};

const contactInfo = [
  {
    icon: Mail,
    label: "Email",
    value: profile.email,
    href: `mailto:${profile.email}`,
  },
  {
    icon: Phone,
    label: "Phone",
    value: profile.phone,
    href: `tel:${profile.phone.replace(/\s/g, "")}`,
  },
  {
    icon: MapPin,
    label: "Location",
    value: profile.location,
    href: null,
  },
];

export default function ContactPage() {
  return (
    <div className="container-main py-12 sm:py-16 lg:py-20">
      <PageHeader
        title="Contact Me"
        description="Have a project in mind or want to discuss an opportunity? I'd love to hear from you."
      />

      <div className="grid gap-8 lg:grid-cols-5">
        <div className="space-y-4 lg:col-span-2">
          {contactInfo.map(({ icon: Icon, label, value, href }, index) => (
            <ScrollReveal key={label} delay={index * 0.1}>
              <div className="card-surface flex items-start gap-4 p-6">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-accent/20 bg-accent-muted">
                  <Icon size={20} className="text-accent" />
                </div>
                <div className="min-w-0">
                  <p className="text-sm font-medium text-muted">{label}</p>
                  {href ? (
                    <a
                      href={href}
                      className="mt-1 block break-all font-medium text-foreground transition-colors hover:text-accent"
                    >
                      {value}
                    </a>
                  ) : (
                    <p className="mt-1 font-medium text-foreground">{value}</p>
                  )}
                </div>
              </div>
            </ScrollReveal>
          ))}

          <ScrollReveal delay={0.3}>
            <div className="card-surface p-6">
              <p className="text-sm font-medium text-muted">Social Profiles</p>
              <div className="mt-4 flex gap-3">
                {profile.github ? (
                  <a
                    href={profile.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex h-11 w-11 items-center justify-center rounded-xl border border-border text-muted transition-colors hover:border-accent hover:text-accent"
                    aria-label="GitHub"
                  >
                    <GitHubIcon size={20} />
                  </a>
                ) : (
                  <span
                    className="flex h-11 w-11 cursor-not-allowed items-center justify-center rounded-xl border border-border/50 text-muted/40"
                    title="Add GitHub link in data/portfolio.ts"
                  >
                    <GitHubIcon size={20} />
                  </span>
                )}
                {profile.linkedin ? (
                  <a
                    href={profile.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex h-11 w-11 items-center justify-center rounded-xl border border-border text-muted transition-colors hover:border-accent hover:text-accent"
                    aria-label="LinkedIn"
                  >
                    <LinkedInIcon size={20} />
                  </a>
                ) : (
                  <span
                    className="flex h-11 w-11 cursor-not-allowed items-center justify-center rounded-xl border border-border/50 text-muted/40"
                    title="Add LinkedIn link in data/portfolio.ts"
                  >
                    <LinkedInIcon size={20} />
                  </span>
                )}
              </div>
            </div>
          </ScrollReveal>
        </div>

        <div className="lg:col-span-3">
          <ScrollReveal delay={0.15}>
            <ContactForm />
          </ScrollReveal>
        </div>
      </div>
    </div>
  );
}
