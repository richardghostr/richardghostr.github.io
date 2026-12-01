interface Point {
  slug: string;
  name: string;
  pitch: string;
  summary: string[];
  cat: string;
  catLabel: string;
  color: string;
  metric?: { value: string; label: string };
  team?: string;
  tags: string[];
  repo: { name: string; url: string; isPublic: boolean } | null;
  neighbours: string[];
  x: number;
  y: number;
}

const esc = (s: string) => s.replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]!);

export function initLatentMap(root: HTMLElement): void {
  const data: Point[] = JSON.parse(root.querySelector('[data-points]')!.textContent || '[]');
  const bySlug = new Map(data.map((p) => [p.slug, p]));
  const links = root.querySelector<SVGGElement>('[data-links]')!;
  const body = root.querySelector<HTMLElement>('[data-body]')!;
  const empty = root.querySelector<HTMLElement>('[data-empty]')!;
  const pts = [...root.querySelectorAll<SVGAElement>('.pt')];
  let active: string | null = null;

  // Entrée unique de la carte.
  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver((es) => {
      if (es[0].isIntersecting) { root.classList.add('is-in'); io.disconnect(); }
    }, { threshold: 0.2 });
    io.observe(root);
  } else root.classList.add('is-in');

  function drawLinks(slug: string | null): void {
    links.innerHTML = '';
    pts.forEach((el) => el.classList.remove('is-neigh'));
    if (!slug) return;
    const p = bySlug.get(slug)!;
    for (const n of p.neighbours) {
      const q = bySlug.get(n);
      if (!q) continue;
      const l = document.createElementNS('http://www.w3.org/2000/svg', 'line');
      l.setAttribute('x1', String(p.x)); l.setAttribute('y1', String(p.y));
      l.setAttribute('x2', String(q.x)); l.setAttribute('y2', String(q.y));
      links.appendChild(l);
      root.querySelector(`.pt[data-slug="${n}"]`)?.classList.add('is-neigh');
    }
  }

  function open(slug: string): void {
    const p = bySlug.get(slug);
    if (!p) return;
    active = slug;
    pts.forEach((el) => el.classList.toggle('is-active', el.dataset.slug === slug));
    drawLinks(slug);
    empty.hidden = true;
    body.hidden = false;
    const repo = p.repo
      ? p.repo.isPublic
        ? `<a class="btn" href="${esc(p.repo.url)}" target="_blank" rel="noopener">Code sur GitHub</a>`
        : `<span class="btn" aria-disabled="true" title="Dépôt privé, accessible sur demande">Dépôt privé</span>`
      : '';
    const neigh = p.neighbours
      .map((n) => bySlug.get(n))
      .filter(Boolean)
      .map((q) => `<button type="button" data-goto="${q!.slug}">${esc(q!.name)}</button>`)
      .join(', ');
    body.innerHTML = `
      <div class="sheet__visual"></div>
      <span class="sheet__cat"><span class="dot" style="--c:${p.color}"></span>${esc(p.catLabel)}</span>
      <h3>${esc(p.name)}</h3>
      ${p.team ? `<p class="sheet__team">${esc(p.team)}</p>` : ''}
      <p class="sheet__summary">${esc(p.pitch)}.</p>
      ${p.metric ? `<div class="sheet__metric"><b>${esc(p.metric.value)}</b><span>${esc(p.metric.label)}</span></div>` : ''}
      <ul class="tags">${p.tags.map((t) => `<li>${esc(t)}</li>`).join('')}</ul>
      <p class="sheet__neigh">Projets voisins : ${neigh}</p>
      <div class="sheet__actions">
        <a class="btn btn--primary" href="/projets/${p.slug}/">Lire l’étude complète</a>
        ${repo}
      </div>`;
    const tpl = root.querySelector<HTMLTemplateElement>(`template[data-visual="${slug}"]`);
    const slot = body.querySelector('.sheet__visual');
    if (tpl && slot) {
      slot.appendChild(tpl.content.cloneNode(true));
      requestAnimationFrame(() => slot.querySelector('svg')?.classList.add('pv-animate'));
    }
    body.querySelectorAll<HTMLButtonElement>('[data-goto]').forEach((b) =>
      b.addEventListener('click', () => {
        open(b.dataset.goto!);
        root.querySelector<SVGAElement>(`.pt[data-slug="${b.dataset.goto}"]`)?.focus();
      }),
    );
    if (window.matchMedia('(max-width: 980px)').matches) {
      body.closest('.sheet')?.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }
  }

  pts.forEach((el) => {
    const slug = el.dataset.slug!;
    el.addEventListener('click', (e) => { e.preventDefault(); open(slug); });
    el.addEventListener('keydown', (e) => {
      if (e.key === ' ') { e.preventDefault(); open(slug); }
    });
    el.addEventListener('mouseenter', () => { root.classList.toggle('is-hovering', slug !== active); drawLinks(slug); });
    el.addEventListener('focus', () => drawLinks(slug));
    el.addEventListener('mouseleave', () => { root.classList.remove('is-hovering'); drawLinks(active); });
    el.addEventListener('blur', () => drawLinks(active));
  });

  // Filtres par catégorie
  const chips = [...root.querySelectorAll<HTMLButtonElement>('[data-filter]')];
  chips.forEach((c) =>
    c.addEventListener('click', () => {
      const f = c.dataset.filter!;
      chips.forEach((x) => x.setAttribute('aria-pressed', String(x === c)));
      root.classList.toggle('is-filtered', f !== 'all');
      root.querySelectorAll<SVGElement>('.pt, .cat-label, .blob').forEach((el) =>
        el.classList.toggle('is-match', f === 'all' || el.dataset.cat === f),
      );
      // Projet mis en avant de la catégorie choisie
      if (f !== 'all') {
        const first = data.find((p) => p.cat === f);
        if (first) open(first.slug);
      }
    }),
  );

  // Ouvre un projet phare par défaut pour montrer la fiche.
  const initial = root.dataset.initial || data[0]?.slug;
  if (initial && window.matchMedia('(min-width: 981px)').matches) open(initial);
}
