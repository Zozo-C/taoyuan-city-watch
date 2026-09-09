# 桃園城市觀察

正式 V1 上線包。

## 檔案

- `index.html`：完整網站本體，包含首頁、我的桃園測驗、13 類城市議題、研究方法與任期行動總覽。
- `vercel.json`：Vercel 靜態部署設定。
- `.gitignore`：排除本機與 Vercel 暫存檔。

## 部署

1. 以本資料夾內容取代 repository 根目錄的舊原型檔案。
2. commit / push 到 `main`。
3. 在 Vercel 建立或更新 Preview Deployment。
4. 用 Preview 做最後真機檢查後，再切 Production。

## 上線前仍需人工補入

網站目前保留兩個 RC 階段的待補項目：

- GA4 Measurement ID（原始碼內已保留事件追蹤接線與待插入註記）。
- 聯絡信箱（頁尾目前仍顯示「正式上線前補上」）。

除上述待補欄位外，本包沒有改寫 RC 的研究內容、測驗流程、評分或頁面結構。


## GA4
- Measurement ID: `G-NBDFBEEENQ`
- Google tag (`gtag.js`) 已寫入 `index.html`。
- 部署後請至 GA4 Realtime / DebugView 驗證事件。
