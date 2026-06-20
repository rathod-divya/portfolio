import Link from "next/link";
import { Mail } from "lucide-react";
import WordmarkLogo from "@/components/WordmarkLogo";
import { GitHubIcon, LinkedInIcon } from "@/components/SocialIcons";
import { footerLinks, profile } from "@/data/portfolio";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="mt-auto border-t border-border bg-surface/50">
      <div className="container-main py-12">
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          <div>
            <WordmarkLogo variant="default" showTagline asLink />
          </div>

          <div>
            <p className="mb-3 text-sm font-semibold uppercase tracking-wider text-muted">
              Quick Links
            </p>
            <ul className="grid grid-cols-2 gap-2">
              {footerLinks.map(({ href, label }) => (
                <li key={href}>
                  <Link
                    href={href}
                    className="text-sm text-muted transition-colors hover:text-accent"
                  >
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="mb-3 text-sm font-semibold uppercase tracking-wider text-muted">
              Connect
            </p>
            <div className="flex items-center gap-3">
              <a
                href={`mailto:${profile.email}`}
                className="flex h-10 w-10 items-center justify-center rounded-full border border-border text-muted transition-colors hover:border-accent hover:text-accent"
                aria-label="Email"
              >
                <Mail size={18} />
              </a>
              {profile.github ? (
                <a
                  href={profile.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-border text-muted transition-colors hover:border-accent hover:text-accent"
                  aria-label="GitHub"
                >
                  <GitHubIcon size={18} />
                </a>
              ) : (
                <span
                  className="flex h-10 w-10 cursor-not-allowed items-center justify-center rounded-full border border-border/50 text-muted/40"
                  title="Add GitHub link in data/portfolio.ts"
                >
                  <GitHubIcon size={18} />
                </span>
              )}
              {profile.linkedin ? (
                <a
                  href={profile.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-border text-muted transition-colors hover:border-accent hover:text-accent"
                  aria-label="LinkedIn"
                >
                  <LinkedInIcon size={18} />
                </a>
              ) : (
                <span
                  className="flex h-10 w-10 cursor-not-allowed items-center justify-center rounded-full border border-border/50 text-muted/40"
                  title="Add LinkedIn link in data/portfolio.ts"
                >
                  <LinkedInIcon size={18} />
                </span>
              )}
            </div>
            <p className="mt-3 text-sm text-muted">{profile.email}</p>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-center justify-between gap-2 border-t border-border pt-6 text-sm text-muted sm:flex-row">
          <p>&copy; {year} {profile.name}. All rights reserved.</p>
          <p>Built with Next.js &amp; Tailwind CSS</p>
        </div>
      </div>
    </footer>
  );
}
