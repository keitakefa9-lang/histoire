import { useEffect, useRef } from 'react';
import { EvolutionView } from './components/evolution/EvolutionView';
import { ClimateBackdrop } from './components/layout/ClimateBackdrop';
import { Header } from './components/layout/Header';
import { MigrationsView } from './components/migrations/MigrationsView';
import { useJourney } from './hooks/useJourney';
import { useHashRoute } from './lib/router';

export default function App() {
  const { route, navigate } = useHashRoute();
  const journey = useJourney();
  const previousView = useRef(route.view);

  // Changement de vue : on repart du haut de page (sauf si une section est ciblée).
  useEffect(() => {
    if (previousView.current !== route.view) {
      previousView.current = route.view;
      if (!route.target || route.view === 'migrations') window.scrollTo({ top: 0 });
    }
  }, [route.view, route.target]);

  return (
    <>
      <ClimateBackdrop />
      <Header
        view={route.view}
        onNavigate={(v) => {
          if (v === route.view && !route.target) window.scrollTo({ top: 0, behavior: 'smooth' });
          else navigate(v);
        }}
      />

      {route.view === 'evolution' ? (
        <EvolutionView
          key="evolution"
          journey={journey}
          target={route.target}
          onOpenMigrations={(wave) => navigate('migrations', wave)}
        />
      ) : (
        <MigrationsView
          key="migrations"
          target={route.target}
          onGoToStage={(stage) => navigate('evolution', stage)}
          onBackToEvolution={() => navigate('evolution')}
        />
      )}
    </>
  );
}
