# 桃園城市觀察｜Usability Test Site

這是可直接部署到 Vercel 的靜態測試站。

## 架構

- `index.html`：網站外殼
- `assets/css/styles.css`：全站視覺
- `assets/js/app.js`：共用路由、互動、圖表函式
- `assets/js/views/housing.js`：K 頁呈現邏輯
- `data/k.js`：K 的結構化研究資料（第一個 source-of-truth）
- `vercel.json`：Vercel 靜態部署設定
- `TESTING.md`：丟給測試者時可以問的問題

目前先用 K 建立模板。E 確認後，再依同一模式拆成 `data/e.js`＋`views/transport.js`，之後擴張至 A–M。

## 更新原則

1. 新資料先查證。
2. 先更新 `data/*.js` 的事實資料。
3. 若新資料改變判讀，再更新對應 `views/*.js` 的敘述。
4. Push 到 GitHub 後，Vercel 自動部署。

## 測試站注意

`index.html` 目前含 `noindex,nofollow`，避免測試版被搜尋引擎收錄。正式公開前再移除。


## v0.13 更新
- 縮小全站字級一階，保留圖表標示的可讀性。
- K 頁次導覽改為 `#issue/housing/<section>` 深連結，可直接捲動並分享指定區塊。
- 修正原本 `#trend` 等 hash 被 SPA 路由誤判而返回首頁的問題。


## v0.14
Mobile UX Step 1：K-05 政府表現改為摘要優先；方法與量尺收合，桌機版維持原資訊層級。
