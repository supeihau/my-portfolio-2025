import { defineCollection, defineContentConfig, z } from '@nuxt/content'

// Nuxt Content 設定：告訴它文章放在哪裡、有哪些欄位
// 1. source：content/blog/ 裡的每個 .md 都是一篇文章，這組叫 blog（列表頁用 queryCollection('blog') 讀取）
// 2. schema：列出的欄位會各自存成一欄，才能依 date 排序、只取需要的欄位；title 和網址路徑由 Content 自動提供
// 3. schema 也讓編輯器知道欄位型別（例如 type 只能是 murmur、dict、talk）
// 注意：Content 3.7 不會用 schema 擋錯，欄位檢查寫在 pages/blog/index.vue
// 新增欄位時，這裡和 doc/WRITING.md 都要更新
export default defineContentConfig({
  collections: {
    blog: defineCollection({
      type: 'page',
      // _ 開頭的檔案（例如 _template.md 範本）不會變成文章
      source: { include: 'blog/*.md', exclude: ['blog/_*.md'] },
      schema: z.object({
        date: z.string().regex(/^\d{4}-\d{2}-\d{2}$/, 'date 格式要是 YYYY-MM-DD'),
        type: z.enum(['murmur', 'dict', 'talk']),
        tags: z.array(z.string()),
        summary: z.string(),
        dictTerms: z.array(z.string()).optional(),
      }),
    }),
  },
})
