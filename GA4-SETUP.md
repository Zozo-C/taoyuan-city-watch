# GA4 Tracking Final V1.2

Measurement ID: `G-NBDFBEEENQ`

## 這版已送出的資料

### 1. SPA 頁面瀏覽
- `page_view`：首頁、測驗、結果、城市議題總覽、任期行動總覽、研究方法、13 類研究頁。
- `research_page_view`：只有 13 類研究頁會送，參數含 `issue_id`、`page_route`。
- `page_referrer`：記錄上一個虛擬頁面，讓 GA Path Exploration 可以還原 SPA 閱讀路徑。
- `page_location` 保留 `utm_source / utm_medium / utm_campaign` 等 query string。
- 每次 route 真正切換才送一次；測驗內部重新 render 不會重複灌 page view。

### 2. 研究頁閱讀深度
- `research_section_view`：使用者真正捲到研究頁章節時送一次。
  - `issue_id`
  - `page_route`
  - `section_id`
  - `section_label`
  - 若使用者曾做測驗，會一併帶 `response_id`。
- 同一次研究頁瀏覽中，同一章節只記一次，避免滾上滾下重複灌水。

### 3. 資料來源查證行為
- `source_expand`：展開「查看更多資料來源」。
- `source_click`：點擊原始資料來源。
  - `issue_id`
  - `source_domain`
  - `source_url`（最多 100 字元）
  - `source_index`
  - `source_label`

### 4. 測驗流程事件
- `quiz_start`
- `quiz_question_submit`
- `quiz_stage1_complete`
- `quiz_candidate_generated`
- `quiz_priority_selected`
- `quiz_feel_answer`
- `quiz_complete`
- `quiz_result_issue_click`
- `quiz_priority_nav_click`
- `quiz_restart`

`quiz_restart` 會在重新測驗前，記錄上一份作答是否已完成。

### 5. 用於研究分析的「最終答案事件」
這三種事件只在完整完成測驗時送出最終快照，避免回上一題重選造成統計灌水。

- `quiz_answer_final`：每一個第一階段最終選項各送一筆。
- `quiz_priority_final`：最後留下的每一個優先議題各送一筆。
- `quiz_feeling_final`：最後 3 類各自的城市體感各送一筆。

`response_id` 是每次測驗隨機產生的匿名 ID，不含姓名、Email、電話或其他個資。它用於 BigQuery 把同一份作答的事件接回來。

## 版本欄位
- `tracking_version = ga-v1.2`：追蹤規格版本。
- `quiz_version = v1`：測驗題目／mapping 版本。
- `content_version = 2026-09-v1`：網站研究內容版本。

之後若改測驗題目或選項 mapping，請提升 `quiz_version`；若研究內容有大幅更新，提升 `content_version`。

## GA4 建議建立的事件範圍自訂維度
到：管理 → 資料顯示 → 自訂定義

建議建立：
- `page_route`
- `page_group`
- `issue_id`
- `section_id`
- `section_label`
- `question_id`
- `option_id`
- `option_label`
- `issue_label`
- `feeling_code`
- `feeling_label`
- `source_domain`
- `quiz_version`
- `content_version`
- `tracking_version`
- `residency_status`
- `district_code`
- `research_context_version`

`page_referrer` 是 GA 標準頁面欄位，不需要另外建立自訂維度。

不要把 `response_id` 建成 GA4 自訂維度，因為它是高基數唯一值。留給 BigQuery 原始事件分析即可。

## UTM 分享規則
正式對外分享時，建議不同渠道使用不同 UTM，例如：
- Threads：`?utm_source=threads&utm_medium=social&utm_campaign=launch`
- Instagram：`?utm_source=instagram&utm_medium=social&utm_campaign=launch`
- LINE：`?utm_source=line&utm_medium=share&utm_campaign=launch`

這樣之後可分析不同來源的使用者最常關注哪些議題，以及是否完成測驗／深入閱讀。

## 之後可以回答的問題
- 每一頁有多少使用者看過、總共看幾次。
- 研究頁有多少人讀到「政府表現」或「資料來源」。
- 哪些研究頁最容易讀到後段。
- 哪些議題的原始資料最常被展開或點擊查證。
- 第一階段各選項被完整作答者選了多少次。
- 13 類最後被留下的比例。
- 各議題城市體感分布。
- 選 A 的人是否也常選 B。
- 最後選某議題的人，有多少真的進入該研究頁、讀到多深。
- Threads / IG / LINE 等不同來源的作答與閱讀差異。

## BigQuery
若要做完整交叉分析，請在 GA4 管理介面另外啟用 BigQuery Link。網站端已送出 `response_id` 和所需事件參數，啟用匯出後即可依 `response_id` 還原每一份匿名作答。

## 6. 結果頁選填研究背景
原本三階段測驗、結果與研究頁導流不變；只在結果頁最下方新增獨立選填卡片。

- `research_background_view`：選填卡片真正進入畫面時送一次，用來計算選填回覆率。
- `research_background_submit`：使用者主動按「送出選填資料」後才送。
  - `residency_status`：`resident` / `active_connection` / `low_connection` / `prefer_not`
  - `district_code`：13 個行政區、`multi_area`、`prefer_not`；若不需要回答行政區則為 `not_applicable`。
  - `research_context_version = v1`
- 事件會沿用同一份測驗的 `response_id`，因此 BigQuery 可與第一階段選項、最後 3 類、體感答案做匿名交叉分析。
- 不蒐集姓名、電話、Email 或地址；行政區為使用者自願選擇的分類。

### 可新增的分析問題
- 桃園居民 vs 非居民，優先議題分布是否不同。
- 不同行政區的交通、醫療、住宅等體感是否不同。
- 各行政區最後選入 3 類的比例。
- 選填卡片曝光人數 vs 實際送出人數（回覆率）。

> 注意：即使有行政區資料，仍屬本站自選樣本；對外應寫「本站作答者中」，不能直接代表全體桃園市民。
