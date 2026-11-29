// ponytail: 設計稿的假資料；做文章頁時改用 Nuxt Content 讀 Markdown。依日期新到舊排列。
import type { Post } from '../utils/posts'

export const posts: Post[] = [
  { id: 'product-judgement', type: 'talk', date: '2026-11-22', title: '沒有標準答案時，怎麼做出合理的產品判斷', summary: '@aapd 產品人成長圈 講座筆記：三個重點，和我接下來要練習的事。', tags: ['產品判斷', '講座'], readingTime: 6 },
  { id: 'comparison-week', type: 'murmur', date: '2026-11-20', title: '比較心又冒出來的那一週', summary: '滑別人的作品集時開始焦慮。先把感覺寫下來，不急著解決。', tags: ['比較心', '覺察'], readingTime: 3 },
  { id: 'geo', type: 'dict', date: '2026-11-18', title: 'GEO 生成式引擎優化', summary: '讓 AI 搜尋在回答問題時，願意引用你的內容。和 SEO 差在哪？', tags: ['GEO', 'SEO'], readingTime: 4 },
  { id: 'api', type: 'dict', date: '2026-10-30', title: 'API 應用程式介面', summary: '兩個軟體之間約好的溝通方式，像餐廳的點餐單。', tags: ['API', '後端'], readingTime: 3 },
  { id: 'journal-again', type: 'murmur', date: '2026-10-12', title: '為什麼我想重新開始做手帳', summary: '拾回以前的興趣，也拾回那個好奇的自己。', tags: ['手帳', '覺察'], readingTime: 2 },
  { id: 'design-token', type: 'dict', date: '2026-09-27', title: 'Design Token 設計變數', summary: '把顏色、字級這些設計決定，變成大家共用的變數。', tags: ['設計系統'], readingTime: 4 },
  { id: 'last-year-talk', type: 'talk', date: '2025-11-28', title: '[一年前的講座筆記標題]', summary: '[一年前寫下的摘要，會出現在「回顧」篩選裡。]', tags: ['回顧'], readingTime: 5 },
]
