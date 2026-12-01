import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

/** Les fiches projets restent de simples fichiers Markdown, sans frontmatter. */
const projets = defineCollection({
  loader: glob({ pattern: '*.md', base: './src/content/projets' }),
  schema: z.object({}).passthrough(),
});

export const collections = { projets };
