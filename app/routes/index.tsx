import type { MetaFunction } from '@remix-run/node';
import { data } from '@remix-run/node';
import { useLoaderData } from '@remix-run/react';

import { usePageDescription, usePageTitle, useOGImageUrl } from '~/hooks';
import { getAllBlogs, type Blog } from '~/lib/blogs.server';
import { BreadCrumb, BLOG_LIST_TITLE } from '~/components/common';
import { BlogListLayout } from '~/components/blog/BlogListLayout';

type LoaderData = {
  blogs: Blog[];
};

export async function loader() {
  const blogs = getAllBlogs();
  const loaderData: LoaderData = { blogs };

  return data(loaderData, {
    headers: {
      'Cache-Control': 'public, max-age=60 s-maxage=60',
    },
  });
}

// https://remix.run/api/conventions#meta
export const meta: MetaFunction = () => {
  const description = usePageDescription();
  const title = usePageTitle();
  const ogImage = useOGImageUrl();

  return [
    { title: title },
    { name: 'description', content: description },
    { property: 'og:description', content: description },
    { property: 'og:title', content: title },
    { property: 'og:image', content: ogImage },
    { property: 'twitter:image', content: ogImage },
  ];
};

// https://remix.run/guides/routing#index-routes
export default function Index() {
  const { blogs } = useLoaderData<LoaderData>();

  return (
    <div className="flex-col">
      <BreadCrumb linkTitle={BLOG_LIST_TITLE} locale="/" />
      <BlogListLayout blogs={blogs} link="/blog/" />
    </div>
  );
}
