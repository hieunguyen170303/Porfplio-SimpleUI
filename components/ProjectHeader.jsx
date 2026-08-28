import { useEffect, useState } from 'react';
import { useTranslation } from 'next-i18next';
import { getProjectBySlug } from '../services/projectService';
import { useProjectViews } from '../hooks/useProjectViews';
import { TechBadge } from './TechBadge';

/**
 * Drop this at the top of a case-study MDX file:
 *
 *   import { ProjectHeader } from '../../components/ProjectHeader';
 *   <ProjectHeader slug="grabfood" />
 *
 * It fetches the project's metadata (tech stack, links, role) from
 * Supabase and logs a view — the MDX body below stays pure prose.
 */
export function ProjectHeader({ slug }) {
  const { t } = useTranslation('common');
  const [project, setProject] = useState(null);

  useEffect(() => {
    let isMounted = true;
    getProjectBySlug(slug)
      .then((data) => {
        if (isMounted) setProject(data);
      })
      .catch((err) => console.error('[ProjectHeader] failed to load project', err));
    return () => {
      isMounted = false;
    };
  }, [slug]);

  useProjectViews(project?.id);

  if (!project) return null;

  return (
    <div className="not-prose mb-8 flex flex-col gap-3 rounded-2xl border border-black/5 bg-white/60 p-5 dark:border-white/10 dark:bg-white/5">
      <div className="flex flex-wrap gap-1.5">
        {project.tech_stack?.map((tech) => (
          <TechBadge key={tech} label={tech} />
        ))}
      </div>

      {project.role && <p className="text-sm text-ink/60 dark:text-white/60">{project.role}</p>}

      <div className="flex gap-4 text-sm font-medium">
        {project.demo_url && (
          <a href={project.demo_url} target="_blank" rel="noreferrer" className="text-accent hover:underline">
            {t('project.viewDemo')}
          </a>
        )}
        {project.github_url && (
          <a href={project.github_url} target="_blank" rel="noreferrer" className="text-accent hover:underline">
            {t('project.viewCode')}
          </a>
        )}
      </div>
    </div>
  );
}
