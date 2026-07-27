export default function SectionHeading({
  eyebrow,
  title,
  subtitle,
  align = "left",
  light = false,
}: {
  eyebrow?: string;
  title: string;
  subtitle?: string;
  align?: "left" | "center";
  light?: boolean;
}) {
  return (
    <div className={`max-w-2xl ${align === "center" ? "mx-auto text-center" : ""}`}>
      {eyebrow && (
        <span className={`eyebrow mb-4 ${light ? "text-white/50" : "text-[var(--accent)]"}`}>{eyebrow}</span>
      )}
      <h2 className={`h-display text-balance text-4xl lg:text-5xl ${light ? "text-white" : ""}`}>{title}</h2>
      {subtitle && (
        <p className={`mt-5 text-[15px] leading-relaxed ${light ? "text-white/50" : "text-[var(--fg-muted)]"}`}>
          {subtitle}
        </p>
      )}
    </div>
  );
}
