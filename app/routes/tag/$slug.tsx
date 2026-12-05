import type { MetaFunction, LoaderFunction } from '@remix-run/node';
import { data } from '@remix-run/node';
import { useLoaderData } from '@remix-run/react';
import { getBlogsByTag, type Blog } from '~/lib/blogs.server';
import { usePageDescription, usePageTitle, useOGImageUrl } from '~/hooks';
import { BreadCrumb, BLOG_LIST_TITLE } from '~/components/common';
import { BlogListLayout } from '~/components/blog/BlogListLayout';

type LoaderData = {
  blogs: Blog[];
  tag: string;
};

export const loader: LoaderFunction = async ({ params }) => {
  const tag = params.slug ?? '';
  const blogs = getBlogsByTag(tag);

  const loaderData: LoaderData = { blogs, tag };

  return data(loaderData, {
    headers: {
      'Cache-Control': 'public, max-age=60 s-maxage=60',
    },
  });
};

export const meta: MetaFunction = () => {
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

export default function TagPost() {
  const { blogs, tag } = useLoaderData<LoaderData>();

  return (
    <div className="flex-col">
      <BreadCrumb to={'tag/' + tag} name={tag} linkTitle={BLOG_LIST_TITLE} locale="/" />
      <BlogListLayout blogs={blogs} link="/blog/" />
    </div>
  );
}
