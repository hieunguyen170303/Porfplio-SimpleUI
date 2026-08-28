import { useMemo, useState } from 'react';
import { serverSideTranslations } from 'next-i18next/serverSideTranslations';
import { useTranslation } from 'next-i18next';
import { Header } from '../components/Layout/Header';
import { Footer } from '../components/Layout/Footer';
import { ProjectCard } from '../components/ProjectCard';
import { ProjectFilter } from '../components/ProjectFilter';
import { getProjects } from '../services/projectService';

export default function Home({ projects }) {
  const { t } = useTranslation('common');
  const [activeTech, setActiveTech] = useState(null);

  const techOptions = useMemo(() => {
    const all = projects.flatMap((p) => p.tech_stack ?? []);
    return [...new Set(all)];
  }, [projects]);

  const filteredProjects = activeTech
    ? projects.filter((p) => p.tech_stack?.includes(activeTech))
    : projects;

  return (
    <div className="flex min-h-screen flex-col">
      <Header />

      <main className="mx-auto w-full max-w-5xl flex-1 px-6 py-16">
        <section className="mb-16">
          <h1 className="font-display text-4xl font-semibold tracking-tight text-ink dark:text-white sm:text-5xl">
            {t('hero.title')}
          </h1>
          <p className="mt-3 text-lg text-ink/70 dark:text-white/70">{t('hero.subtitle')}</p>
        </section>

        <section>
          <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <h2 className="font-display text-2xl font-semibold text-ink dark:text-white">
              {t('projects.heading')}
            </h2>
            {techOptions.length > 0 && (
              <ProjectFilter options={techOptions} active={activeTech} onChange={setActiveTech} />
            )}
          </div>

          {filteredProjects.length === 0 ? (
            <p className="text-ink/60 dark:text-white/60">No projects yet — add rows to the `projects` table in Supabase.</p>
          ) : (
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
              {filteredProjects.map((project) => (
                <ProjectCard key={project.id} project={project} />
              ))}
            </div>
          )}
        </section>
      </main>

      <Footer />
    </div>
  );
}

export async function getStaticProps({ locale }) {
  let projects = [];
  try {
    projects = await getProjects();
  } catch (err) {
    console.error('[pages/index] failed to load projects from Supabase', err);
  }

  return {
    props: {
      projects,
      ...(await serverSideTranslations(locale, ['common'])),
    },
    revalidate: 60,
  };
}
