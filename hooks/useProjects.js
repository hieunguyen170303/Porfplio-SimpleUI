import { useEffect, useState } from 'react';
import { getProjects } from '../services/projectService';

/**
 * Loads the full project list once on mount.
 * Returns { projects, loading, error } so the UI can render
 * loading / empty / error states explicitly.
 */
export function useProjects() {
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    let isMounted = true;

    getProjects()
      .then((data) => {
        if (isMounted) setProjects(data);
      })
      .catch((err) => {
        if (isMounted) setError(err);
      })
      .finally(() => {
        if (isMounted) setLoading(false);
      });

    return () => {
      isMounted = false;
    };
  }, []);

  return { projects, loading, error };
}
