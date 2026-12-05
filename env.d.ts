/// <reference types="@react-router/node" />
/// <reference types="vite/client" />

declare module '*.mdx' {
  import type { FunctionComponent } from 'react';

  const MDXComponent: FunctionComponent<Record<string, unknown>>;
  export const attributes: Record<string, unknown>;
  export const meta: () => unknown;
  export default MDXComponent;
}
