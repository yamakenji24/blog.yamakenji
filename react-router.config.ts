import type { Config } from '@react-router/dev/config';

export default {
  ssr: true,
  // React Router 8 で既定になる挙動を先に有効にしておき、v8 へ上げるときの差分を小さくする
  future: {
    v8_middleware: true,
    v8_passThroughRequests: true,
    v8_splitRouteModules: true,
    v8_trailingSlashAwareDataRequests: true,
    v8_viteEnvironmentApi: true,
  },
} satisfies Config;
