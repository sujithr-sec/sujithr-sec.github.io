import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';
import { TOPICS } from './site.config';

const posts = defineCollection({
  loader: glob({ base: './src/content/posts', pattern: '**/[^_]*.{md,mdx}' }),
  schema: z
    .object({
      title: z.string(),
      summary: z.string().max(140, 'Keep the summary to one line (140 characters)'),
      topic: z.enum(Object.keys(TOPICS) as [string, ...string[]]),
      path: z.array(z.string()).default([]), // sub-topic, then series: [Atoms, Electrons]
      order: z.number().optional(), // place in the series
      date: z.coerce.date(),
      updated: z.coerce.date().optional(),
      ownLab: z.boolean().default(false),
      draft: z.boolean().default(false),
    })
    .refine((p) => !TOPICS[p.topic]?.labOnly || p.ownLab, {
      message: 'Posts in this topic need "ownLab: true", confirming they cover only your own lab or legal practice platforms.',
    }),
});

export const collections = { posts };
