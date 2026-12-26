# 寫文章的方式

> 狀態：這份文件的寫法都已經可以用。

## 檔案位置

- **文章**：放在 `content/blog/`，檔名只用英文小寫和 `-`，不加日期，例如 `product-judgement.md`。
  - 網址就是檔名：`/blog/product-judgement`
  - 檔名不能用 `tags`，這個路徑留給標籤頁。
- **圖片**：放在 `public/images/blog/`，在文章中寫成 `/images/blog/檔名.jpg`。

## 文章開頭的欄位

```md
---
title: 沒有標準答案時，怎麼做出合理的產品判斷
date: 2026-11-22
type: talk
tags: [產品判斷, 講座]
summary: 用一句話寫下這篇最重要的收穫
dictTerms: [mvp, user-interview]
---
```

| 欄位 | 必填 | 說明 |
|---|---|---|
| `title` | 是 | 文章大標 |
| `date` | 是 | 格式 `YYYY-MM-DD` |
| `type` | 是 | `murmur`（覺察室）、`dict`（軟體字典）、`talk`（講座小本本） |
| `tags` | 是 | 標籤，可以有多個 |
| `summary` | 是 | 列表頁顯示的摘要 |
| `dictTerms` | 否 | 相關的字典詞，目前不會顯示，先寫著之後會用到 |

日期、大標、標籤和分享按鈕會依照這些欄位自動產生，內文不用寫。

## 內文語法

| 寫法 | 畫面 |
|---|---|
| `## 標題` | 焦糖橘的段落標題 |
| `### 小標` | 可可棕的小標 |
| 一般段落 | 內文。直接換行會照樣換行，空一行才是新段落（段落之間有間距） |
| `> 文字` | 螢光筆 Quote，顏色跟著文章分類 |
| ` :highlight[文字]` | 句子中間的螢光筆粗體（前面要空一格） |
| `---`（前後各空一行） | 手繪波浪線 |
| `::divider{variant="dotted"}` | 點點線 |
| `::divider{variant="short"}` | 短波浪 |
| `::vertical-photo` | 拍立得（直式 3:4） |
| `::horizontal-photo` | 雙膠帶照片（橫式 16:9） |
| `::practice` | 實際練習（活頁紙） |
| `![說明](/images/blog/a.jpg)` | 沒有裝飾的普通圖片 |

`::` 開頭的元件，下一行都要再寫一個 `::` 結尾。

內文要顯示中括號時，前面加 `\`，例如 `\[註\]`。直接寫 `[註]` 的話，中括號會被當成語法吃掉，只剩「註」。文章開頭的欄位（例如 `summary`）和 `{}` 裡的屬性（例如 `caption="[說明]"`）不受影響，直接寫就好。

### Quote

一般寫法：

```md
> 影響力並不是指實際的推動產品，只要有提供決策更好的產品判斷方向，也可稱為影響力展現的一部分。
```

想換成別的顏色時，`color` 可以寫 `mustard`（芥末黃）、`dict`（淺橄欖）、`murmur`（陶土粉）：

```md
::quote{color="mustard"}
影響力並不是指實際的推動產品。
::
```

只想畫句子中間的一段時，用 `:highlight[文字]`，`color` 寫法一樣，可以省略：

```md
當出現負面的反饋時， :highlight[更可以去推論「發生什麼事」]{color="mustard"}，拍拍小時候的我！
```

`:highlight` 前面一定要有一個半形空格，直接接在「，」後面不會生效，畫面上會出現 `:highlight` 字樣。

### 照片

```md
::vertical-photo{src="/images/blog/a.jpg" alt="講台上的投影片" caption="講座現場"}
::

::horizontal-photo{src="/images/blog/b.jpg" alt="白板上的流程圖"}
::
```

- `alt`：描述照片內容，讓看不到圖片的讀者也知道照片在拍什麼。橫式照片一定要寫；直式照片沒寫時會用 `caption` 代替。
- `caption`：拍立得下方的手寫說明文字，只有直式照片有。

### 實際練習

活頁紙。裡面可以寫一般 Markdown，例如清單、編號清單、粗體、縮排的子清單：

```md
::practice
- 這週要練習的事
- 這個月要練習的事
- 想持續練習的習慣
::
```

## 完整範本

可以直接複製 `content/blog/_template.md` 改名後編輯。`_` 開頭的檔案不會變成文章，所以複製後的檔名不要以 `_` 開頭。

```md
---
title: 文章標題
date: 2026-12-03
type: talk
tags: [標籤一, 標籤二]
summary: 一句話摘要
---

## 第一個段落標題

內文段落。

> 想特別強調的一句話。

---

::vertical-photo{src="/images/blog/a.jpg" alt="照片內容" caption="照片說明"}
::

### 小標

內文段落。

::horizontal-photo{src="/images/blog/b.jpg" alt="照片內容"}
::
```
