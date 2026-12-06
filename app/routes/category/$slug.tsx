import { type LoaderFunction, data, useLoaderData } from 'react-router';
import { getBlogsByCategory, type Blog } from '~/lib/blogs.server';
import { PAGE_CACHE_HEADERS, blogListMeta } from '~/lib/listPage';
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

  return data(loaderData, { headers: PAGE_CACHE_HEADERS });
};

export const meta = blogListMeta;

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
