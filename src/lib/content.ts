import { getCollection, getEntry } from 'astro:content';

export async function getSite() {
  const entry = await getEntry('site', 'main');
  if (!entry) throw new Error('content/site.yaml is missing');
  return entry.data;
}

export async function getResume() {
  const entry = await getEntry('resume', 'main');
  if (!entry) throw new Error('content/resume.yaml is missing');
  return entry.data;
}

export async function getProjects() {
  const all = await getCollection('projects', ({ data }) => !data.draft);
  return all.sort((a, b) => a.data.order - b.data.order);
}

export const span = (start?: number | 'now', end?: number | 'now') => {
  const fmt = (v: number | 'now') => (v === 'now' ? 'now' : String(v));
  if (start === undefined) return end === undefined ? '' : fmt(end);
  if (end === undefined || start === end) return fmt(start);
  return `${fmt(start)} - ${fmt(end)}`;
};
