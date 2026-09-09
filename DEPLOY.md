# V1 部署步驟

## GitHub

建議先刪除 repository 中舊原型使用的下列資料夾／檔案，再放入 V1 上線包：

- `assets/`
- `data/`
- 舊 `index.html`
- 舊 `README.md`
- 舊 `TESTING.md`
- 舊 `DEPLOY.md`

然後把本包的：

- `index.html`
- `vercel.json`
- `.gitignore`
- `README.md`
- `DEPLOY.md`

放到 repository 根目錄。

> 舊 `assets/` 與 `data/` 即使暫時留著也不會被目前 V1 `index.html` 載入，但正式 repo 建議移除，避免日後誤認為仍在使用。

## Vercel Preview 檢查

- 首頁導覽與手機選單
- 13 類城市議題全部可進入
- 研究頁內錨點
- 「我的桃園」8 題 → 候選議題 → 手動留下 3 類 → 體感題 → 結果頁
- 結果頁進研究頁後的「你的 3 個優先議題」導覽
- 外部資料來源連結
- Wikimedia 首頁背景圖
- Lucide 圖示載入
- 手機 375px / 390px 寬度無橫向溢出
- Console 無阻斷性錯誤

## Production 前

- 補 GA4 Measurement ID
- 補正式聯絡信箱
- 確認是否仍要保留頁尾「測試版」字樣


## GA4
- Measurement ID: `G-NBDFBEEENQ`
- Google tag (`gtag.js`) 已寫入 `index.html`。
- 部署後請至 GA4 Realtime / DebugView 驗證事件。
