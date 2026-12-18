import { defineCollection } from "astro:content";
import { glob } from "astro/loaders";
import { z } from "astro/zod";

const panduan = defineCollection({
  loader: glob({ pattern: "**/[^_]*.md", base: "./src/content/panduan" }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    publishedAt: z.string(),
    updatedAt: z.string().optional(),
    readTime: z.string(),
    category: z.string(),
    order: z.number().optional(),
  }),
});

export const collections = { panduan };
