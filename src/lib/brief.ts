import { marked } from 'marked';
import { publicRepos } from '../data/projects';

/**
 * Lecture structurée d'une fiche projet.
 * Les fiches suivent toutes le même plan (sections « ## 1. » à « ## 9. »),
 * ce qui permet d'en extraire titre, liens, résumé et technologies sans les réécrire.
 */

export interface RepoLink {
  label: string;
  name: string;
  url: string;
  isPublic: boolean;
}

export interface Section {
  num: number;
  title: string;
  html: string;
  markdown: string;
}

export interface Brief {
  title: string;
  /** Sous-titre après le tiret cadratin du titre, s'il existe. */
  name: string;
  subtitle: string;
  meta: { label: string; value: string }[];
  repos: RepoLink[];
  sections: Section[];
  pitch: string;
  summary: string[];
  technologies: string[];
  skills: string;
  value: string;
  contribution?: string;
  stack: string[];
}

marked.setOptions({ gfm: true });

const LINK_RE = /\[([^\]]+)\]\((https?:\/\/[^)]+)\)/g;

function inline(md: string): string {
  return marked.parseInline(md, { async: false }) as string;
}

function repoKey(url: string): string {
  const m = url.match(/github\.com\/([^/]+\/[^/#?]+)/);
  return m ? m[1].replace(/\.git$/, '') : '';
}

function stripMd(s: string): string {
  return s.replace(/\*\*/g, '').replace(/\*/g, '').replace(LINK_RE, '$1').trim();
}

function parseMeta(line: string): { meta: Brief['meta']; repos: RepoLink[] } {
  const meta: Brief['meta'] = [];
  const repos: RepoLink[] = [];
  for (const part of line.split(' · ')) {
    const m = part.match(/^\*\*(.+?)\s*:\*\*\s*(.+)$/);
    if (!m) continue;
    const label = m[1].trim();
    const value = m[2].trim();
    const links = [...value.matchAll(LINK_RE)];
    if (links.length && /d[ée]p[ôo]t|it[ée]rations?/i.test(label)) {
      for (const l of links) {
        repos.push({ label, name: l[1], url: l[2], isPublic: publicRepos.has(repoKey(l[2])) });
      }
    } else {
      meta.push({ label, value: stripMd(value) });
    }
  }
  return { meta, repos };
}

function parseStackFromSection4(md: string): string[] {
  const items: string[] = [];
  for (const line of md.split('\n')) {
    const m = line.match(/^- \*\*(.+?)\*\*/);
    if (!m) continue;
    for (const raw of m[1].split(/,|\set\s|\//)) {
      const t = raw.replace(/\(.*?\)/g, '').trim();
      if (t && t.length < 32) items.push(t);
    }
  }
  return items;
}

export function parseBrief(body: string): Brief {
  const [head, ...rest] = body.split(/\n## /);
  const headLines = head.trim().split('\n').filter(Boolean);
  const title = headLines[0].replace(/^#\s+/, '').trim();
  const [name, ...sub] = title.split(' — ');
  const { meta, repos } = parseMeta(headLines.slice(1).join(' '));

  const sections: Section[] = rest.map((chunk) => {
    const [first, ...lines] = chunk.split('\n');
    const m = first.match(/^(\d+)\.\s*(.+)$/);
    const markdown = lines.join('\n').trim();
    return {
      num: m ? Number(m[1]) : 0,
      title: m ? m[2].trim() : first.trim(),
      markdown,
      html: marked.parse(markdown, { async: false }) as string,
    };
  });

  const short = sections.find((s) => s.num === 9)?.markdown ?? '';
  const pitch = (short.match(/^###\s+(.+)$/m)?.[1] ?? '').trim();
  const labeled = (label: string) =>
    (short.match(new RegExp(`\\*\\*${label}\\s*:\\*\\*\\s*(.+)`))?.[1] ?? '').trim();
  const summary = short
    .split('\n')
    .map((l) => l.trim())
    .filter((l) => l && !l.startsWith('###') && !l.startsWith('**'));

  const technologies = labeled('Technologies')
    .replace(/\.$/, '')
    .split(/,\s*/)
    .map((t) => t.trim())
    .filter(Boolean);

  const s4 = sections.find((s) => s.num === 4)?.markdown ?? '';
  const stack = [...new Set([...technologies, ...parseStackFromSection4(s4)])];

  return {
    title,
    name: name.trim(),
    subtitle: sub.join(' — ').trim(),
    meta,
    repos,
    sections: sections.filter((s) => s.num !== 9),
    pitch,
    summary: summary.map(inline),
    technologies,
    skills: stripMd(labeled('Compétences')).replace(/\.$/, ''),
    value: stripMd(labeled('Valeur ajoutée')).replace(/\.$/, ''),
    contribution: labeled('Contribution personnelle') ? stripMd(labeled('Contribution personnelle')) : undefined,
    stack,
  };
}

/** Normalise un nom de technologie pour les comparaisons entre projets. */
export function normTech(t: string): string {
  const k = t.toLowerCase().replace(/\.js$/, '').replace(/[^a-z0-9+#]/g, '');
  const alias: Record<string, string> = {
    node: 'nodejs',
    nodejs: 'nodejs',
    reacttypescript: 'react',
    typescript: 'typescript',
    pyarrowparquet: 'parquet',
    pyarrow: 'parquet',
    sklearn: 'scikitlearn',
    scikitlearn: 'scikitlearn',
    postgres: 'postgresql',
    pdo: 'php',
    sql: 'sql',
    mysql: 'mysql',
    seaborn: 'seaborn',
    matplotlib: 'matplotlib',
    jupyterlab: 'jupyter',
    nbdime: 'jupyter',
    qtquickqml: 'qt',
    qtquick: 'qt',
    qml: 'qt',
    c17: 'c++',
    'c++17': 'c++',
  };
  return alias[k] ?? k;
}

/**
 * Prépare le HTML d'une section pour la page projet : liens externes ouverts
 * dans un nouvel onglet, liens vers des dépôts privés remplacés par un libellé.
 */
export function polishHtml(html: string): string {
  return html.replace(/<a href="(https?:\/\/[^"]+)"([^>]*)>(.*?)<\/a>/g, (_m, url: string, rest: string, text: string) => {
    const key = repoKey(url);
    if (key && /github\.com/.test(url) && !publicRepos.has(key)) {
      return `<span class="private-link" title="Dépôt privé, accessible sur demande">${text} <span class="private-tag">privé</span></span>`;
    }
    return `<a href="${url}"${rest} target="_blank" rel="noopener">${text}</a>`;
  });
}
