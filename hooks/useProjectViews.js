import { useEffect, useRef } from 'react';
import { logView } from '../services/projectService';

/**
 * Logs exactly one view per mount for the given project id.
 * Safe to call with `undefined` while the project is still loading.
 */
export function useProjectViews(projectId) {
  const hasLogged = useRef(false);

  useEffect(() => {
    if (!projectId || hasLogged.current) return;
    hasLogged.current = true;
    logView(projectId);
  }, [projectId]);
}
