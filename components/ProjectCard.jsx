import Link from 'next/link';
import { TechBadge } from './TechBadge';

export function ProjectCard({ project }) {
  return (
    <Link
      href={`/projects/${project.slug}`}
      className="group flex flex-col overflow-hidden rounded-2xl border border-black/5 bg-white transition-shadow hover:shadow-lg dark:border-white/10 dark:bg-white/5"
    >
      <div className="aspect-video w-full overflow-hidden bg-accentSoft/40">
        {project.thumbnail_url ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={project.thumbnail_url}
            alt={project.title}
            className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
          />
        ) : (
          <div className="flex h-full items-center justify-center font-display text-2xl text-accent/60">
            {project.title.slice(0, 1)}
          </div>
        )}
      </div>

      <div className="flex flex-1 flex-col gap-3 p-5">
        <div>
          <h3 className="font-display text-lg font-semibold text-ink dark:text-white">
            {project.title}
          </h3>
          {project.role && (
            <p className="text-sm text-ink/60 dark:text-white/60">{project.role}</p>
          )}
        </div>

        <p className="line-clamp-2 flex-1 text-sm text-ink/70 dark:text-white/70">
          {project.short_description}
        </p>

        <div className="flex flex-wrap gap-1.5">
          {project.tech_stack?.map((tech) => (
            <TechBadge key={tech} label={tech} />
          ))}
        </div>
      </div>
    </Link>
  );
}
