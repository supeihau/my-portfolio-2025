/** 正式網址，SEO（canonical、og:url、sitemap、RSS、JSON-LD）都用它組完整網址 */
export const SITE_URL = 'https://www.selina-dev.me'
export const BLOG_TITLE = 'Selina’s Blog'
export const BLOG_DESCRIPTION = 'Selina 的成長手帳：覺察室、軟體字典、講座小本本，記錄可以查、可以回頭看的學習與反思。'

export const CATEGORIES = {
  murmur: { label: '覺察室' },
  dict: { label: '軟體字典' },
  talk: { label: '講座小本本' },
} as const

export type PostType = keyof typeof CATEGORIES
export type FolderId = PostType | 'all'

export interface Post {
  id: string
  type: PostType
  date: string // YYYY-MM-DD
  title: string
  summary: string
  tags: string[]
}

/** 分類與年份同時生效（AND） */
export function filterPosts(posts: Post[], folder: FolderId, year: string): Post[] {
  return posts.filter(p =>
    (folder === 'all' || p.type === folder) &&
    (year === 'all' || p.date.startsWith(`${year}-`)),
  )
}

/** 有文章的年份，新到舊 */
export function postYears(posts: Post[]): string[] {
  return [...new Set(posts.map(p => p.date.slice(0, 4)))].sort().reverse()
}

/** 照片的替代文字：沒寫 alt 用 caption（只有直式照片有）；都沒有就讓建置失敗 */
export function photoAlt({ src, alt, caption }: { src: string; alt?: string; caption?: string }): string {
  const text = alt || caption
  if (!text) {
    const message = `照片 ${src} 缺少 alt（寫法見 doc/WRITING.md）`
    console.error(message) // 建置紀錄只會顯示 500，訊息要自己印出來
    throw createError({ statusCode: 500, message, fatal: true })
  }
  return text
}
