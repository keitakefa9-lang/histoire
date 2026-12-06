import { useCallback, useEffect, useState } from 'react';
import type { View } from '../types';

export interface Route {
  view: View;
  /** Section ou vague ciblée (ex. « s5 », « erectus »). */
  target?: string;
}

function parse(hash: string): Route {
  const [, view, target] = hash.replace(/^#/, '').split('/');
  if (view === 'migrations') return { view: 'migrations', target };
  return { view: 'evolution', target };
}

/** Routage minimaliste par hash : #/evolution/s3, #/migrations/erectus. */
export function useHashRoute() {
  const [route, setRoute] = useState<Route>(() => parse(window.location.hash));

  useEffect(() => {
    const onHash = () => setRoute(parse(window.location.hash));
    window.addEventListener('hashchange', onHash);
    return () => window.removeEventListener('hashchange', onHash);
  }, []);

  const navigate = useCallback((view: View, target?: string) => {
    const next = `#/${view}${target ? `/${target}` : ''}`;
    if (window.location.hash === next) {
      // Même destination : on force tout de même la mise à jour (ex. re-cibler une section).
      setRoute({ view, target });
    } else {
      window.location.hash = next;
    }
  }, []);

  return { route, navigate };
}
