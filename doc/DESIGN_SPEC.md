# Selina's Blog 設計規格（DESIGN_SPEC）

> 一本「可以查、可以回頭看」的成長手帳部落格。
> 風格：拼貼手帳（便利貼、紙膠帶、格子紙、手繪線條），配色沿用作品集 https://my-portfolio-2025-mauve-zeta.vercel.app/ 。
> 原始設計稿不放在 repo，在本機交接資料夾 `selina-blog-handoff/reference/`（`.dc.html` 是設計工具格式，用瀏覽器打開看不到畫面，請直接讀原始碼裡的 inline style 取得精確數值）。
>
> 部落格放在作品集專案內。標示「**專案決定**」的內容是開發中確認過的調整，和設計稿不同時以它為準。

---

## 1. 定位與目標

- **不是**生活小帳，是成長紀錄：自我覺察、軟體名詞、講座筆記。
- 核心需求：
  1. **像字典一樣查關鍵字**：找回自己學過什麼。
  2. **三種文章類型**：覺察室、軟體字典、講座小本本。
  3. **SEO / GEO 練習**。
  4. **有自信地分享**：分享卡、社群分享。
  5. **回顧**：看一年前的自己在想什麼。
  6. **行動成果**：每篇文章的「我的下一步」可以打勾追蹤。

---

## 2. 設計 Token

### 顏色

**專案決定**：變數寫在 `assets/scss/app.scss`。下表的「Token」是設計上的名稱；和作品集同色的不另外新增，程式直接使用既有變數：

| 設計 Token | 程式使用 |
|---|---|
| `--color-ink` | `--brown` |
| `--color-accent` | `--main-orange` |
| `--color-milktea` | `--main-light-orange` |
| `--color-bg-paper` | `--main-light-yellow` |
| `--color-surface` | `--white` |
| `--color-olive` | `--main-green` |
| `--color-talk`（講座小本本） | `--main-yellow` |

已新增：`--color-mustard`、`--color-ink-soft`、`--color-ink-muted`、`--color-divider`、`--color-murmur`、`--color-dict`、`--color-grid-line`（列表頁格子紋 `rgba(188,87,23,.07)`）、`--shadow-folder`。其他沒有對應的顏色，做到相關畫面時再新增。引用既有變數代表修改作品集顏色時，部落格會一起改變。

| Token | 色碼 | 用途 |
|---|---|---|
| `--color-ink` | `#5C493E` | 主要文字、貼紙外框、硬陰影 |
| `--color-ink-soft` | `#6B5547` | 次要文字、摘要 |
| `--color-ink-muted` | `#7A6355` | 日期、計數等輔助文字 |
| `--color-accent` | `#BC5717` | 焦糖橘：段落標題、分隔線、選中狀態、主要按鈕 |
| `--color-accent-hover` | `#8F3F0F` | 連結 hover |
| `--color-mustard` | `#EDB459` | Header、螢光筆、紙膠帶 |
| `--color-olive` | `#6F6C3E` | 紙膠帶、「已實踐」狀態 |
| `--color-milktea` | `#DFB390` | 「全部」資料夾、Footer 底色 |
| `--color-bg` | `#FBF2E9` | 文章頁底色 |
| `--color-bg-paper` | `#FEF4EA` | 列表頁底色（疊淡格子紋） |
| `--color-surface` | `#FFFFFF` | 卡片、標籤 |
| `--color-chip` | `#FBEBDD` | 淺色標籤底 |
| `--color-divider` | `#8A7769` | 文章列分隔線 |
| `--color-divider-soft` | `#EADBCB` | 虛線、細分隔 |

**分類色（同時用於資料夾、分類標籤、Quote 螢光筆）**

| 分類 | 色碼 |
|---|---|
| 覺察室 murmur | `#E9C4B0` 陶土粉 |
| 軟體字典 dict | `#CFCB9A` 淺橄欖 |
| 講座小本本 talk | `#F5B85D` 杏黃 |
| 全部 | `#DFB390` 奶茶 |

> 無障礙：Header 底色是芥末黃，上面的文字用 `--color-ink`，不要用白字（對比不足）。

### 字體

- 內文 / 標題：`Roboto, "Noto Sans TC", sans-serif`
- 手寫（便利貼、圖片說明、小註解）：`"LXGW WenKai TC"`
- Google Fonts：`Roboto:wght@400;500;700;900`、`Noto+Sans+TC:wght@400;500;700;900`、`LXGW+WenKai+TC:wght@400;700`
- 目前在部落格頁面用 `useHead` 載入，字體名稱直接寫在 CSS，不另設字體變數。

| 層級 | 大小 / 粗細 | 其他 |
|---|---|---|
| 列表頁 H1 | 36px / 700 | |
| 文章大標 H1 | 34px / 700 | line-height 1.4 |
| 段落標題 H2 | 22px / 700 | 焦糖橘 |
| 小標 H3 | 18px / 700 | 可可棕 |
| 內文 | 17px / 400 | line-height 1.9 |
| Quote | 20px / 700 | line-height 2 |
| 列表文章標題 | 26px / 700 | |
| 列表日期 | 44px / 700 | 月、日分兩行 |
| 小標籤（eyebrow） | 12px / 500 | letter-spacing 2px，全大寫英文 |

### 圓角與其他

- Header / Footer：`28px`（Header 只圓下緣，Footer 只圓上緣）
- 卡片：`24px`；資料夾本體：`0 16px 16px 16px`；資料夾耳朵：`16px 0 0 0`，右側為圓滑斜邊（**專案決定**：設計稿為 `14px 14px 0 0`）
- 標籤 pill：`999px`；分類小標：`6px`
- 互動元素最小點擊範圍：**44×44px**
- 內容最大寬度：文章頁容器 `1120px`，文章本體 `820px`
- **專案決定**：列表頁不限制最大寬度（原設計 `1280px`），左右 padding 和首頁一致：小於 960px 為 `28px`、960px 起 `48px`、1025px 起 `128px`

---

## 3. 頁面

部落格**沒有首頁**，文章列表就是入口。主要版型是列表頁和文章頁。

| 路由 | 版型 |
|---|---|
| `/blog` | 列表頁（3.1） |
| `/blog/{id}` | 文章頁（3.2）。`id` 是檔名的英文 slug，不能叫 `tags`；字典文章也用這個版型 |
| `/blog/tags/{tag}` | 沒有獨立設計稿，建議沿用列表頁版型（待確認） |

### 3.1 文章列表頁 `/blog`（參考設計稿 `list-page.dc.html`）

由上到下：

1. **Header**：芥末黃橫條，圓下緣，返回箭頭（44×44px）＋「Selina's Blog」（24px / 700），深色字。元件是 `components/blog/blog-header.vue`。
   - **專案決定**：不沿用首頁導覽列。列表頁的返回箭頭回作品集首頁 `/`，「Selina's Blog」連到 `/blog`。左右 padding 和列表內容一致。
2. **標題列**：左邊「所有文章」H1，右邊搜尋框（白底、2px 可可棕外框、圓角 14px，placeholder「搜尋標題、關鍵字…」）。
3. **資料夾分類**：4 個資料夾（全部、覺察室、軟體字典、講座小本本），768px 起固定四個一排、間距 20px（**專案決定**：設計稿為 `repeat(auto-fill, minmax(220px, 1fr))`）。
   - 每個資料夾＝耳朵（寬 34% 加 40px 斜邊、高 20px，露出 16px，**專案決定**：設計稿寬 42%、沒有斜邊）＋本體（高 112px，**專案決定**：設計稿為 150px），靠左垂直置中寫分類名稱（22px / 700）和「N 篇」。
   - 未選：分類色；選中：焦糖橘底、白字、陰影 `0 10px 20px rgba(188,87,23,.25)`。
4. **年份篩選**（回顧功能）：手寫字「翻回去看看 →」加 pill 按鈕「全部年份 / 2026 / 2025 · 一年前」。選中：可可棕底、白字。
5. **文章列表**（`id="posts"`）：每一列
   - 左：大日期（月 / 日兩行，寬 76px）
   - 右：分類小標＋「年份 · 閱讀 N 分鐘」→ 標題（連到文章頁）→ 摘要 → 白色 `# 標籤` pill
   - 列與列之間 `1.5px solid #8A7769`
   - 沒有結果時顯示「這個資料夾裡還沒有符合的文章。」
6. **「再翻幾頁」**：分頁按鈕。先顯示 10 篇，每按一次多載入 10 篇。
7. **Footer＝關鍵字貼紙**（沒有標題）：
   - 奶茶色底，圓上緣，上緣貼兩條紙膠帶（芥末黃、橄欖綠，微旋轉）。
   - 中間置中一排**關鍵字貼紙**（規格見 4.7）。
   - 最下方白色簽名條：「Selina's Blog｜持續覺察，慢慢累積。（手寫字）｜© 2026」。

**篩選邏輯**：資料夾、年份、搜尋字串三者同時生效（AND）。點關鍵字貼紙＝把搜尋字串設成該關鍵字、重設資料夾與年份，並捲回 `#posts`；再點一次同一張＝取消。有篩選時顯示「清除篩選 ×」。

### 3.2 文章頁 `/blog/{id}`（參考設計稿 `article-page.dc.html`）

單欄、靠左，不放 Footer。由上到下：

1. **Header**：芥末黃，左側 ← 返回箭頭＋「Selina's Blog」，都連回列表頁。
2. **格子紙封面條**：高 190px，往上疊進 Header 下方 28px。
   `background: #F6ECDF; background-image: 兩組 1.5px rgba(214,150,140,.55) 線條; background-size: 22px 22px`
3. **日期**：`26/11/22`（YY/MM/DD，16px）
4. **文章大標**
5. **標籤列＋分享**：左邊 `# 標籤`，右邊 4 個圓形 icon 按鈕（44px）：下載分享卡（焦糖橘底白 icon）、複製連結、Threads、LinkedIn（白底）。每個都要 `aria-label` 和 `title`。**專案決定**：目前只做「複製連結」，其他三個不做。
6. **內文**：使用第 4 節的元件。
7. **我的下一步**（行動成果卡，見 4.8）。固定放在內文之後；設計稿放在內文中段，不採用。
8. **這篇出現的字典詞**：白色小卡片連到該詞的字典頁。

---

## 4. 元件（參考設計稿 `components.dc.html`）

### 4.1 Quote 重點（螢光筆）
- 粗體 20px，line-height 2。
- 螢光筆畫在字的下半部：`background: linear-gradient(transparent 52%, <色> 52%, <色> 92%, transparent 92%)`
- **換行時每一行都要畫**：`box-decoration-break: clone; -webkit-box-decoration-break: clone; padding: 0 6px`
- 顏色依文章分類：講座小本本用芥末黃 `#EDB459`、軟體字典用 `#CFCB9A`、覺察室用 `#E9C4B0`。

### 4.2 分隔線
- 主要：手繪波浪線 SVG，焦糖橘、stroke 2px、寬 100%（`preserveAspectRatio="none"`）。
  `path d="M6 16C40 4 80 6 120 12s70 10 110 2 70-10 120-6 60 12 110 10 80-12 120-10 60 10 100 8 50-6 90-4"`（viewBox 0 0 800 24）
- 次要：`border-top: 3px dotted #BC5717`；短波浪（寬 140px；**專案決定**：靠左，不置中）。
- 要加 `role="separator"`。

### 4.3 日期 & 文章大標
見 3.2 的 3～5。

### 4.4 段落標題
- H2：22px / 700 / 焦糖橘
- H3：18px / 700 / 可可棕

### 4.5 圖片
- 設計稿之間尺寸不同時，以 `article-page.dc.html` 為準（和下列數值一致）。
- **直式：拍立得**：白框（padding 22px 22px 70px），照片 3:4，頂部置中一條芥末黃紙膠帶（120×30，旋轉 -1deg），手寫圖說置中在底部留白。
- **橫式：對角雙膠帶**：照片 16:9，左上芥末黃、右下橄欖綠膠帶（84×30，旋轉 -35deg）。**專案決定**：不放圖說（設計稿下方的手寫圖說不採用），`alt` 必填。

### 4.6 資料夾分類
見 3.1 的 3。用 `<button aria-pressed>`。

### 4.7 關鍵字貼紙
- 全部**同樣字級**：關鍵字 17px / 700，計數「×N」12px / 700。
- `min-height: 44px; padding: 0 18px; border: 2px solid #5C493E; border-radius: 999px; box-shadow: 3px 3px 0 #5C493E;` 每張微旋轉（-3°～3°）。
- 底色輪流：焦糖橘（白字）、白、淺橄欖、陶土粉、杏黃。**不要用奶茶色**（會跟 Footer 底色融在一起）。
- 選中：可可棕底、白字。依出現次數排序。

### 4.8 我的下一步（行動成果卡）
- 白色卡片，圓角 24px，左上角一條芥末黃紙膠帶。
- 頂部：eyebrow「NEXT STEP · 行動成果」＋右側進度「N / M 已實踐」（全部完成時變橄欖綠底白字）。
- 每個行動：勾選框（26px，外框 2px，點擊範圍 44px，`role="checkbox" aria-checked`）＋行動文字＋期限標籤（這週＝杏黃、這個月＝淺橄欖、持續＝陶土粉）。
- 卡片唯讀，打勾狀態只來自 frontmatter 的 `done`；加上 `aria-readonly`。設計稿可點擊，不採用。
- 打勾後：框變焦糖橘＋白色勾、文字刪除線變淡、期限標籤變「已實踐」（橄欖綠底白字）。
- 底部手寫小註：「做到了就回來打勾，文章列表會貼上『已實踐』。」
- 列表頁徽章（和列表頁剩餘功能一起做）：「✓ 已實踐 2/2」（橄欖綠）、「進行中 1/3」（淺色）。

---

## 5. 內容資料結構（Nuxt Content frontmatter 建議）

```yaml
---
title: 沒有標準答案時，怎麼做出合理的產品判斷 @aapd產品人成長圈
date: 2026-11-22
type: talk            # murmur | dict | talk
tags: [產品判斷, 講座]
summary: 一句話摘要（給列表摘要、meta description、GEO 用）
dictTerms: [product-judgement, mvp, user-interview]   # 這篇出現的字典詞 slug
cover: /images/xxx.jpg
nextSteps:
  - text: 在週會提出一個判斷依據
    due: week         # week | month | ongoing
    done: true
  - text: ...
    due: month
    done: false
---
```

**軟體字典**文章額外欄位：

```yaml
term: GEO
termFull: Generative Engine Optimization
definition: 一句話定義（放在文章最前面，也用於 DefinedTerm 結構化資料）
related: [seo]
```

- 實際寫作的欄位與內文語法以 `doc/WRITING.md` 為準（**專案決定**：不顯示閱讀時間；`nextSteps` 和字典欄位延後）。
- 「我的下一步」的打勾狀態由作者改 frontmatter 的 `done`，不是讀者操作（部落格是靜態網站）。
- 「一年前」：年份篩選＝依 `date` 年份過濾。

---

## 6. SEO / GEO 需求

> **專案決定：** 網域是 `https://www.selina-dev.me`（程式裡用 `utils/posts.ts` 的 `SITE_URL`）。已完成：每頁 title、description、canonical、og 標題／描述／網址；文章頁 JSON-LD `BlogPosting`；`/sitemap.xml`、`/rss.xml`、`/llms.txt`（`server/routes/` 在建置時產生靜態檔）；`robots.txt` 指向 sitemap。**Open Graph 圖延後**（分享卡設計確認後再做），分享卡確認前不做「下載分享卡」按鈕。字典的 `DefinedTerm` 和標籤頁連結，等那兩種頁面做好再補。

- 每篇：`<title>`、meta description（用 `summary`）、Open Graph 圖（拼貼風分享卡）、canonical。
- 結構化資料（JSON-LD）：
  - 一般文章：`BlogPosting`
  - 軟體字典：`DefinedTerm`（name、description＝`definition`），可再包在 `DefinedTermSet`
- 字典頁把「一句話定義」放在第一段（GEO：AI 搜尋容易引用）。
- 關鍵字頁 `/blog/tags/{tag}`、字典頁之間互相連結（內部連結）。
- sitemap.xml（含作品集首頁和部落格頁面）、RSS、`robots.txt`；可加 `llms.txt`。
- 語意化 HTML：`<article>`、`<h1>` 只有一個、`<time datetime>`。

---

## 7. 響應式與無障礙

- 手機寬度：資料夾固定 2 欄（**專案決定**：小於 768px 時間距 12px、本體高 88px、內距 12px 16px、分類名稱 18px、篇數 13px）；標籤列與分享 icon 換行；搜尋框滿版。
- 文字對比 ≥ 4.5:1。
- icon 按鈕要有 `aria-label`；裝飾性 SVG、紙膠帶加 `aria-hidden="true"`。
- 尊重 `prefers-reduced-motion`。
