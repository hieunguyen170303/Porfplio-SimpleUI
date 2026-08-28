export function TechBadge({ label }) {
  return (
    <span className="inline-flex items-center rounded-full border border-accentSoft bg-accentSoft/40 px-2.5 py-0.5 text-xs font-medium text-accent dark:border-accent/30 dark:bg-accent/10 dark:text-accent">
      {label}
    </span>
  );
}
