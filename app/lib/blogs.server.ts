type BlogAttributes = Omit<Blog, 'slug' | 'updatedAt' | 'tags'> & {
  updatedAt?: string;
  tags?: string[];
};

type BlogModule = { attributes: BlogAttributes };

// app/routes/blog 配下の記事をすべて読み込む。記事を追加しても登録は不要
const blogModules = import.meta.glob<BlogModule>('../routes/blog/*.mdx', { eager: true });

export type Blog = {
  slug: string;
  title: string;
  description: string;
  category: string;
  tags: string[];
  createdAt: string;
  updatedAt: string;
};

function postFromModule(path: string, mod: BlogModule): Blog {
  const slug = path.replace(/^.*\//, '').replace(/\.mdx$/, '');
  const updatedAt: string = !mod.attributes.updatedAt
    ? mod.attributes.createdAt
    : mod.attributes.updatedAt;
  const tags: string[] = !mod.attributes.tags ? [] : Array.from(new Set(mod.attributes.tags));

  return {
    ...mod.attributes,
    slug,
    updatedAt,
    tags,
  };
}

export function getBlogBySlug(slug: string): Blog {
  const blogs = getAllBlogs();
  const blog = blogs.find((blog) => blog.slug === slug);

  if (!blog) {
    throw new Error(`Blog not found: ${slug}`);
  }

  return blog;
}

export function getAllBlogs(): Blog[] {
  const _blogs = Object.entries(blogModules).map(([path, mod]) => postFromModule(path, mod));
  return _blogs.sort((a, b) => (a.createdAt < b.createdAt ? 1 : -1));
}

export function getAllTags(): string[] {
  const blogs = getAllBlogs();
  const tags = blogs.map((blog) => blog.tags).flat();
  return Array.from(new Set(tags));
}

export function getAllCategories(): string[] {
  const blogs = getAllBlogs();
  const categories = blogs.map((blog) => blog.category);
  return Array.from(new Set(categories));
}

export function getBlogsByCategory(category: string): Blog[] {
  return getAllBlogs().filter((blog) => blog.category === category);
}

export function getBlogsByTag(tag: string): Blog[] {
  return getAllBlogs().filter((blog) => blog.tags.includes(tag));
}
