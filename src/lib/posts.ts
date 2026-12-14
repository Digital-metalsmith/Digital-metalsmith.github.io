import { getCollection } from 'astro:content';

/** Published posts, newest first. Drafts only show up in `npm run dev`. */
export async function getPosts() {
  const posts = await getCollection('blog', ({ data }) => import.meta.env.DEV || !data.draft);
  return posts.sort((a, b) => b.data.date.valueOf() - a.data.date.valueOf());
}

/** Every tag in use with its post count, most used first. */
export async function getTags() {
  const counts = new Map<string, number>();
  for (const post of await getPosts()) {
    for (const tag of post.data.tags) counts.set(tag, (counts.get(tag) ?? 0) + 1);
  }
  return [...counts].sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]));
}

export const tagUrl = (tag: string) => `/blog/tags/${tag}/`;

export const isoDate = (d: Date) => d.toISOString().slice(0, 10);
