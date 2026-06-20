import { profile } from "@/data/portfolio";

interface MonogramIconProps {
  size: number;
}

export function MonogramIcon({ size }: MonogramIconProps) {
  const borderRadius = Math.round(size * 0.25);
  const fontSize = Math.round(size * 0.4);
  const borderWidth = Math.max(2, Math.round(size * 0.06));

  return (
    <div
      style={{
        width: size,
        height: size,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        background: "#111827",
        border: `${borderWidth}px solid rgba(6, 182, 212, 0.4)`,
        borderRadius,
      }}
    >
      <div
        style={{
          fontSize,
          fontWeight: 700,
          fontFamily: "system-ui, sans-serif",
          background: "linear-gradient(135deg, #8b5cf6, #06b6d4)",
          backgroundClip: "text",
          color: "transparent",
          letterSpacing: "-0.02em",
        }}
      >
        {profile.initials}
      </div>
    </div>
  );
}
