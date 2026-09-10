# 桃園城市觀察 V1｜部署與 GA 驗證

1. 將本資料夾內容覆蓋 repository 根目錄。
2. commit / push 到 `main`。
3. 先看 Vercel Preview。
4. 開 GA4 Realtime，另開 Preview 網站。
5. 確認首頁出現一筆 `page_view`。
6. 進一個研究頁，確認 `page_view` 與 `research_page_view`。
7. 往下閱讀研究頁，確認至少一筆 `research_section_view`。
8. 展開「查看更多資料來源」並點一個來源，確認 `source_expand` / `source_click`。
9. 完整做一次「我的桃園」，確認至少出現：
   - `quiz_start`
   - `quiz_answer_final`
   - `quiz_priority_final`
   - `quiz_feeling_final`
   - `quiz_complete`
10. 在結果頁按「重新測一次」，確認 `quiz_restart`。
11. 若要看事件參數細節，使用 DebugView。
12. 用一條帶 UTM 的 Preview URL 測試，例如 `?utm_source=test&utm_medium=manual&utm_campaign=ga_check`，確認流量來源可辨識。
13. Preview 與 GA 都正常後再切 Production。

更多 GA 設定見 `GA4-SETUP.md`。

## V1.2 選填研究背景驗證
完成一次測驗進結果頁後：
1. 滑到「選填｜研究背景」，Realtime / DebugView 應看到 `research_background_view`。
2. 選「是，目前居住在桃園」後，行政區選單才出現。
3. 選一個行政區並送出，應看到 `research_background_submit`，參數至少有 `residency_status`、`district_code`、`research_context_version`。
4. 選「與桃園關聯較少」或「不想回答」時，不要求行政區。
