import { supabase } from './supabaseClient';

/**
 * Fetch all projects, ordered for display on the homepage grid.
 */
export async function getProjects() {
  const { data, error } = await supabase
    .from('projects')
    .select('*')
    .order('display_order', { ascending: true });

  if (error) throw error;
  return data ?? [];
}

/**
 * Fetch a single project by its slug (matches the MDX filename under pages/projects/).
 */
export async function getProjectBySlug(slug) {
  const { data, error } = await supabase
    .from('projects')
    .select('*')
    .eq('slug', slug)
    .single();

  if (error) throw error;
  return data;
}

/**
 * Fire-and-forget view logger. Never throws to the caller — a failed view log
 * should never break the page render.
 */
export async function logView(projectId) {
  try {
    await supabase.from('project_views').insert({ project_id: projectId });
  } catch (err) {
    console.error('[projectService] failed to log view', err);
  }
}
