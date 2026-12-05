import { readdirSync } from 'node:fs';
import { type RouteConfig, index, route } from '@react-router/dev/routes';

// routes/blog/xxx.mdx を /blog/xxx に割り当てる。記事を追加してもここへの登録は不要
const articleFiles = readdirSync(new URL('./routes/blog', import.meta.url)).filter((file) =>
  file.endsWith('.mdx'),
);

export default [
  index('routes/index.tsx'),
  route(
    'blog',
    'routes/blog.tsx',
    articleFiles.map((file) => route(file.replace(/\.mdx$/, ''), `routes/blog/${file}`)),
  ),
  route('category/:slug', 'routes/category/$slug.tsx'),
  route('tag/:slug', 'routes/tag/$slug.tsx'),
  route('blogs.rss', 'routes/blogs[.]rss.tsx'),
] satisfies RouteConfig;
