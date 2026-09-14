# 桃園城市觀察｜2026-09-13 Release Checkpoint

## 本次包含
- 以 V1.6.9 為基底。
- 新增「延伸調查」入口與「最近桃園真的特別常修路嗎？」調查頁。
- 延伸調查已加入段落 Tab 導覽、手機局部收合、施工現況地圖與 GA4 互動事件。
- 延伸調查目前視為內容／互動鎖定 checkpoint；後續若補歷史施工資料，應只更新資料與明確標示的研究結論。
- 13 類議題入口卡片：手機版移除多餘留白，Icon、議題名稱與編號改為同列；桌機版不受影響。

## GA4
- Measurement ID：G-NBDFBEEENQ
- 既有 tracking spec：ga-v1.3
- 延伸調查新增事件：investigation_view、investigation_tab_click、investigation_section_view、investigation_detail_toggle、road_map_district_click、road_map_filter_change、source_click。

## 部署
- `index.html` 為本次最新可部署檔。
- 部署前仍建議依 DEPLOY.md 做一次手機／桌機 smoke test。
