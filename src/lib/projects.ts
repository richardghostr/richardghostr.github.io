import { getCollection } from 'astro:content';
import { parseBrief, normTech, type Brief } from './brief';
import { projectMeta, categoryById, type ProjectMeta, type Category } from '../data/projects';

export interface Project extends ProjectMeta {
  brief: Brief;
  cat: Category;
  /** Technologies normalisées, pour les comparaisons. */
  techKeys: string[];
  /** Position sur la carte latente, dans [-1, 1]. */
  x: number;
  y: number;
  /** Projets les plus proches (similarité de Jaccard). */
  neighbours: string[];
  /** Le visuel du projet trace des chiffres réels de la fiche. */
  realVisual: boolean;
}

function jaccard(a: Set<string>, b: Set<string>): number {
  let inter = 0;
  for (const v of a) if (b.has(v)) inter++;
  const union = a.size + b.size - inter;
  return union ? inter / union : 0;
}

/** Puissance itérée : vecteur propre dominant d'une matrice symétrique. */
function powerIter(M: number[][], deflate: number[][] = []): { v: number[]; l: number } {
  const n = M.length;
  let v = Array.from({ length: n }, (_, i) => Math.sin(i * 12.9898 + 1) + 1.5);
  let l = 0;
  for (let it = 0; it < 500; it++) {
    const w = M.map((row) => row.reduce((s, x, j) => s + x * v[j], 0));
    for (const u of deflate) {
      const d = w.reduce((s, x, i) => s + x * u[i], 0);
      for (let i = 0; i < n; i++) w[i] -= d * u[i];
    }
    const norm = Math.hypot(...w) || 1;
    v = w.map((x) => x / norm);
    l = norm;
  }
  return { v, l };
}

/**
 * Positionne les projets par MDS classique sur la distance 1 − Jaccard
 * entre leurs ensembles de technologies (catégorie incluse comme jeton).
 * Résultat déterministe, calculé au build.
 */
function embed(sets: Set<string>[]): { x: number; y: number }[] {
  const n = sets.length;
  const D2 = sets.map((a) => sets.map((b) => (1 - jaccard(a, b)) ** 2));
  const rowMean = D2.map((r) => r.reduce((s, x) => s + x, 0) / n);
  const all = rowMean.reduce((s, x) => s + x, 0) / n;
  const B = D2.map((r, i) => r.map((x, j) => -0.5 * (x - rowMean[i] - rowMean[j] + all)));
  const e1 = powerIter(B);
  const e2 = powerIter(B, [e1.v]);
  const pts = e1.v.map((_, i) => ({ x: e1.v[i] * Math.sqrt(e1.l), y: e2.v[i] * Math.sqrt(e2.l) }));
  // Normalisation min-max par axe pour occuper toute la carte.
  const norm = (vals: number[]) => {
    const lo = Math.min(...vals);
    const hi = Math.max(...vals);
    return vals.map((v) => (hi - lo ? ((v - lo) / (hi - lo)) * 1.84 - 0.92 : 0));
  };
  const xs = norm(pts.map((p) => p.x));
  const ys = norm(pts.map((p) => p.y));
  return pts.map((_, i) => ({ x: xs[i], y: ys[i] }));
}

/** Écarte légèrement les points superposés pour qu'ils restent cliquables. */
function relax(pts: { x: number; y: number }[], minDist = 0.2): void {
  for (let it = 0; it < 200; it++) {
    for (let i = 0; i < pts.length; i++)
      for (let j = i + 1; j < pts.length; j++) {
        const dx = pts[j].x - pts[i].x;
        const dy = pts[j].y - pts[i].y;
        const d = Math.hypot(dx, dy) || 0.001;
        if (d < minDist) {
          const push = (minDist - d) / 2;
          const ux = dx / d || 0.7;
          const uy = dy / d || 0.7;
          pts[i].x -= ux * push; pts[i].y -= uy * push;
          pts[j].x += ux * push; pts[j].y += uy * push;
        }
      }
  }
  for (const p of pts) {
    p.x = Math.max(-0.96, Math.min(0.96, p.x));
    p.y = Math.max(-0.96, Math.min(0.96, p.y));
  }
}

let cache: Project[] | null = null;

export async function getProjects(): Promise<Project[]> {
  if (cache) return cache;
  const entries = await getCollection('projets');
  const byId = new Map(entries.map((e) => [e.id, e]));

  const missing = projectMeta.filter((m) => !byId.has(m.slug)).map((m) => m.slug);
  const unclassified = entries.filter((e) => !projectMeta.some((m) => m.slug === e.id)).map((e) => e.id);
  if (missing.length || unclassified.length) {
    throw new Error(
      `Projets incohérents. Fiches absentes : ${missing.join(', ') || 'aucune'}. ` +
        `Fiches non classées dans src/data/projects.ts : ${unclassified.join(', ') || 'aucune'}.`,
    );
  }

  const base = projectMeta.map((meta) => {
    const brief = parseBrief(byId.get(meta.slug)!.body ?? '');
    const techKeys = [...new Set(brief.stack.map(normTech))];
    return { ...meta, brief, cat: categoryById[meta.category], techKeys };
  });

  const sets = base.map((p) => new Set([...p.techKeys, `cat:${p.category}`, `cat:${p.category}#2`]));
  const pos = embed(sets);
  relax(pos);

  cache = base.map((p, i) => {
    const neighbours = base
      .map((q, j) => ({ slug: q.slug, s: i === j ? -1 : jaccard(sets[i], sets[j]) }))
      .sort((a, b) => b.s - a.s)
      .slice(0, 3)
      .map((n) => n.slug);
    const realVisual = ['scoring-risque-credit', 'parkinson-score-prediction', 'reconstruction-generative-donnees', 'accidents-route-france'].includes(p.slug);
    return { ...p, x: pos[i].x, y: pos[i].y, neighbours, realVisual };
  });
  return cache;
}

/** Index technologie → projets, pour le graphe de compétences. */
export async function getTechIndex(limit = 16): Promise<{ tech: string; projects: string[] }[]> {
  const projects = await getProjects();
  const display = new Map<string, string>();
  const index = new Map<string, Set<string>>();
  for (const p of projects) {
    for (const t of p.brief.stack) {
      const k = normTech(t);
      if (['sql', 'json', 'csv', 'html', 'css', 'excel'].includes(k)) continue;
      if (!display.has(k)) display.set(k, t);
      if (!index.has(k)) index.set(k, new Set());
      index.get(k)!.add(p.slug);
    }
  }
  return [...index.entries()]
    .map(([k, s]) => ({ tech: display.get(k)!, projects: [...s] }))
    .sort((a, b) => b.projects.length - a.projects.length || a.tech.localeCompare(b.tech))
    .slice(0, limit);
}
