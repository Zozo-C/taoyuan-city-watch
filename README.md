# 桃園城市觀察

目前版本：**v28 clean package**（2026-09-15）

v28 **沒有修改網站研究內容或畫面**，只整理專案包：把歷次 `CHANGE-AUDIT-*.md` 合併成一份 `CHANGELOG.md`，並把維護文件集中到 `docs/`。

## 主要檔案
- `index.html`：可直接預覽／部署的 standalone build
- `source/`：實際編輯來源
- `scripts/build-standalone.mjs`：由 source 產生 standalone `index.html`
- `data/`：研究母檔
- `docs/`：架構、部署、GA、道路施工維護說明
- `CHANGELOG.md`：整合後的版本紀錄

## 修改網站
請先閱讀 `docs/ARCHITECTURE.md`。

單一議題修改，例如 D：
- `source/js/pages/care.js`
- `source/css/pages/care.css`

修改後執行：
```bash
node scripts/build-standalone.mjs
```

再以根目錄 `index.html` 做 QA。
