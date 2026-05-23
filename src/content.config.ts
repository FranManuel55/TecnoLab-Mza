import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const reviewsCollection = defineCollection({
  loader: glob({ pattern: '**/*.json', base: './src/content/reviews' }),
  schema: z.object({
    name: z.string(),
    rating: z.number().min(1).max(5),
    date: z.string(),
    text: z.string(),
    googleId: z.string().optional(),
  }),
});

const faqCollection = defineCollection({
  loader: glob({ pattern: '**/*.json', base: './src/content/faq' }),
  schema: z.object({
    question: z.string(),
    answer: z.string(),
    order: z.number().optional(),
  }),
});

const servicesCollection = defineCollection({
  loader: glob({ pattern: '**/*.json', base: './src/content/services' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    icon: z.string(),
    features: z.array(z.string()),
    featured: z.boolean().optional(),
  }),
});

export const collections = {
  reviews: reviewsCollection,
  faq: faqCollection,
  services: servicesCollection,
};