import Link from "next/link";
import { profile } from "@/data/portfolio";

interface WordmarkLogoProps {
  variant?: "compact" | "default";
  showTagline?: boolean;
  asLink?: boolean;
  className?: string;
  onClick?: () => void;
}

function MonogramBadge({ size = "md" }: { size?: "sm" | "md" }) {
  const sizeClasses =
    size === "sm"
      ? "h-8 w-8 text-[10px] rounded-lg"
      : "h-9 w-9 text-[11px] rounded-lg sm:h-10 sm:w-10 sm:text-xs sm:rounded-xl";

  return (
    <span
      className={`wordmark-badge flex shrink-0 items-center justify-center border border-accent/30 bg-surface font-[family-name:var(--font-plus-jakarta)] font-bold ${sizeClasses}`}
      aria-hidden="true"
    >
      <span className="gradient-text">{profile.initials}</span>
    </span>
  );
}

function WordmarkContent({
  variant,
  showTagline,
}: {
  variant: "compact" | "default";
  showTagline?: boolean;
}) {
  const [firstName, lastName] = profile.name.split(" ");

  if (variant === "compact") {
    return (
      <span className="group/logo flex min-w-0 items-center gap-2.5">
        <MonogramBadge size="sm" />
        <span className="flex min-w-0 items-baseline gap-1 sm:gap-1.5">
          <span className="truncate font-[family-name:var(--font-plus-jakarta)] text-base font-bold tracking-tight text-foreground transition-colors group-hover/logo:text-accent sm:text-lg">
            {firstName}
          </span>
          <span className="hidden truncate font-[family-name:var(--font-plus-jakarta)] text-sm font-medium text-muted transition-colors group-hover/logo:text-accent/80 sm:inline">
            {lastName}
          </span>
        </span>
      </span>
    );
  }

  return (
    <span className="group/logo flex items-start gap-3">
      <MonogramBadge size="md" />
      <span className="flex flex-col">
        <span className="font-[family-name:var(--font-plus-jakarta)] text-lg font-bold leading-tight tracking-tight text-foreground transition-colors group-hover/logo:text-accent sm:text-xl">
          {firstName}
        </span>
        <span className="font-[family-name:var(--font-plus-jakarta)] text-sm font-medium text-muted transition-colors group-hover/logo:text-accent/80 sm:text-base">
          {lastName}
        </span>
        {showTagline && (
          <span className="mt-2 text-sm text-muted">{profile.tagline}</span>
        )}
      </span>
    </span>
  );
}

export default function WordmarkLogo({
  variant = "default",
  showTagline = false,
  asLink = false,
  className = "",
  onClick,
}: WordmarkLogoProps) {
  const content = (
    <WordmarkContent variant={variant} showTagline={showTagline} />
  );

  if (asLink) {
    return (
      <Link
        href="/"
        onClick={onClick}
        className={`inline-flex transition-opacity hover:opacity-90 ${className}`}
        aria-label={`${profile.name} — Home`}
      >
        {content}
      </Link>
    );
  }

  return <div className={`inline-flex ${className}`}>{content}</div>;
}
