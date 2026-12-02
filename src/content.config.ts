import { defineCollection } from 'astro:content';
import { z } from 'astro/zod';
import { glob } from 'astro/loaders';
import { blogCategories } from './lib/blog';

const blog = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/blog' }),
  schema: z
    .object({
      title: z.string().min(1),
      description: z.string().min(1),
      category: z.enum(blogCategories),
      pubDate: z.coerce.date().optional(),
      updatedDate: z.coerce.date().optional(),
      draft: z.boolean().default(true),
      sample: z.boolean().default(false),
      featured: z.boolean().default(false),
      image: z.string().startsWith('/images/').optional(),
      imageAlt: z.string().optional(),
    })
    .refine((post) => post.draft || !!post.pubDate, {
      message: 'Published articles need a pubDate.',
      path: ['pubDate'],
    })
    .refine((post) => !post.image || !!post.imageAlt?.trim(), {
      message: 'An article image needs descriptive imageAlt text.',
      path: ['imageAlt'],
    }),
});

export const collections = { blog };
