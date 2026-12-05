import { vitePlugin as remix } from '@remix-run/dev';
import { createRoutesFromFolders } from '@remix-run/v1-route-convention';
import mdx from '@mdx-js/rollup';
import rehypeHighlight from 'rehype-highlight';
import remarkFrontmatter from 'remark-frontmatter';
import remarkMdxFrontmatter from 'remark-mdx-frontmatter';
import { defineConfig } from 'vite';
import tsconfigPaths from 'vite-tsconfig-paths';

export default defineConfig({
  plugins: [
    // 記事の frontmatter は、旧コンパイラと同じ `attributes` という名前で export する
    mdx({
      remarkPlugins: [remarkFrontmatter, [remarkMdxFrontmatter, { name: 'attributes' }]],
      rehypePlugins: [rehypeHighlight],
    }),
    remix({
      // 標準のフラットルート規約は使わず、v1 のフォルダ規約（routes/blog/xxx.mdx → /blog/xxx）
      // だけでルートを作る。URL を変えないため
      ignoredRouteFiles: ['**/*'],
      routes(defineRoutes) {
        return createRoutesFromFolders(defineRoutes, { ignoredFilePatterns: ['**/.*'] });
      },
    }),
    tsconfigPaths(),
  ],
});
