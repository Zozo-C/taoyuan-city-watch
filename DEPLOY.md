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
10. 第 3 個體感完成後，應先看到「選填｜研究背景」，尚未進結果頁。
11. 測一次「送出並看結果」：
   - `research_background_view`
   - `research_background_submit`
   - 接著進 `#result`
12. 再重新測一次，測「略過，直接看結果」：
   - `research_background_skip`
   - 不需要填資料也可進 `#result`
   - 該份作答仍已有 `quiz_complete`
13. 在結果頁按「重新測一次」，確認 `quiz_restart`。
14. 若要看事件參數細節，使用 DebugView。
15. 用一條帶 UTM 的 Preview URL 測試，例如 `?utm_source=test&utm_medium=manual&utm_campaign=ga_check`，確認流量來源可辨識。
16. Preview 與 GA 都正常後再切 Production。

## GA4 帳號端上線前確認
這兩項不能由網站檔案自動設定：
- BigQuery Link：若要做匿名作答交叉分析，上線前建議連好。
- 資料保留：建議設定為 14 個月。

更多 GA 設定見 `GA4-SETUP.md`。
