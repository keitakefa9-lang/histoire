/**
 * Fond fixe dont les couleurs suivent les variables CSS mises à jour au défilement.
 * Un dégradé radial et un grain léger donnent de la matière au beige.
 */
export function ClimateBackdrop() {
  return (
    <div aria-hidden className="grain pointer-events-none fixed inset-0 -z-10 overflow-hidden">
      <div className="climate-layer absolute inset-0" style={{ backgroundColor: 'var(--climate-bg)' }} />
      <div
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(120% 80% at 85% 0%, color-mix(in srgb, var(--climate-bg) 70%, #fffaf0) 0%, transparent 60%), radial-gradient(90% 70% at 0% 100%, var(--climate-bg-deep) 0%, transparent 70%)',
        }}
      />
      <div
        className="absolute -right-40 top-1/3 h-[60vmax] w-[60vmax] rounded-full opacity-[0.18] blur-3xl"
        style={{ background: 'var(--climate-accent)' }}
      />
    </div>
  );
}
