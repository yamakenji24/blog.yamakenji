import { getAllBlogs } from '~/lib/blogs.server';

// フィードは CDN に 1 日キャッシュされるため、リクエストのヘッダーではなく固定の URL から組み立てる
const domain = 'https://blog.yamakenji.com';

function escapeXml(text: string): string {
  return text.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
}

export async function loader() {
  const blogs = getAllBlogs();

  const rssString = `
    <rss xmlns:blogChannel="${domain}" version="2.0">
      <channel>
        <title>yamakenji blog</title>
        <link>${domain}</link>
        <description>yamakenji blog</description>
        <language>ja</language>
        <generator>yamakenji</generator>
        <ttl>40</ttl>
        ${blogs
          .map((blog) =>
            `
          <item>
            <title>${escapeXml(blog.title)}</title>
            <link>${domain}/blog/${blog.slug}</link>
            <description>${escapeXml(blog.description)}</description>
            <pubDate>${blog.createdAt}</pubDate>
            <guid>${domain}/blog/${blog.slug}</guid>
            <content>${escapeXml(blog.description)}</content>
          </item>
        `.trim(),
          )
          .join('\n')}
      </channel>
    </rss>
  `.trim();

  return new Response(rssString, {
    headers: {
      'Content-Type': 'application/xml',
      'Cache-Control': `public, max-age=${60 * 10}, s-maxage=${60 * 60 * 24}`,
      'Content-Length': String(Buffer.byteLength(rssString)),
    },
  });
}
