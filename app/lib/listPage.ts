import type { MetaFunction } from 'react-router';
import { usePageDescription, usePageTitle, useOGImageUrl } from '~/hooks';

// 記事一覧などのページの loader が返すヘッダー
export const PAGE_CACHE_HEADERS = {
  'Cache-Control': 'public, max-age=60, s-maxage=60',
};

// カテゴリ別・タグ別の記事一覧ページの meta
export const blogListMeta: MetaFunction = () => {
  const description = usePageDescription();
  const title = usePageTitle();
  const ogImage = useOGImageUrl();

  return [
    { title: title },
    { name: 'description', content: description },
    { property: 'og:description', content: description },
    { property: 'og:image', content: ogImage },
    { property: 'twitter:image', content: ogImage },
  ];
};
