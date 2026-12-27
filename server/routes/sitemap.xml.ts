import { queryCollection } from '@nuxt/content/server'
import { SITE_URL } from '~/utils/posts'

// /sitemap.xml：作品集首頁、文章列表、每篇文章。建置時產生成靜態檔（nuxt.config.ts 的 prerender.routes）
export default defineEventHandler(async (event) => {
  const posts = await queryCollection(event, 'blog').select('path', 'date').order('date', 'DESC').all()
  const pages = [
    { path: '/' },
    { path: '/blog', lastmod: posts[0]?.date },
    ...posts.map(p => ({ path: p.path, lastmod: p.date })),
  ]
  const urls = pages.map(p =>
    `  <url><loc>${SITE_URL}${p.path}</loc>${p.lastmod ? `<lastmod>${p.lastmod}</lastmod>` : ''}</url>`,
  )
  setHeader(event, 'content-type', 'application/xml; charset=utf-8')
  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.join('\n')}
</urlset>
`
})
