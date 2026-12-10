import { defineCollection } from 'astro:content';
import { file, glob } from 'astro/loaders';
import { z } from 'astro/zod';
import { parse } from 'yaml';

// Wraps a single YAML document as a one-entry collection, so it gets validated.
const singleton = (path: string) =>
  file(path, { parser: (text) => ({ main: parse(text) }) });

const link = z.object({ label: z.string(), url: z.string() });

const site = defineCollection({
  loader: singleton('content/site.yaml'),
  schema: z.strictObject({
    name: z.string(),
    title: z.string(),
    description: z.string(),
    intro: z.string(),
    facts: z.array(z.object({ label: z.string(), value: z.string() })).default([]),
    contact: z.object({
      email: z.string().default(''),
      github: z.string().default(''),
      linkedin: z.string().default(''),
    }),
    links: z.array(link).default([]),
    sections: z.record(
      z.enum(['projects', 'experience', 'education', 'skills']),
      z.object({ heading: z.string(), show: z.boolean().default(true) }),
    ),
  }),
});

const year = z.union([z.literal('now'), z.coerce.number().int()]);

const resume = defineCollection({
  loader: singleton('content/resume.yaml'),
  schema: z.strictObject({
    experience: z.array(
      z.object({
        role: z.string(),
        org: z.string(),
        start: year,
        end: year.optional(),
        points: z.array(z.string()).default([]),
        project: z.string().optional(),
      }),
    ),
    education: z.array(
      z.object({
        degree: z.string(),
        school: z.string(),
        start: year.optional(),
        end: year,
        points: z.array(z.string()).default([]),
      }),
    ),
    skills: z.array(z.object({ group: z.string(), items: z.array(z.string()) })),
  }),
});

const projects = defineCollection({
  loader: glob({ pattern: '*.md', base: 'content/projects' }),
  schema: ({ image }) =>
    z.strictObject({
      title: z.string(),
      summary: z.string(),
      year: z.union([z.string(), z.number()]).optional(),
      status: z.string().optional(),
      role: z.string().optional(),
      stack: z.array(z.string()).default([]),
      featured: z.boolean().default(false),
      order: z.number().default(100),
      draft: z.boolean().default(false),
      cover: image().optional(),
      coverAlt: z.string().default(''),
      links: z.array(link).default([]),
      gallery: z.array(z.object({ image: image(), caption: z.string().default('') })).default([]),
      progress: z
        .array(z.object({ goal: z.string(), status: z.string(), notes: z.string().default('') }))
        .default([]),
    }),
});

export const collections = { site, resume, projects };
