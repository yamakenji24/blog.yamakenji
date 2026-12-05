import { reactRouter } from '@react-router/dev/vite';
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
    reactRouter(),
    tsconfigPaths(),
  ],
  ssr: {
    // react-icons v4 の ESM はディレクトリ import を含み Node で直接読めないため、サーバービルドに同梱する
    noExternal: ['react-icons'],
  },
});
