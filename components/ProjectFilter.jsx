export function ProjectFilter({ options, active, onChange }) {
  return (
    <div className="flex flex-wrap gap-2">
      <button
        type="button"
        onClick={() => onChange(null)}
        className={`rounded-full px-3 py-1 text-sm font-medium transition-colors ${
          active === null
            ? 'bg-ink text-white dark:bg-white dark:text-ink'
            : 'bg-black/5 text-ink/70 hover:bg-black/10 dark:bg-white/10 dark:text-white/70'
        }`}
      >
        All
      </button>
      {options.map((tech) => (
        <button
          key={tech}
          type="button"
          onClick={() => onChange(tech)}
          className={`rounded-full px-3 py-1 text-sm font-medium transition-colors ${
            active === tech
              ? 'bg-ink text-white dark:bg-white dark:text-ink'
              : 'bg-black/5 text-ink/70 hover:bg-black/10 dark:bg-white/10 dark:text-white/70'
          }`}
        >
          {tech}
        </button>
      ))}
    </div>
  );
}
