import type { MetaFunction, LoaderFunction } from '@remix-run/node';
import { data } from '@remix-run/node';
import { useLoaderData } from '@remix-run/react';
import { usePageDescription, usePageTitle, useOGImageUrl } from '~/hooks';
import { getBlogsByCategory, type Blog } from '~/lib/blogs.server';
import { BreadCrumb, BLOG_LIST_TITLE } from '~/components/common';
import { BlogListLayout } from '~/components/blog/BlogListLayout';

type LoaderData = {
  blogs: Blog[];
  category: string;
};

export const loader: LoaderFunction = async ({ params }) => {
  const category = params.slug ?? '';
  const blogs = getBlogsByCategory(category);
  const loaderData: LoaderData = { blogs, category };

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

export default function Category() {
  const { blogs, category } = useLoaderData<LoaderData>();

  return (
    <div className="flex-col">
      <BreadCrumb
        to={'category/' + category}
        name={category}
        linkTitle={BLOG_LIST_TITLE}
        locale="/"
      />
      <BlogListLayout blogs={blogs} link="/blog/" />
    </div>
  );
}
