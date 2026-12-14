import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const blog = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/blog' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    date: z.coerce.date(),
    // Lowercase, spaces to dashes, so "CTF" and "ctf" are the same tag.
    tags: z
      .array(z.string())
      .default([])
      .transform((tags) => [...new Set(tags.map((t) => t.trim().toLowerCase().replace(/\s+/g, '-')))]),
    draft: z.boolean().default(false),
  }),
});

export const collections = { blog };
