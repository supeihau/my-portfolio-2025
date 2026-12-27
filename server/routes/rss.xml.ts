import { queryCollection } from '@nuxt/content/server'
import { BLOG_DESCRIPTION, BLOG_TITLE, SITE_URL } from '~/utils/posts'

const escapeXml = (s: string) =>
  s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;')

// /rss.xml：讓讀者用 RSS 閱讀器訂閱。建置時產生成靜態檔
export default defineEventHandler(async (event) => {
  const posts = await queryCollection(event, 'blog')
    .select('path', 'title', 'date', 'summary')
    .order('date', 'DESC')
    .all()
  const items = posts.map(p => `    <item>
      <title>${escapeXml(p.title)}</title>
      <link>${SITE_URL}${p.path}</link>
      <guid>${SITE_URL}${p.path}</guid>
      <pubDate>${new Date(`${p.date}T00:00:00+08:00`).toUTCString()}</pubDate>
      <description>${escapeXml(p.summary)}</description>
    </item>`)
  setHeader(event, 'content-type', 'application/rss+xml; charset=utf-8')
  return `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0">
  <channel>
    <title>${escapeXml(BLOG_TITLE)}</title>
    <link>${SITE_URL}/blog</link>
    <description>${escapeXml(BLOG_DESCRIPTION)}</description>
    <language>zh-Hant</language>
${items.join('\n')}
  </channel>
</rss>
`
})
