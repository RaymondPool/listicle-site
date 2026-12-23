import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const product = z.object({
  name: z.string(),
  tagline: z.string(),
  bestFor: z.string().optional(),
  badge: z.string().optional(), // short label, e.g. "Lowest entry price"
  startPrice: z.string().optional(), // comparison table: verified entry price
  included: z.string().optional(), // comparison table: what the entry price covers
  trial: z.string().optional(), // comparison table: trial or guarantee
  // Only add after a real hands-on test. The score badge stays hidden until then.
  test: z
    .object({
      score: z.number().min(0).max(10),
      date: z.coerce.date(),
      summary: z.string(),
      recordingUrl: z.string().url().optional(),
    })
    .optional(),
  screenshot: z.object({ src: z.string(), alt: z.string() }).optional(), // file in public/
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
    fit: z.array(z.object({ need: z.string(), pick: z.string(), why: z.string() })).default([]),
    faq: z
      .array(z.object({ q: z.string(), a: z.string() }))
      .default([]),
  }),
});

export const collections = { listicles };
