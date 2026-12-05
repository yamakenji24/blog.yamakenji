import type { RouteConfig } from '@remix-run/route-config';
import { remixRoutesOptionAdapter } from '@remix-run/routes-option-adapter';
import { createRoutesFromFolders } from '@remix-run/v1-route-convention';

// v1 のフォルダ規約（routes/blog/xxx.mdx → /blog/xxx）でルートを作る。URL を変えないため
export default remixRoutesOptionAdapter((defineRoutes) =>
  createRoutesFromFolders(defineRoutes, { ignoredFilePatterns: ['**/.*'] }),
) satisfies RouteConfig;
