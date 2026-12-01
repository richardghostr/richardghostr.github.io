/**
 * Apparitions et animations déclenchées à l'entrée dans l'écran :
 * - [data-reveal] : apparition unique d'un bloc ;
 * - .pv : les visuels de projet jouent leur animation (barres, tracés) une fois visibles.
 */
export function initReveal(): void {
  const items = document.querySelectorAll<HTMLElement>('[data-reveal]');
  const visuals = document.querySelectorAll<SVGElement>('.pv');
  if (!('IntersectionObserver' in window)) {
    items.forEach((el) => el.classList.add('is-in'));
    visuals.forEach((el) => el.classList.add('pv-animate'));
    return;
  }
  const io = new IntersectionObserver(
    (entries) => {
      for (const e of entries) {
        if (!e.isIntersecting) continue;
        e.target.classList.add(e.target.classList.contains('pv') ? 'pv-animate' : 'is-in');
        io.unobserve(e.target);
      }
    },
    { rootMargin: '0px 0px -8% 0px', threshold: 0.08 },
  );
  items.forEach((el) => io.observe(el));
  visuals.forEach((el) => io.observe(el));
}

/** Rejoue l'animation d'un visuel (au survol d'une carte). */
export function replay(svg: SVGElement | null): void {
  if (!svg) return;
  svg.classList.remove('pv-animate');
  void svg.getBoundingClientRect();
  svg.classList.add('pv-animate');
}
