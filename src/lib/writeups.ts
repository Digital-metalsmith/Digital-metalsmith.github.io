import { getCollection } from 'astro:content';

/** Published writeups, newest first. Drafts only show up in `npm run dev`. */
export async function getWriteups() {
  const posts = await getCollection('writeups', ({ data }) => import.meta.env.DEV || !data.draft);
  return posts.sort((a, b) => b.data.date.valueOf() - a.data.date.valueOf());
}

export const isoDate = (d: Date) => d.toISOString().slice(0, 10);
