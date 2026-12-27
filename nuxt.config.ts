// nuxt.config.ts
import { defineNuxtConfig } from 'nuxt/config'
import vuetify from 'vite-plugin-vuetify'

export default defineNuxtConfig({
  app: {
    head: {
      title: '線上作品集 | 蘇姵華',
      meta: [
        // google search console
        { name: 'google-site-verification', content: '68sNRLkX562B2BIK74ETTVbKqxDF8BWPyDjws6yT8BM' },
        // 基本 SEO
        { name: 'description', content: '蘇姵華的個人作品集，結合 UI/UX 設計與前端開發，熟悉 Nuxt 3、Vue、React 與 Figma。展示從設計到程式實作的專案成果，專注於美感、使用體驗與程式碼可維護性，致力於打造兼具創意與效能的數位產品。' },
        { name: 'viewport', content: 'width=device-width, initial-scale=1' },
        { name: 'theme-color', content: '#ffffff' },

        // Open Graph (Facebook / LINE)
        { property: 'og:title', content: '線上作品集 | 蘇姵華' },
        { property: 'og:description', content: '蘇姵華的個人作品集，結合 UI/UX 設計與前端開發，熟悉 Nuxt 3、Vue、React 與 Figma。展示從設計到程式實作的專案成果，專注於美感、使用體驗與程式碼可維護性，致力於打造兼具創意與效能的數位產品。' },
        { property: 'og:type', content: 'website' },
        { property: 'og:url', content: 'https://www.selina-dev.me/' },
      ],
      link: [
        // Favicon
        { rel: 'icon', type: 'image/x-icon', href: '/favicon.png' },
      ],
      // Google Analytics 4（評估 ID 不是機密，本來就會出現在網頁原始碼）
      // 站內換頁由 GA4 的「加強型評估」自動記錄，不用另外寫
      script: [
        { src: 'https://www.googletagmanager.com/gtag/js?id=G-G6TPMX754E', async: true },
        {
          innerHTML:
            "window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments)}gtag('js',new Date());gtag('config','G-G6TPMX754E');",
        },
      ],
      htmlAttrs: {
        lang: 'zh-Hant'
      },
    },
    baseURL: '/'
  },
  css: [
    'vuetify/styles',
    '@mdi/font/css/materialdesignicons.css', // MDI 圖示
    'aos/dist/aos.css',
    '@/assets/scss/app.scss',
  ],
  build: {
    transpile: ['vuetify'],
  },
  vite: {
    ssr: { noExternal: ['vuetify'] },
    plugins: [
      vuetify({
        autoImport: true, // 自動匯入 Vuetify 元件/指令
      }),
    ],
  },
  modules: ['@nuxt/image-edge', '@nuxt/fonts', '@nuxt/content'],
  components: [
    // 部落格元件設成全域、不加 Blog 前綴，Markdown 才能用 ::quote、::vertical-photo 等名稱
    { path: '~/components/blog', pathPrefix: false, global: true },
    '~/components',
  ],
  content: {
    // Markdown 的 > 和 --- 改用部落格元件顯示
    renderer: { alias: { blockquote: 'Quote', hr: 'Divider' } },
  },
  routeRules: {
    '/**': { prerender: true }
  },
  runtimeConfig: {
    githubToken: process.env.VITE_GITHUB_TOKEN,
    public: {}
  },
  nitro: {
    preset: 'vercel',
    // 從首頁和列表頁出發，順著連結找出要產生的頁面（列表頁 → 各篇文章）
    // /_vercel/image 是 Vercel 執行時才有的圖片網址，不能預先產生，爬到要略過
    // sitemap.xml、rss.xml、llms.txt 由 server/routes/ 產生，沒有頁面連過去，要列在這裡才會變成靜態檔
    prerender: { crawlLinks: true, routes: ['/', '/blog', '/sitemap.xml', '/rss.xml', '/llms.txt'], ignore: ['/_vercel'] },
  }
  
})