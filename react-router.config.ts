import type { Config } from '@react-router/dev/config';
import { vercelPreset } from '@vercel/react-router/vite';

export default {
  ssr: true,
  presets: [vercelPreset()],
  // React Router 8 で既定になる挙動を先に有効にしておき、v8 へ上げるときの差分を小さくする。
  // v8_middleware は Vercel のハンドラが getLoadContext で素のオブジェクトを返し、
  // 全リクエストが 500 になるため、プリセットが対応するまで有効にしない
  future: {
    v8_passThroughRequests: true,
    v8_splitRouteModules: true,
    v8_trailingSlashAwareDataRequests: true,
    v8_viteEnvironmentApi: true,
  },
} satisfies Config;
