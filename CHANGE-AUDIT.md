# V1.3 變更稽核

基準：`taoyuan-city-watch-v1-ga-complete-v1.2/index.html`

## 本次允許變更
- 將「選填｜研究背景」從結果頁下方移到第 3 個體感完成後、結果頁之前。
- 保留核心測驗完成定義：第 3 個體感完成時即送 `quiz_complete` 與最終答案快照。
- 新增「略過，直接看結果」與 `research_background_skip`。
- `research_background_submit` 後直接進結果頁。
- 結果頁恢復為原本結果內容，不再附研究背景卡片。
- 頁尾 GA 隱私文字改為較精準版本。
- `tracking_version`：`ga-v1.2` → `ga-v1.3`。
- restart state 只多重設 `researchBackground.skipped`。

## 明確未變更
以下頁面／區段與 V1.2 逐字一致：

home, issueGrid, transport, housing, health, care, safety, education, environment, finance, labor, economy, urban, culture, government, dashboard, method, priorityTrail, render

也就是：首頁、13 類議題總覽、13 個研究頁、任期行動總覽、研究方法、優先議題導覽與 render 邏輯均未改。

核心測驗題目與 mapping 未改：
- 第一階段 8 題未改。
- 第二階段最後 3 類邏輯未改。
- 3 類城市體感題未改。
- `QUIZ_VERSION` 仍為 `v1`。
- `CONTENT_VERSION` 仍為 `2026-09-v1`。

## 流程定義
正式流程：

**8 題 → 最後 3 類 → 3 類體感 → 選填研究背景 → 結果頁**

研究背景可直接略過，不影響測驗完成與結果。

## 測試
- JavaScript：`node --check` 通過。
- HTML 靜態結構檢查：通過；無重複靜態 ID。
- Quiz stage unit test：通過。
- Chromium 實跑 submit 分支：第 3 個體感 → `quiz_complete` → 背景題 → 桃園居民＋桃園區 → `research_background_submit` → 結果頁。
- Chromium 實跑 skip 分支：第 3 個體感 → `quiz_complete` → 背景題 → `research_background_skip` → 結果頁。
- 驗證 `quiz_complete` 發生在 background submit / skip 之前。
- 390px 手機尺寸：背景題頁無水平溢出。

## SHA-256
- V1.2 index.html：`1a78373059a1599a186ba8296d339e082931c2d5dd160ad06e235bd626ed68c2`
- V1.3 index.html：`59d9cf82fe8124aa450cc8ad35ef2fd529b9b1faad00b8a69c014d585dbad1a0`

## 尚需在真實部署環境驗證
- Vercel Preview 的 GA4 Realtime / DebugView 真實送出。
- BigQuery Link 與 GA4 14 個月資料保留屬帳號端設定，不在網站檔案內。
