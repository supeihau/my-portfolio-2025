# Selina's Blog — 專案說明（給 Claude）

## 這是什麼
Selina 的個人成長部落格：拼貼手帳風格，三種文章（覺察室、軟體字典、講座小本本），重點是「可以查、可以回頭看」。

部落格放在作品集專案內：`/` 是作品集，`/blog` 是部落格入口（文章列表），不另外做部落格首頁。

| 路由 | 內容 |
|---|---|
| `/blog` | 文章列表 |
| `/blog/{id}` | 文章頁（含字典文章）。`id` 是檔名的英文 slug，不能叫 `tags` |
| `/blog/tags/{tag}` | 標籤頁 |

## 必讀
- **`DESIGN_SPEC.md`**（和本檔同在 `doc/`）：顏色、字體、元件、頁面、資料結構、SEO/GEO 的依據。
- **設計稿**（`.dc.html`）：不放在 repo，原始檔在本機交接資料夾 `selina-blog-handoff/reference/`。用瀏覽器打不開畫面，請讀 inline style 取得精確數值。找不到檔案時先詢問，不要猜數值。
- 優先順序：SPEC 標明「專案決定」的項目 > 設計稿數值 > SPEC 其他內容。

## 目前進度
- **已完成**：`/blog` 的 Header（`blog-header.vue`）、資料夾分類、年份篩選、文章列、空狀態。文章頁 `pages/blog/[id].vue`：Header（返回列表）、格子紙封面、日期、大標、標籤（純文字）、內文樣式。內文元件：`quote`、`highlight`（句中螢光筆，quote 也用它）、`divider`、`vertical-photo`、`horizontal-photo`、`practice`（實際練習活頁紙）。分享按鈕 `share-buttons.vue`（目前只開放複製連結，Threads、LinkedIn 按鈕在檔案中註解保留；網址在點擊時從瀏覽器取得）。
- **靜態生成**：`nuxt.config.ts` 開啟連結爬取，從 `/`、`/blog` 順著連結產生每篇文章頁。文章沒有出現在列表上就不會被產生。
- **文章來源**：Nuxt Content 讀 `content/blog/*.md`，範例文章已刪除，新文章從 `content/blog/_template.md` 複製（`_` 開頭的檔案不會變成文章）。
- **Nuxt Content 固定 3.7.1**：3.8.2 以後要求 Nuxt 3.19 以上（專案是 3.17.7）；3.8.0 的依賴套件已下架。升級 Nuxt 後才能升級 Content。3.7.1 不會用 `content.config.ts` 的 schema 擋錯，欄位檢查寫在 `pages/blog/index.vue`。
- **尚未製作**：搜尋、清除篩選、分頁、Footer 與關鍵字貼紙、進度徽章、字典文章版型、標籤頁。
- **SEO**：網域 `www.selina-dev.me`（`utils/posts.ts` 的 `SITE_URL`）。各頁 title、description、canonical、og；文章頁 JSON-LD；`server/routes/` 產生 `sitemap.xml`、`rss.xml`、`llms.txt`（要列在 `nuxt.config.ts` 的 `prerender.routes`）。
- **GA4**：評估 ID `G-G6TPMX754E`，追蹤程式寫在 `nuxt.config.ts` 的 `app.head.script`，作品集和部落格共用。
- **延後**：Open Graph 圖與分享卡。

## 技術選擇
- Nuxt 3 + Nuxt Content（文章用 Markdown）
- 部落格程式用 TypeScript、Vue SFC（`<script setup>`）
- 部署：Vercel（靜態生成）

## 檔案位置
- 頁面：`pages/blog/`
- 部落格元件：`components/blog/`
- 型別、分類名稱、篩選邏輯：`utils/posts.ts`
- 樣式變數與分類 class：`assets/scss/app.scss`

## 程式規則
- 元件檔名用 kebab-case（例如 `folder-tabs.vue`，template 裡寫 `<FolderTabs>`）。規劃中的元件：`quote`、`highlight`（句中螢光筆，quote 也用它）、`divider`、`vertical-photo`、`horizontal-photo`、`folder-tabs`、`keyword-sticker`、`next-step-card`、`share-buttons`、`post-row`。
- 在使用的地方明確 `import` 元件。`components/blog/` 在 `nuxt.config.ts` 設成全域、不加前綴（檔名 `post-row.vue` → `PostRow`），所以新元件的檔名不要和作品集元件撞名；名稱寫錯時建置不會失敗，只是畫面上不顯示。
- SFC 區塊順序：`<template>` → `<script>` → `<style>`。目前套用在 `components/blog/`。
- 文章內可以用的元件要註冊成 Nuxt Content 的 MDC 元件，讓 Markdown 裡能寫 `::quote` 等。寫作語法以 `doc/WRITING.md` 為準。Markdown 的 `>`、`---` 透過 `nuxt.config.ts` 的 `content.renderer.alias` 對應到 `Quote`、`Divider`。Quote 的顏色由文章頁 `provide('postType')` 決定。
- 不寫測試。

## 樣式規則
- 新增或修改任何 UI 前，先對照 `DESIGN_SPEC.md`，不要自己發明新顏色或字級。
- 樣式不確定（設計稿和 SPEC 沒寫清楚）時，顏色與字級參考作品集既有設定（`assets/scss/app.scss` 與現有元件）。
- 樣式盡量用 class：優先用 Vuetify utility class，其次是 `app.scss` 既有 class（例如 `text-brown`、`bg-white`、`custom-px-lg`）。沒有數值完全相同的 class 時，寫在該元件自己的 `<style scoped>`，不改用相近值，也不為此在 `app.scss` 新增全域樣式。不用 inline style。
- 顏色一律用變數，不要在元件裡寫死色碼。`app.scss` 已有同色變數時直接使用，沒有的才新增（對照見 SPEC 第 2 節）。
- 分類色用 class `category-all`、`category-murmur`、`category-dict`、`category-talk`，元件內以 `var(--category-color)` 取色。

## 和作品集共存
- Vuetify 全域樣式會重設 margin、padding，並把背景設成 `no-repeat`。部落格需要的間距要明確設定，重複背景要寫 `background-repeat: repeat`。
- `app.vue` 使用 `<NuxtPage />`。
- `components/navbar.vue` 只給作品集首頁用，部落格用 `blog-header.vue`。
- 部落格不使用 `data-aos`。

## 一般規則
- 互動元素最小 44×44px，icon 按鈕一定要有 `aria-label`。
- 文案用繁體中文（台灣用語）。

## 建議開發順序（列表頁基本功能之後）
1. Nuxt Content 與 frontmatter 驗證，取代假資料
2. 文章頁與內文元件（Quote、分隔線、圖片、我的下一步、分享）
3. 列表頁的搜尋、分頁、進度徽章，以及 Footer（關鍵字貼紙）
4. 字典文章版型、標籤頁
5. 匯入 1～2 篇真實文章
6. ~~SEO（JSON-LD、sitemap、RSS）~~ 已完成，剩 Open Graph 圖
