# 桃園城市觀察｜部署與 GA 驗證

## 目前架構
- 根目錄 `index.html`：由 build 產生的 standalone 版本，可單獨預覽，也可直接作為部署產物。
- `source/`：實際編輯來源。
- `scripts/build-standalone.mjs`：把 `source/` 的本地 CSS / JS 重新打包進根目錄 `index.html`。

## 修改後的標準流程
1. **不要直接手改根目錄 `index.html`。**
2. 只修改 `source/` 中對應頁面的 JS / CSS。
3. 執行：
   ```bash
   node scripts/build-standalone.mjs
   ```
4. 本機或 Preview 檢查根目錄 `index.html`。
5. commit / push 到 `main`。
6. Vercel Preview 與 GA 正常後再切 Production。

## GA smoke test
1. 首頁：確認 `page_view`。
2. 研究頁：確認 `page_view`、`research_page_view`。
3. 往下閱讀：至少一筆 `research_section_view`。
4. 展開／點來源：確認 `source_expand`、`source_click`。
5. 完整做一次「我的桃園」：
   - `quiz_start`
   - `quiz_answer_final`
   - `quiz_priority_final`
   - `quiz_feeling_final`
   - `quiz_complete`
6. 研究背景：測一次 submit、一次 skip。
7. 結果頁重新測一次：確認 `quiz_restart`。
8. 需要事件參數細節時用 DebugView。

## GA4 帳號端上線前確認
- BigQuery Link：若要做匿名作答交叉分析，建議連好。
- 資料保留：建議 14 個月。

更多設定見 `docs/GA4-SETUP.md`。
