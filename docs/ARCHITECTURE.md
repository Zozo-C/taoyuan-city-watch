# 桃園城市觀察｜安全拆檔架構（v27）

## 原則
- **編輯來源在 `source/`**，不要直接手改根目錄 `index.html`。
- 根目錄 `index.html` 是 **自動產生的單檔預覽／部署產物**，可在只有一個 HTML 檔可讀取的預覽環境正常工作。
- 每次修改來源後執行：

```bash
node scripts/build-standalone.mjs
```

## 主要路徑
- `source/index.html`：HTML 骨架
- `source/css/legacy.css`：v24 凍結的既有全站樣式，不應為單一議題日常修改
- `source/css/pages/<route>.css`：各頁新增／覆寫樣式
- `source/js/pages/<route>.js`：各頁內容與 render function
- `source/js/core/`：router、共用互動、追蹤
- `source/js/data/`：共用資料
- `index.html`：由 build script 產生的 standalone build

## 單一議題修改
例如只改 D：
- `source/js/pages/care.js`
- `source/css/pages/care.css`

完成後重建 `index.html`，再做 QA。

## 為什麼同時保留拆檔來源與單檔產物？
拆檔讓修改隔離、降低誤傷；單檔產物則避免 ChatGPT 檔案預覽、單檔下載或 `file://` 開啟時因相對 CSS/JS 無法載入而出現「像壞掉的純文字頁」。
