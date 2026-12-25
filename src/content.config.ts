import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const projects = defineCollection({
  loader: glob({ pattern: '**/*.mdx', base: './src/content/projects' }),
  schema: z.object({
    order: z.number(),
    indexLabel: z.string(),
    year: z.string(),
    eraTag: z.string(),
    heritage: z.boolean().default(false),
    title: z.string(),
    subtitle: z.string(),
    summary: z.string(),
    role: z.string(),
    liveUrl: z.string(),
    liveLabel: z.string(),
    liveExternal: z.boolean().default(true),
    repoUrl: z.string().url(),
    stars: z.number().optional(),
    stack: z.array(z.string()),
    metrics: z.array(
      z.object({
        label: z.string(),
        value: z.string()
      })
    ),
    coverImage: z.string(),
    gallery: z.array(
      z.object({
        src: z.string(),
        caption: z.string(),
        tag: z.string()
      })
    )
  })
});

const blog = defineCollection({
  loader: glob({ pattern: '**/*.mdx', base: './src/content/blog' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    pubDate: z.coerce.date(),
    updatedDate: z.coerce.date().optional(),
    category: z.string(),
    tags: z.array(z.string()),
    readingMinutes: z.number(),
    featured: z.boolean().default(false),
    relatedProject: z.string().optional()
  })
});

export const collections = { projects, blog };
