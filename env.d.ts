/// <reference types="@remix-run/node" />
/// <reference types="vite/client" />

declare module '*.mdx' {
  import type { ComponentType } from 'react';

  const MDXComponent: ComponentType<Record<string, unknown>>;
  export const attributes: Record<string, unknown>;
  export default MDXComponent;
}
