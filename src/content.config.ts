import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const blog = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/blog' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    pubDate: z.string(),
    category: z.enum(['Guides', 'Engineering', 'Releases']),
    readingTime: z.string(),
    coverImage: z.string().optional(),
    coverAlt: z.string().optional(),
    appSlug: z.string().optional(),
    tags: z.array(z.string()).default([]),
  }),
});

export const collections = { blog };
