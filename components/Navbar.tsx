"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { Menu, X } from "lucide-react";
import WordmarkLogo from "@/components/WordmarkLogo";
import { navLinks } from "@/data/portfolio";

export default function Navbar() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-border/60 bg-background/80 backdrop-blur-xl">
      <nav className="container-main flex h-16 items-center justify-between">
        <WordmarkLogo
          variant="compact"
          asLink
          onClick={() => setMobileOpen(false)}
        />

        <ul className="hidden items-center gap-0.5 lg:flex">
          {navLinks.map(({ href, label }) => {
            const isActive =
              href === "/" ? pathname === "/" : pathname.startsWith(href);
            return (
              <li key={href}>
                <Link
                  href={href}
                  className={`relative rounded-lg px-2.5 py-2 text-sm font-medium transition-colors lg:px-3 ${
                    isActive
                      ? "text-accent"
                      : "text-muted hover:text-foreground"
                  }`}
                >
                  {label}
                  {isActive && (
                    <span className="absolute bottom-0 left-2.5 right-2.5 h-0.5 rounded-full bg-accent lg:left-3 lg:right-3" />
                  )}
                </Link>
              </li>
            );
          })}
        </ul>

        <Link
          href="/contact"
          className="btn-primary hidden text-sm lg:inline-flex"
        >
          Hire Me
        </Link>

        <button
          type="button"
          className="inline-flex items-center justify-center rounded-lg p-2.5 text-muted transition-colors hover:bg-surface hover:text-foreground lg:hidden"
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-label={mobileOpen ? "Close menu" : "Open menu"}
          aria-expanded={mobileOpen}
        >
          {mobileOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
      </nav>

      {mobileOpen && (
        <div className="border-t border-border bg-background lg:hidden">
          <ul className="container-main flex flex-col gap-1 py-4">
            {navLinks.map(({ href, label }) => {
              const isActive =
                href === "/" ? pathname === "/" : pathname.startsWith(href);
              return (
                <li key={href}>
                  <Link
                    href={href}
                    className={`block min-h-11 rounded-lg px-3 py-3 text-sm font-medium transition-colors ${
                      isActive
                        ? "bg-accent-muted text-accent"
                        : "text-muted hover:bg-surface hover:text-foreground"
                    }`}
                    onClick={() => setMobileOpen(false)}
                  >
                    {label}
                  </Link>
                </li>
              );
            })}
            <li className="pt-2">
              <Link
                href="/contact"
                className="btn-primary min-h-11 w-full text-sm"
                onClick={() => setMobileOpen(false)}
              >
                Hire Me
              </Link>
            </li>
          </ul>
        </div>
      )}
    </header>
  );
}
