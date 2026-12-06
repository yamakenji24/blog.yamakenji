import { type LoaderFunction, data, useLoaderData } from 'react-router';
import { getBlogsByTag, type Blog } from '~/lib/blogs.server';
import { PAGE_CACHE_HEADERS, blogListMeta } from '~/lib/listPage';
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

  return data(loaderData, { headers: PAGE_CACHE_HEADERS });
};

export const meta = blogListMeta;

export default function TagPost() {
  const { blogs, tag } = useLoaderData<LoaderData>();

  return (
    <div className="flex-col">
      <BreadCrumb to={'tag/' + tag} name={tag} linkTitle={BLOG_LIST_TITLE} locale="/" />
      <BlogListLayout blogs={blogs} link="/blog/" />
    </div>
  );
}
