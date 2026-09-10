# 桃園城市觀察 V1

正式 RC 上線版，GA4 Measurement ID：`G-NBDFBEEENQ`。

## GA Tracking V1.2
目前包含：
- SPA 各頁 `page_view` 與虛擬 `page_referrer`
- 13 類 `research_page_view`
- 研究章節 `research_section_view`
- 資料來源 `source_expand` / `source_click`
- 測驗流程與 `quiz_restart`
- 完整作答最終快照：`quiz_answer_final` / `quiz_priority_final` / `quiz_feeling_final`
- 匿名 `response_id`，供 BigQuery 交叉分析
- `tracking_version` / `quiz_version` / `content_version`
- UTM query 保留於虛擬 `page_location`
- 結果頁選填研究背景：`research_background_view` / `research_background_submit`（居住關係＋行政區分類）

詳細事件與 GA4 自訂維度設定請見 `GA4-SETUP.md` 與 `GA4-TRACKING-SCHEMA.json`。
