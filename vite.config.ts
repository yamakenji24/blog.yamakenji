import { reactRouter } from '@react-router/dev/vite';
import mdx from '@mdx-js/rollup';
import tailwindcss from '@tailwindcss/vite';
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
    tailwindcss(),
    reactRouter(),
    tsconfigPaths(),
    // react-icons v4 の ESM はディレクトリ import を含み Node で直接読めないため、サーバービルドに同梱する。
    // Vercel プリセットではサーバー環境の名前が ssr ではなくなり ssr.noExternal が効かないので、
    // クライアント以外のすべての環境に設定する
    {
      name: 'bundle-react-icons-for-server',
      configEnvironment(name) {
        if (name !== 'client') {
          return { resolve: { noExternal: ['react-icons'] } };
        }
      },
    },
  ],
});
