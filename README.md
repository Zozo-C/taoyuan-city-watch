# 桃園城市觀察

目前版本：**v33｜D 手機閱讀壓縮版**（2026-09-15）

v33 以 v29 為基底，只整理 **D｜社會安全網與全齡照顧** 的手機閱讀密度與章節辨識：時間序列與 A≠B 卡片改為同行優先、移除難懂的橫向檢查入口卡，並修正 03 起的段落底色交錯。研究數據、來源、評分與歸因不變。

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

- D mobile timeline cards: move key number to the right and vertically center it across the two-line card layout.

- 修正 D 手機版圖表標題右側數字被壓成直排：改為下方橫向排列，數字與說明能同行就同行。
