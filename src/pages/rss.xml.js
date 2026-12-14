import rss from '@astrojs/rss';
import { site } from '../site';
import { url } from '../lib/url';
import { getPosts } from '../lib/posts';

export async function GET(context) {
  const posts = await getPosts();
  return rss({
    title: `${site.name} blog`,
    description: site.description,
    site: new URL(url('/'), context.site),
    items: posts.map((post) => ({
      title: post.data.title,
      description: post.data.description,
      pubDate: post.data.date,
      link: url(`/blog/${post.id}/`),
    })),
  });
}
