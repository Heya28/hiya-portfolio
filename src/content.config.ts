import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const projects = defineCollection({
  loader: glob({ pattern: '*.md', base: './src/content/projects' }),
  schema: z.object({
    title: z.string(),
    summary: z.string(),
    image: z.string().optional(),
    imageAlt: z.string().optional(),
    githubUrl: z.string().url().optional(),
    liveDemoUrl: z.string().url().optional(),
    order: z.number(),
    draft: z.boolean(),
  }),
});

export const collections = { projects };
