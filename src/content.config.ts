import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const product = z.object({
  name: z.string(),
  tagline: z.string(),
  bestFor: z.string().optional(),
  pricing: z.string().optional(), // only fill in after verifying on the vendor's site
  pros: z.array(z.string()).default([]),
  cons: z.array(z.string()).default([]),
  affiliateUrl: z.string().url().optional(),
  ctaLabel: z.string().default('Visit site'),
});

const listicles = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/listicles' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    updated: z.coerce.date(),
    draft: z.boolean().default(false),
    noindex: z.boolean().default(false),
    products: z.array(product).default([]),
    faq: z
      .array(z.object({ q: z.string(), a: z.string() }))
      .default([]),
  }),
});

export const collections = { listicles };
