import rss from '@astrojs/rss';
import { site } from '../site';
import { url } from '../lib/url';
import { getWriteups } from '../lib/writeups';

export async function GET(context) {
  const posts = await getWriteups();
  return rss({
    title: `${site.name} writeups`,
    description: site.description,
    site: new URL(url('/'), context.site),
    items: posts.map((post) => ({
      title: post.data.title,
      description: post.data.description,
      pubDate: post.data.date,
      link: url(`/writeups/${post.id}/`),
    })),
  });
}
