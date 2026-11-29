export const CATEGORIES = {
  murmur: { label: '覺察室' },
  dict: { label: '軟體字典' },
  talk: { label: '聽講本' },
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
  readingTime: number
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
