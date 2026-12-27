import { queryCollection } from '@nuxt/content/server'
import { BLOG_DESCRIPTION, BLOG_TITLE, SITE_URL } from '~/utils/posts'

// /llms.txt：給 AI 搜尋看的網站導覽（llmstxt.org 格式）。建置時產生成靜態檔
export default defineEventHandler(async (event) => {
  const posts = await queryCollection(event, 'blog')
    .select('path', 'title', 'summary')
    .order('date', 'DESC')
    .all()
  setHeader(event, 'content-type', 'text/plain; charset=utf-8')
  return `# 蘇姵華（Selina）

> 前端工程師的作品集與部落格。${BLOG_DESCRIPTION}

## 作品集

- [線上作品集](${SITE_URL}/): UI/UX 設計與前端開發的專案成果

## ${BLOG_TITLE}

${posts.map(p => `- [${p.title}](${SITE_URL}${p.path}): ${p.summary}`).join('\n')}
`
})
