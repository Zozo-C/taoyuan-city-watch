# V1.2 變更稽核

基準：`taoyuan-city-watch-v1-ga-complete/index.html`

## 本次允許變更
- 結果頁最下方新增「選填｜研究背景」卡片。
- 新增 `research_background_view` / `research_background_submit`。
- 新增 `residency_status` / `district_code` / `research_context_version`。
- `tracking_version`：`ga-v1.1` → `ga-v1.2`。
- restart 時只多重設新增的 researchBackground state。
- 新增獨立 CSS，class 均使用 `research-bg-*`。

## 明確未變更
以下頁面／函式區段與基準版逐字一致：

home, issueGrid, quiz, transport, housing, health, care, safety, education, environment, finance, labor, economy, urban, culture, government, dashboard, method, priorityTrail, render

其中包含首頁、13 類議題總覽、原三階段 `quiz()`、13 個研究頁、任期行動總覽、研究方法、priority trail、render。

`QUIZ_VERSION` 仍為 `v1`；`CONTENT_VERSION` 仍為 `2026-09-v1`。

## SHA-256
- 基準 index.html：`0cf67bad165a5df53899c77cf32d0976394b8b88dc2ffe642c11a4d284471dd7`
- 新版 index.html：`1a78373059a1599a186ba8296d339e082931c2d5dd160ad06e235bd626ed68c2`

## 實跑測試
- JavaScript：`node --check` 通過。
- Chromium（桌面）完整跑完 8 題 → 選 3 類 → 3 類體感 → 結果頁：通過。
- 原結果仍有 3 張優先議題卡與原本兩個行動按鈕。
- 選「目前居住在桃園」後，行政區欄位才出現；選「桃園區」可送出並鎖定。
- `research_background_view`：1 筆；`research_background_submit`：1 筆。
- 同一次測驗 `research_background_submit.response_id` 與 `quiz_complete.response_id` 一致。
- 原最終事件仍正常：`quiz_answer_final` 8 筆、`quiz_priority_final` 3 筆、`quiz_feeling_final` 3 筆、`quiz_complete` 1 筆。
- Chromium（390px 手機）測「與桃園關聯較少」分支：行政區不顯示、可直接送出，`district_code=not_applicable`；無水平溢出。
